"""Smoke-test a clean copy of the static release with Python Playwright."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check_layout(page):
    assert page.evaluate("""() => [document.documentElement,
        ...document.querySelectorAll('section, .row, .actions, #password-output')]
        .every(e => e.scrollWidth <= e.clientWidth + 1 && e.scrollHeight <= e.clientHeight + 1
          || e === document.documentElement && e.scrollWidth <= e.clientWidth)""")


def check_app(browser, url, width, height):
    phone = width < 600
    page = browser.new_page(viewport=dict(width=width, height=height),
                            is_mobile=phone, has_touch=phone, reduced_motion="reduce")
    page.set_default_timeout(4000)
    errors, requests = [], []
    page.on("pageerror", lambda e: errors.append(e))

    def route(r):
        req = r.request
        requests.append(req.url)
        if req.method == 'GET' and req.url.startswith(url) and '?' not in req.url:
            r.continue_()
        else:
            r.abort()

    page.route("**/*", route)
    page.goto(url)
    page.evaluate("document.fonts.ready")
    assert page.evaluate("document.fonts.check('500 24px \"Plex Mono\"')")
    output = page.locator('#password-output')
    copy = page.locator('#copy-btn')
    assert len(output.text_content().split('_')) == 5
    check_layout(page)
    assets = {'', 'index.html', 'generator.js', 'app.js', 'style.css',
              'images/site.webmanifest', 'images/favicon.svg'}
    assets.update('fonts/' + f.name for f in (Path(__file__).resolve().parents[1] / 'fonts').glob('*.woff2'))
    assert all(req.removeprefix(url) in assets for req in requests)
    initial = requests.copy()
    page.keyboard.press('Tab')
    assert page.evaluate('document.activeElement.id') == 'about'
    page.keyboard.press('Enter')
    assert page.locator('dialog').is_visible()
    page.keyboard.press('Escape')
    page.keyboard.press('Tab')
    page.keyboard.press('Tab')
    page.keyboard.press('Space')
    assert page.locator('#num-chars').is_visible()
    assert len(output.text_content()) == 20
    assert output.evaluate("e => e.clientHeight <= parseFloat(getComputedStyle(e).lineHeight) + 1")
    for val in ['', '7', '8.5', '129']:
        page.fill('#num-chars', val)
        assert not output.text_content() and copy.is_disabled() and page.inner_text('#error')
    page.fill('#num-chars', '128')
    assert len(output.text_content()) == 128
    check_layout(page)
    for box in page.locator('#character-settings input[type=checkbox]').all():
        box.uncheck()
    assert not output.text_content() and copy.is_disabled()
    page.check('[value=digits]')
    assert output.text_content().isdigit()
    page.get_by_role('button', name='Passphrase', exact=True).click()
    for val in ['', '0', '2.2', '11']:
        page.fill('#num-words', val)
        assert copy.is_disabled() and not output.text_content()
    page.fill('#num-words', '1')
    page.click('[aria-label="More words"]')
    assert len(output.text_content().split('_')) == 2
    page.fill('#num-words', '10')
    page.fill('#separator-char', 'xx')
    assert copy.is_disabled()
    page.fill('#separator-char', '~')
    page.check('#include-symbols')
    page.locator('#capitalize-words').focus()
    page.keyboard.press('Space')
    parts = output.text_content().split('~')
    assert len(parts) == 10 and all(x[0].isupper() and x[-3:-1].isdigit() for x in parts)
    check_layout(page)
    page.click('#generate-btn')
    value = output.text_content()
    assert int(page.inner_text('#length').split()[0]) == len(value)
    page.evaluate("""() => Object.defineProperty(navigator, 'clipboard', {
      configurable:true, value:{writeText: async s => { window.testCopy = s; }}
    })""")
    copy.click()
    assert page.evaluate('window.testCopy') == value and copy.inner_text() == 'Copied'
    page.evaluate("""() => { navigator.clipboard.writeText = () =>
        new Promise(resolve => { window.finishCopy = resolve }) }""")
    copy.click()
    page.click('#generate-btn')
    page.evaluate("() => window.finishCopy()")
    assert 'Copied' not in copy.inner_text()
    value = output.text_content()
    page.evaluate("() => { navigator.clipboard.writeText = async () => {throw Error('denied')} }")
    copy.click()
    assert 'failed' in page.inner_text('#message') and copy.inner_text() != 'Copied'
    assert page.evaluate('getSelection().toString()') == value
    page.click('#visibility')
    assert value not in output.text_content()
    page.evaluate("Object.defineProperty(navigator,'clipboard',{value:undefined})")
    copy.click()
    assert 'Show' in page.inner_text('#message') and value not in output.text_content()
    page.click('#visibility')
    page.evaluate("Object.defineProperty(window,'crypto',{value:undefined})")
    page.click('#generate-btn')
    assert copy.is_disabled() and 'Web Crypto' in page.inner_text('#error')
    assert not errors and requests == initial
    assert all(req.startswith(url) and '?' not in req for req in requests)
    assert page.evaluate('localStorage.length + sessionStorage.length') == 0
    page.close()
    print(f'{width} x {height} passed')


with TemporaryDirectory() as tmp, sync_playwright() as pw:
    root = Path(__file__).resolve().parents[1]
    release = Path(tmp) / 'Password-Generator'
    release.mkdir()
    for asset in ['index.html', 'style.css', 'generator.js', 'app.js']:
        shutil.copy(root / asset, release)
    for folder in ['fonts', 'images']:
        shutil.copytree(root / folder, release / folder)
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=tmp))
    Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/Password-Generator/'
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for dimensions in [(320, 720), (390, 844), (820, 900), (1440, 900)]:
        check_app(browser, url, *dimensions)
    browser.close()
    server.shutdown()
    server.server_close()
