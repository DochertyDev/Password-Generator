'use strict';

const byId = id => document.getElementById(id);
const output = byId('password-output');
const copy = byId('copy-btn');
const visibility = byId('visibility');
const message = byId('message');
const error = byId('error');
const phraseSettings = byId('phrase-settings');
const modes = document.querySelectorAll('.modes button');
let password = '';
let masked = false;
let revision = 0;
let confirmation;

function display() {
  output.replaceChildren();
  output.classList.toggle('compact', phraseSettings.hidden && password.length <= 20);
  output.classList.toggle('long', [...password].length > 64);
  visibility.setAttribute('aria-label', masked ? 'Show password' : 'Hide password');
  byId('slash').style.display = masked ? 'none' : '';
  if (masked) {
    output.textContent = password ? '••••••••••••' : '';
    return;
  }

  // Soft breaks affect wrapping only. Copy always uses the original string.
  const separator = phraseSettings.hidden ? null : byId('separator-char').value;
  for (const char of password) {
    const span = document.createElement('span');
    span.textContent = char;
    if (/\d/.test(char)) span.className = 'digit';
    else if (!/[a-z]/i.test(char)) span.className = 'mark';
    output.append(span);
    if (char === separator) output.append(document.createElement('wbr'));
  }
}

function resetFeedback() {
  clearTimeout(confirmation);
  copy.classList.remove('copied');
  copy.querySelector('span').textContent = 'Copy password';
  message.textContent = '';
}

function generate() {
  revision++;
  resetFeedback();
  password = '';
  error.textContent = '';
  const warning = byId('warning');
  warning.textContent = '';
  try {
    if (!phraseSettings.hidden) {
      const count = byId('num-words').valueAsNumber;
      const separator = byId('separator-char').value;
      password = phrase({
        count, separator,
        digits: byId('include-numbers').checked,
        symbols: byId('include-symbols').checked,
        capitalize: byId('capitalize-words').checked
      });
      if (count < 5) warning.textContent = 'Few words are easier to guess. Consider more words.';
    } else {
      const length = byId('num-chars').valueAsNumber;
      const selected = [...document.querySelectorAll('#character-settings input:checked')];
      password = characters(length, selected.map(input => input.value));
      if (length < 16 || selected.length === 1) {
        warning.textContent = 'Consider a longer password with several character types.';
      }
    }
  } catch (err) {
    error.textContent = err instanceof RangeError ? err.message :
      'Secure generation is unavailable. Try a browser with Web Crypto.';
  }
  copy.disabled = visibility.disabled = !password;
  byId('length').textContent = password ? [...password].length + (password.length === 1 ? ' character' : ' characters') : '';
  display();
}

copy.addEventListener('click', async () => {
  if (!password) return;
  const attempt = ++revision;
  resetFeedback();
  try {
    await navigator.clipboard.writeText(password);
  } catch {
    if (attempt !== revision) return;
    if (masked) {
      message.textContent = 'Copy failed. Show the password to copy it manually.';
    } else {
      output.focus();
      window.getSelection().selectAllChildren(output);
      message.textContent = 'Copy failed. Use your device’s Copy command on the selected text.';
    }
    return;
  }
  if (attempt !== revision) return;
  copy.classList.add('copied');
  copy.querySelector('span').textContent = 'Copied';
  message.textContent = 'Password copied.';
  confirmation = setTimeout(resetFeedback, 2200);
});

for (const mode of modes) {
  mode.addEventListener('click', () => {
    if (mode.getAttribute('aria-pressed') === 'true') return;
    for (const button of modes) {
      button.setAttribute('aria-pressed', String(button === mode));
      byId(button.getAttribute('aria-controls')).hidden = button !== mode;
    }
    generate();
  });
}

for (const step of document.querySelectorAll('[data-step]')) {
  step.addEventListener('click', () => {
    const input = step.parentElement.querySelector('input');
    const before = input.value;
    input.stepUp(Number(step.dataset.step));
    if (before !== input.value) generate();
  });
}

visibility.addEventListener('click', () => {
  masked = !masked;
  resetFeedback();
  display();
});
byId('settings').addEventListener('input', generate);
byId('generate-btn').addEventListener('click', generate);
byId('about').addEventListener('click', () => document.querySelector('dialog').showModal());
byId('symbols').textContent = classes.symbols;
generate();
