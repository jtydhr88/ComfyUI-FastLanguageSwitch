# ComfyUI-FastLanguageSwitch

<div align="center">

[English](./README.md) | 简体中文

</div>

一个 ComfyUI 扩展，在顶部菜单栏添加快速语言切换按钮，让你一键切换两种配置好的语言。

![img.png](docs/img.png)

## 功能特点

- **🌐 快速语言切换** - 从顶部菜单栏一键切换两种语言
- **⚙️ 可配置语言** - 在设置中选择你偏好的第一语言和第二语言
- **🌍 支持 11 种语言** - English, 中文, 繁體中文, Русский, 日本語, 한국어, Français, Español, عربي, Türkçe, Português (BR)
- **📍 便捷位置** - 按钮位于 Run 按钮旁边，方便快速访问

## 安装

1. 将此仓库克隆到你的 ComfyUI `custom_nodes` 目录：
   ```bash
   cd ComfyUI/custom_nodes
   git clone https://github.com/jtydhr88/ComfyUI-FastLanguageSwitch
   ```

2. 重启 ComfyUI

## 使用方法

### 快速切换
点击顶部菜单栏中的语言按钮（Run 按钮旁边）即可在配置的第一语言和第二语言之间快速切换。

### 设置配置

进入 **Settings > Quick Language Switch** 进行配置：

| 设置项 | 描述 | 默认值 |
|--------|------|--------|
| **Primary Language** | 第一语言 | English |
| **Secondary Language** | 第二语言 | 中文 |

## 工作原理

- 按钮显示**目标语言**（点击后将切换到的语言）
- 如果当前语言等于第一语言 → 点击切换到第二语言
- 如果当前语言等于第二语言（或其他语言） → 点击切换到第一语言

## 支持的语言

| 代码 | 语言 |
|------|------|
| en | English（英语） |
| zh | 中文（简体中文） |
| zh-TW | 繁體中文（繁体中文） |
| ru | Русский（俄语） |
| ja | 日本語（日语） |
| ko | 한국어（韩语） |
| fr | Français（法语） |
| es | Español（西班牙语） |
| ar | عربي（阿拉伯语） |
| tr | Türkçe（土耳其语） |
| pt-BR | Português (BR)（巴西葡萄牙语） |

## 系统要求

- ComfyUI（推荐最新版本）

## 许可证

MIT License

## 致谢

- 由 [jtydhr88](https://github.com/jtydhr88) 开发

## 支持

如有问题、疑问或贡献，请访问 [ComfyUI-FastLanguageSwitch](https://github.com/jtydhr88/ComfyUI-FastLanguageSwitch)。
