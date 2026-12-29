<p align="center">
  <a href="https://dochertydev.github.io/Password-Generator/">
    <img src="images/apple-touch-icon.png" width="150" alt="Password Generator">
  </a>
</p>

<h1 align="center">
Password Generator
</h1>

<h2 align="center">Generate a passphrase or an exact-length password in your browser.</h2>

<div align="center">

[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE) [![Site](https://img.shields.io/badge/Website-github.io-2d3748.svg)](https://dochertydev.github.io/Password-Generator/) [![GitHub Stars](https://img.shields.io/github/stars/DochertyDev/Password-Generator)](https://github.com/DochertyDev/Password-Generator)

</div>

:star: _Love Password Generator? Give us a star to help other developers discover it!_

<br />

![Desktop view of the passphrase generator with a synthetic result](images/PasswordGeneratorScreenshot.png)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Quick Start](#-quick-start-local-development)
- [Usage](#️-usage)
- [Technologies Used](#️-technologies-used)
- [Security Notes](#-security-notes)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [Support the Project](#-support-the-project)
- [Disclaimer](#️-disclaimer)

## 📄 Overview

Choose **Passphrase** for words or **Characters** for a site with a length limit. The result updates as you edit. All scripts, icons and fonts are local.

## 🚀 Quick Start (Local Development)

This repository is the static site. There is no build step. Run the following from the repository root and open [localhost](http://localhost:8000/) in a modern browser.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## ⚙️ Usage

- **Passphrase** keeps the original 1–10 word range, with five words and two digits per word by default. Choose one separator, including a space. You can add a symbol to each word or capitalize its first letter.
- **Characters** generates exactly 8–128 characters, defaulting to 20. Enable one or more of lowercase, uppercase, digits and symbols. Every enabled type is required and disabled types are excluded.
- **New** draws another result. The eye button masks the display. **Copy password** copies the full result without the visual line breaks. If clipboard permission is unavailable, reveal the result and use manual copy.

## 🛠️ Technologies Used

HTML, CSS and JavaScript with the Web Crypto and Clipboard APIs. DM Sans and IBM Plex Mono ship with their [DM Sans](fonts/DM-Sans-LICENSE.txt) and [Plex](fonts/Plex-LICENSE.txt) licenses.

Run `node --test` with Node 22+ for generator tests. Run `python3 tests/browser.py` with Python Playwright and Chromium installed to test a clean copy of the static files under a project subpath.

## 🔒 Security Notes

The generator uses `crypto.getRandomValues` and rejects excess values before mapping each draw to an index. Character mode rejects whole candidates that miss a required type. The page does not store results or send them to a server. Clipboard history and sync are controlled by your device.

Each independent word draw has 605 possible outcomes (about 9.24 bits). A number has 90 possible outcomes, and a symbol has 25. A fixed separator and predictable capitalization add no random choices. The displayed count measures Unicode code points, not entropy or a prediction of time to compromise.

The word range preserves existing settings. Character mode starts at eight for short site limits and caps at 128 to bound output and work per edit. These are compatibility limits. Eight digits, for example, allow only 100 million possible results. Prefer longer, unique results and keep them in a password manager. Never use the screenshot example.

## ❓ Troubleshooting

Use HTTPS or localhost for clipboard access. If generation is unavailable, check that JavaScript and Web Crypto are available and that the static scripts are served alongside `index.html`.

## 🤝 Contributing

<div align="center">
<a href="https://github.com/DochertyDev/Password-Generator/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=DochertyDev/Password-Generator&max=400&columns=20"  width="100"/>
</a>
</div>

We welcome contributions from the community! If you have suggestions for improvements or new features, feel free to open an issue or submit a pull request.

## 🌟 Support the Project

**Love Password Generator?** Give us a ⭐ on GitHub!

<div align="center">
  <p>
      <img width="800" src="https://api.star-history.com/svg?repos=DochertyDev/Password-Generator&type=Date" alt="Star-history">
  </p>
</div>

## ⚠️ Disclaimer

This password generator is provided "as is" without any warranties, express or implied. While efforts have been made to ensure its security and functionality, the developers are not responsible for any direct or indirect damages or losses arising from its use. Users are solely responsible for the security of the passwords they generate and how they choose to use and store them.
