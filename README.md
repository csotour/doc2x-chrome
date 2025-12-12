# 文档全能转

全能格式转换：Word/PDF/TXT ⇄ Markdown ⇄ HTML/PDF/Word。一个功能强大的Chrome浏览器扩展程序，支持双向格式转换。

## ✨ 功能特性

### 📥 导入转换 (文档 → Markdown)
- 📄 **多格式支持**：支持 Word (.docx)、PDF、文本文件 (.txt, .rtf) 转换为 Markdown
- 🎯 **智能识别**：自动识别标题、列表等结构并转换为对应的Markdown语法

### 📤 导出格式 (Markdown → 其他格式)
- 🌐 **HTML**：生成完整的HTML文档，包含精美样式
- 📑 **Word**：转换为可编辑的Word文档格式
- 📕 **PDF**：导出为便携式PDF文件
- 📝 **纯文本**：提取纯文本内容

### 🎨 现代化界面
- 💎 **iOS风格设计**：分段控制器、卡片式布局
- 🎭 **条件渲染**：智能切换上传区域和文件列表
- ✨ **流畅动画**：丝滑的过渡效果和视觉反馈
- 📱 **紧凑布局**：350×560px固定尺寸，优雅精致

### ⚡ 核心特性
- 🔄 **批量转换**：可同时选择多个文件进行批量转换
- 💾 **一键下载**：转换完成后可直接下载文件
- 📋 **复制功能**：支持一键复制转换结果到剪贴板
- 🔒 **安全可靠**：最小权限设计，无需网络连接，数据不上传
- 🚀 **轻量级**：纯前端实现，体积小，启动快

## 🚀 安装方法

### 方法一：开发者模式安装（推荐）

1. **下载项目**：下载或克隆本项目到本地
2. **打开扩展页面**：在Chrome地址栏输入 `chrome://extensions/`
3. **启用开发者模式**：点击右上角的"开发者模式"开关
4. **加载扩展**：点击"加载已解压的扩展程序"按钮
5. **选择文件夹**：选择项目根目录（包含manifest.json的文件夹）
6. **完成安装**：扩展程序图标将出现在浏览器工具栏中

### 方法二：CRX文件安装

1. 下载预编译的 `.crx` 文件
2. 打开Chrome浏览器，访问 `chrome://extensions/`
3. 将 `.crx` 文件拖拽到扩展程序页面
4. 点击"添加扩展程序"确认安装

## 📖 使用说明

### 导入转换模式 (文档 → Markdown)

1. 点击工具栏中的扩展图标
2. 确保选中"导入转换"标签
3. 拖拽文件到上传区域，或点击"选择文件"按钮
4. 点击"开始转换"按钮
5. 在弹窗中下载或复制Markdown内容

### 导出格式模式 (Markdown → 其他格式)

1. 点击"导出格式"标签切换模式
2. 选择目标格式（HTML / Word / PDF / Text）
3. 拖拽或选择 `.md` 文件
4. 点击"开始转换"按钮
5. 下载转换后的文件

### 支持的文件格式

#### 导入转换（输入格式）
| 格式 | 扩展名 | 说明 |
|------|--------|------|
| Word文档 | `.docx` | 完全支持，推荐格式 |
| PDF文档 | `.pdf` | 支持文本提取 |
| 纯文本 | `.txt` | 完全支持 |
| RTF文档 | `.rtf` | 基础支持 |
| Word旧格式 | `.doc` | 暂不支持，请转换为.docx |

#### 导出格式（输出格式）
| 格式 | 扩展名 | 说明 |
|------|--------|------|
| HTML文档 | `.html` | 完整网页，含样式 |
| Word文档 | `.doc` | 可在Word中编辑 |
| PDF文档 | `.pdf` | 便携文档格式 |
| 纯文本 | `.txt` | 去除所有格式 |

## 🏗️ 架构设计

本扩展采用**极简架构**设计：

- **无后台脚本**：不需要background.js，减少资源占用
- **无内容脚本**：不注入网页，避免与网站冲突
- **纯前端处理**：所有文档转换都在浏览器中完成
- **最小权限**：仅申请storage权限，最大化保护用户隐私

## 🛠️ 开发说明

### 项目结构

```
wordtomd/
├── manifest.json          # 扩展程序配置文件 (v2.0.0)
├── popup.html            # 弹窗界面HTML
├── popup.css             # 弹窗样式文件 (Modern Clean风格)
├── popup.js              # 主要功能逻辑
├── icons/                # 图标文件夹
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── lib/                  # 第三方库
│   ├── mammoth.browser.min.js  # Word文档解析
│   ├── pdf.js                  # PDF文档解析
│   ├── marked.min.js           # Markdown解析
│   └── html2pdf.bundle.min.js  # HTML转PDF
├── build-release.bat     # 发布打包脚本
├── package.bat           # 快速打包脚本
└── README.md             # 说明文档
```

### 技术栈

- **前端**：HTML5, CSS3, JavaScript (ES6+)
- **文档解析**：
  - [Mammoth.js](https://github.com/mwilliamson/mammoth.js) - Word文档解析
  - [PDF.js](https://github.com/mozilla/pdf.js) - PDF文档解析
  - [Marked.js](https://github.com/markedjs/marked) - Markdown解析
  - [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) - HTML转PDF
- **扩展框架**：Chrome Extension Manifest V3
- **UI设计**：iOS风格分段控制器、卡片式布局

### 本地开发

1. **克隆项目**：
   ```bash
   git clone <repository-url>
   cd wordtomd
   ```

2. **安装到Chrome**：
   - 打开 `chrome://extensions/`
   - 启用开发者模式
   - 点击"加载已解压的扩展程序"
   - 选择项目根目录

3. **开发调试**：
   - 修改代码后点击扩展页面的"重新加载"按钮
   - 右键点击扩展图标选择"检查弹出式窗口"进行调试

## 🐛 常见问题

### Q: 为什么.doc文件不能转换？
A: 目前只支持.docx格式，请将.doc文件另存为.docx格式后再转换。

### Q: PDF转换效果不理想怎么办？
A: PDF转换依赖于文档的文本层，扫描版PDF或图片PDF转换效果可能不佳。建议使用文本版PDF。

### Q: 转换后的格式需要调整怎么办？
A: 转换结果会显示在文本框中，你可以手动编辑后再复制或下载。

### Q: 扩展程序安全吗？
A: 非常安全！本扩展采用最小权限原则，所有文件处理都在本地进行，不会上传到任何服务器。

## 📝 更新日志

### v2.0.0 (2025-12-12)
- 🚀 **重大更新**：新增Markdown导出功能
- 📤 支持将Markdown转换为HTML、Word、PDF、纯文本
- 🎨 全新Modern Clean风格UI设计
- 💎 iOS风格分段控制器
- 🎴 卡片式格式选择器（带彩色图标背景）
- 📱 优化布局：条件渲染上传区域和文件列表
- ✨ 添加小型"添加更多"条设计
- 🔧 固定底部转换按钮（毛玻璃效果）

### v1.0.0 (2025-08-26)
- ✨ 初始版本发布
- 📄 支持Word (.docx)、PDF、TXT、RTF格式转换为Markdown
- 🎨 现代化UI设计
- 🔄 批量文件处理
- 💾 下载和复制功能
- 🎯 拖拽上传支持

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

1. Fork本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [Mammoth.js](https://github.com/mwilliamson/mammoth.js) - Word文档解析库
- [PDF.js](https://github.com/mozilla/pdf.js) - Mozilla的PDF解析库
- [Marked.js](https://github.com/markedjs/marked) - Markdown解析库
- [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) - HTML转PDF库
- Chrome Extensions团队 - 提供强大的扩展程序平台

---

⭐ 如果这个项目对你有帮助，请给个Star支持一下！