# ComfyUI-FastLanguageSwitch

<div align="center">

English | [简体中文](./README_CN.md)

</div>

A ComfyUI extension that adds a quick language toggle button to the top menu bar, allowing you to switch between two configured languages with a single click.

![img.png](docs/img.png)
## Features

- **🌐 Quick Language Switch** - Toggle between two languages instantly from the top menu bar
- **⚙️ Configurable Languages** - Choose your preferred primary and secondary languages in settings
- **🌍 11 Languages Supported** - English, 中文, 繁體中文, Русский, 日本語, 한국어, Français, Español, عربي, Türkçe, Português (BR)
- **📍 Convenient Location** - Button placed next to the Run button for easy access

## Installation

1. Clone this repository into your ComfyUI `custom_nodes` directory:
   ```bash
   cd ComfyUI/custom_nodes
   git clone https://github.com/jtydhr88/ComfyUI-FastLanguageSwitch
   ```

2. Restart ComfyUI

## Usage

### Quick Toggle
Click the language button in the top menu bar (next to Run button) to instantly switch between your configured primary and secondary languages.

### Settings Configuration

Navigate to **Settings > Quick Language Switch** to configure:

| Setting | Description | Default |
|---------|-------------|---------|
| **Primary Language** | The first language for quick toggle | English |
| **Secondary Language** | The second language for quick toggle | 中文 |

## How It Works

- The button displays the **target language** (the language you will switch to when clicked)
- If current language equals primary language → clicking switches to secondary language
- If current language equals secondary language (or any other) → clicking switches to primary language

## Supported Languages

| Code | Language |
|------|----------|
| en | English |
| zh | 中文 (Simplified Chinese) |
| zh-TW | 繁體中文 (Traditional Chinese) |
| ru | Русский (Russian) |
| ja | 日本語 (Japanese) |
| ko | 한국어 (Korean) |
| fr | Français (French) |
| es | Español (Spanish) |
| ar | عربي (Arabic) |
| tr | Türkçe (Turkish) |
| pt-BR | Português (BR) (Brazilian Portuguese) |

## Requirements

- ComfyUI (latest version recommended)

## License

MIT License

## Credits

- Developed by [jtydhr88](https://github.com/jtydhr88)

## Support

For issues, questions, or contributions, please visit the [ComfyUI-FastLanguageSwitch](https://github.com/jtydhr88/ComfyUI-FastLanguageSwitch).
