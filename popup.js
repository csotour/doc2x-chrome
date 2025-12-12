class DocumentConverter {
    constructor() {
        this.files = [];
        this.convertedContent = '';
        this.currentMode = 'toMd';
        this.outputFormat = 'html';
        this.init();
    }

    init() {
        this.bindEvents();
        this.setupDragAndDrop();
        this.setupSegmentedControl();
        this.setupFormatCards();
    }

    bindEvents() {
        // 主文件选择
        document.getElementById('fileInput').addEventListener('change', (e) => {
            this.handleFileSelect(e.target.files);
        });

        // 添加更多文件
        document.getElementById('fileInputMore').addEventListener('change', (e) => {
            this.handleFileSelect(e.target.files);
        });

        // 选择文件按钮
        document.getElementById('selectFileBtn').addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            document.getElementById('fileInput').click();
        });

        // 转换按钮
        document.getElementById('convertBtn').addEventListener('click', () => {
            this.convertFiles();
        });

        // 下载按钮
        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.downloadResult();
        });

        // 复制按钮
        document.getElementById('copyBtn').addEventListener('click', () => {
            this.copyToClipboard();
        });

        // 关闭结果弹窗
        document.getElementById('closeResultBtn').addEventListener('click', () => {
            this.closeResultModal();
        });

        // 清空按钮
        document.getElementById('clearAllBtn').addEventListener('click', () => {
            this.clearFiles();
        });
    }

    setupSegmentedControl() {
        const segments = document.querySelectorAll('.segment');
        const segmentBg = document.getElementById('segmentBg');

        segments.forEach(segment => {
            segment.addEventListener('click', () => {
                const mode = segment.dataset.mode;

                segments.forEach(s => s.classList.remove('active'));
                segment.classList.add('active');

                if (mode === 'fromMd') {
                    segmentBg.classList.add('right');
                } else {
                    segmentBg.classList.remove('right');
                }

                this.switchMode(mode);
            });
        });
    }

    setupFormatCards() {
        const cards = document.querySelectorAll('.format-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const format = card.dataset.format;
                this.outputFormat = format;

                cards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
            });
        });
    }

    switchMode(mode) {
        this.currentMode = mode;
        this.clearFiles();

        const fileInput = document.getElementById('fileInput');
        const fileInputMore = document.getElementById('fileInputMore');
        const uploadHint = document.getElementById('uploadHint');
        const toMdPanel = document.getElementById('toMdPanel');
        const fromMdPanel = document.getElementById('fromMdPanel');

        if (mode === 'toMd') {
            fileInput.accept = '.doc,.docx,.pdf,.txt,.rtf';
            fileInputMore.accept = '.doc,.docx,.pdf,.txt,.rtf';
            uploadHint.textContent = '拖拽文件到此处或';
            toMdPanel.classList.add('active');
            fromMdPanel.classList.remove('active');
        } else {
            fileInput.accept = '.md,.markdown,.txt';
            fileInputMore.accept = '.md,.markdown,.txt';
            uploadHint.textContent = '拖拽 Markdown 文件或';
            toMdPanel.classList.remove('active');
            fromMdPanel.classList.add('active');
        }
    }

    setupDragAndDrop() {
        const uploadEmpty = document.getElementById('uploadEmpty');
        const addMoreBar = document.getElementById('addMoreBar');

        // 大拖拽框
        uploadEmpty.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadEmpty.classList.add('dragover');
        });

        uploadEmpty.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadEmpty.classList.remove('dragover');
        });

        uploadEmpty.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadEmpty.classList.remove('dragover');
            this.handleFileSelect(e.dataTransfer.files);
        });

        // 小添加条
        addMoreBar.addEventListener('dragover', (e) => {
            e.preventDefault();
            addMoreBar.style.borderColor = '#4f46e5';
            addMoreBar.style.background = '#eef2ff';
        });

        addMoreBar.addEventListener('dragleave', (e) => {
            e.preventDefault();
            addMoreBar.style.borderColor = '';
            addMoreBar.style.background = '';
        });

        addMoreBar.addEventListener('drop', (e) => {
            e.preventDefault();
            addMoreBar.style.borderColor = '';
            addMoreBar.style.background = '';
            this.handleFileSelect(e.dataTransfer.files);
        });
    }

    handleFileSelect(fileList) {
        let validTypes;
        if (this.currentMode === 'toMd') {
            validTypes = ['.doc', '.docx', '.pdf', '.txt', '.rtf'];
        } else {
            validTypes = ['.md', '.markdown', '.txt'];
        }

        const newFiles = Array.from(fileList).filter(file => {
            const extension = '.' + file.name.split('.').pop().toLowerCase();
            return validTypes.includes(extension);
        });

        if (newFiles.length === 0) {
            const formatStr = this.currentMode === 'toMd'
                ? 'DOC, DOCX, PDF, TXT, RTF'
                : 'MD, Markdown, TXT';
            this.showToast(`请选择有效文件 (${formatStr})`, 'error');
            return;
        }

        this.files = [...this.files, ...newFiles];
        this.updateUI();
    }

    updateUI() {
        const uploadEmpty = document.getElementById('uploadEmpty');
        const filesSection = document.getElementById('filesSection');
        const filesList = document.getElementById('filesList');
        const hasFiles = this.files.length > 0;

        // 条件渲染：切换显示状态
        if (hasFiles) {
            uploadEmpty.style.display = 'none';
            filesSection.style.display = 'block';
        } else {
            uploadEmpty.style.display = 'block';
            filesSection.style.display = 'none';
        }

        // 渲染文件列表
        filesList.innerHTML = '';
        this.files.forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';

            const iconEmoji = this.getFileIcon(file.name);
            const fileSize = this.formatFileSize(file.size);

            fileItem.innerHTML = `
                <div class="file-icon">${iconEmoji}</div>
                <div class="file-info">
                    <div class="file-name">${file.name}</div>
                    <div class="file-size">${fileSize}</div>
                </div>
                <button class="remove-file" data-index="${index}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            `;

            const removeBtn = fileItem.querySelector('.remove-file');
            removeBtn.addEventListener('click', () => {
                this.removeFile(index);
            });

            filesList.appendChild(fileItem);
        });
    }

    getFileIcon(fileName) {
        const extension = '.' + fileName.split('.').pop().toLowerCase();
        const iconMap = {
            '.doc': '📄',
            '.docx': '📄',
            '.pdf': '📕',
            '.txt': '📝',
            '.rtf': '📄',
            '.md': '📋',
            '.markdown': '📋'
        };
        return iconMap[extension] || '📄';
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    }

    removeFile(index) {
        this.files.splice(index, 1);
        this.updateUI();
    }

    clearFiles() {
        this.files = [];
        this.updateUI();
    }

    async convertFiles() {
        if (this.files.length === 0) {
            this.showToast('请先选择文件', 'error');
            return;
        }

        const convertBtn = document.getElementById('convertBtn');
        const progress = document.getElementById('progress');
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');

        convertBtn.disabled = true;
        progress.style.display = 'flex';

        let allContent = '';
        let processedFiles = 0;

        try {
            for (let i = 0; i < this.files.length; i++) {
                const file = this.files[i];
                let content;

                if (this.currentMode === 'toMd') {
                    content = await this.convertToMarkdown(file);
                } else {
                    content = await this.convertFromMarkdown(file);
                }

                if (content) {
                    if (this.currentMode === 'toMd') {
                        allContent += `# ${file.name}\n\n${content}\n\n---\n\n`;
                    } else {
                        allContent = content;
                    }
                }

                processedFiles++;
                const progressPercent = Math.round((processedFiles / this.files.length) * 100);
                progressFill.style.width = progressPercent + '%';
                progressText.textContent = progressPercent + '%';
            }

            this.convertedContent = allContent;
            this.showResultModal();
            this.showToast('转换成功！', 'success');

        } catch (error) {
            console.error('转换错误:', error);
            this.showToast('转换失败: ' + error.message, 'error');
        } finally {
            convertBtn.disabled = false;
            progress.style.display = 'none';
            progressFill.style.width = '0%';
            progressText.textContent = '0%';
        }
    }

    async convertToMarkdown(file) {
        const extension = '.' + file.name.split('.').pop().toLowerCase();

        try {
            switch (extension) {
                case '.docx':
                    return await this.convertDocx(file);
                case '.pdf':
                    return await this.convertPdf(file);
                case '.txt':
                    return await this.convertText(file);
                case '.rtf':
                    return await this.convertRtf(file);
                case '.doc':
                    return await this.convertDoc(file);
                default:
                    throw new Error(`不支持的格式: ${extension}`);
            }
        } catch (error) {
            console.error(`转换 ${file.name} 失败:`, error);
            return `转换失败: ${error.message}`;
        }
    }

    async convertFromMarkdown(file) {
        const mdContent = await this.readFileAsText(file);

        switch (this.outputFormat) {
            case 'html':
                return this.mdToHtml(mdContent);
            case 'docx':
                return await this.mdToDocx(mdContent);
            case 'pdf':
                return await this.mdToPdf(mdContent);
            case 'txt':
                return this.mdToText(mdContent);
            default:
                throw new Error(`不支持的格式: ${this.outputFormat}`);
        }
    }

    readFileAsText(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = () => reject(new Error('读取失败'));
            reader.readAsText(file);
        });
    }

    mdToHtml(markdown) {
        if (typeof marked !== 'undefined') {
            const htmlContent = marked.parse(markdown);
            return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; max-width: 800px; margin: 0 auto; padding: 20px; color: #1e293b; }
        h1, h2, h3 { margin-top: 1.5em; margin-bottom: 0.5em; font-weight: 600; }
        h1 { font-size: 2em; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.3em; }
        h2 { font-size: 1.5em; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.3em; }
        code { background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-family: 'Monaco', monospace; }
        pre { background: #1e293b; color: #f8fafc; padding: 16px; border-radius: 8px; overflow-x: auto; }
        pre code { background: none; padding: 0; }
        blockquote { border-left: 4px solid #4f46e5; padding-left: 16px; margin: 16px 0; color: #64748b; }
        a { color: #4f46e5; }
    </style>
</head>
<body>${htmlContent}</body>
</html>`;
        } else {
            return this.simpleMarkdownToHtml(markdown);
        }
    }

    simpleMarkdownToHtml(md) {
        let html = md
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/gim, '<em>$1</em>')
            .replace(/`([^`]+)`/gim, '<code>$1</code>')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2">$1</a>')
            .replace(/\n\n/gim, '</p><p>');

        return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Document</title></head><body><p>${html}</p></body></html>`;
    }

    async mdToDocx(markdown) {
        // 先解析 Markdown 为 HTML
        let htmlContent;
        if (typeof marked !== 'undefined') {
            htmlContent = marked.parse(markdown);
        } else {
            // 简单转换
            htmlContent = markdown
                .replace(/^### (.*$)/gim, '<h3>$1</h3>')
                .replace(/^## (.*$)/gim, '<h2>$1</h2>')
                .replace(/^# (.*$)/gim, '<h1>$1</h1>')
                .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
                .replace(/\*(.*?)\*/gim, '<em>$1</em>')
                .replace(/\n\n/g, '</p><p>')
                .replace(/\n/g, '<br>');
            htmlContent = '<p>' + htmlContent + '</p>';
        }

        // 生成 Word 兼容的完整 HTML 文档
        const wordDoc = `<!DOCTYPE html>
<html xmlns:v="urn:schemas-microsoft-com:vml"
      xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns:m="http://schemas.microsoft.com/office/2004/12/omml"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <meta name="ProgId" content="Word.Document">
    <meta name="Generator" content="Microsoft Word 15">
    <meta name="Originator" content="Microsoft Word 15">
    <!--[if gte mso 9]>
    <xml>
        <o:OfficeDocumentSettings>
            <o:AllowPNG/>
        </o:OfficeDocumentSettings>
    </xml>
    <xml>
        <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
            <w:SpellingState>Clean</w:SpellingState>
            <w:GrammarState>Clean</w:GrammarState>
            <w:TrackMoves>false</w:TrackMoves>
            <w:TrackFormatting/>
            <w:PunctuationKerning/>
            <w:ValidateAgainstSchemas/>
            <w:SaveIfXMLInvalid>false</w:SaveIfXMLInvalid>
            <w:IgnoreMixedContent>false</w:IgnoreMixedContent>
            <w:AlwaysShowPlaceholderText>false</w:AlwaysShowPlaceholderText>
            <w:DoNotPromoteQF/>
            <w:LidThemeOther>EN-US</w:LidThemeOther>
            <w:LidThemeAsian>ZH-CN</w:LidThemeAsian>
            <w:LidThemeComplexScript>X-NONE</w:LidThemeComplexScript>
            <w:Compatibility>
                <w:BreakWrappedTables/>
                <w:SnapToGridInCell/>
                <w:WrapTextWithPunct/>
                <w:UseAsianBreakRules/>
                <w:DontGrowAutofit/>
                <w:SplitPgBreakAndParaMark/>
                <w:EnableOpenTypeKerning/>
                <w:DontFlipMirrorIndents/>
                <w:OverrideTableStyleHps/>
            </w:Compatibility>
        </w:WordDocument>
    </xml>
    <![endif]-->
    <style>
        /* 基础样式 */
        body {
            font-family: '微软雅黑', 'Microsoft YaHei', SimSun, Arial, sans-serif;
            font-size: 12pt;
            line-height: 1.8;
            color: #333333;
            margin: 2cm;
        }
        /* 标题 */
        h1 {
            font-size: 22pt;
            font-weight: bold;
            color: #1a1a1a;
            margin-top: 24pt;
            margin-bottom: 12pt;
            border-bottom: 2pt solid #4f46e5;
            padding-bottom: 6pt;
        }
        h2 {
            font-size: 16pt;
            font-weight: bold;
            color: #333333;
            margin-top: 18pt;
            margin-bottom: 10pt;
        }
        h3 {
            font-size: 14pt;
            font-weight: bold;
            color: #444444;
            margin-top: 14pt;
            margin-bottom: 8pt;
        }
        /* 段落 */
        p {
            margin-bottom: 10pt;
            text-align: justify;
        }
        /* 列表 */
        ul, ol {
            margin-left: 24pt;
            margin-bottom: 10pt;
        }
        li {
            margin-bottom: 4pt;
        }
        /* 代码 */
        code {
            font-family: Consolas, 'Courier New', monospace;
            background-color: #f5f5f5;
            padding: 2pt 4pt;
            border-radius: 3pt;
        }
        pre {
            font-family: Consolas, 'Courier New', monospace;
            background-color: #f5f5f5;
            padding: 10pt;
            margin: 10pt 0;
            border: 1pt solid #e0e0e0;
            white-space: pre-wrap;
            word-wrap: break-word;
        }
        /* 引用 */
        blockquote {
            border-left: 4pt solid #4f46e5;
            padding-left: 12pt;
            margin: 10pt 0;
            color: #666666;
            font-style: italic;
        }
        /* 表格 */
        table {
            border-collapse: collapse;
            width: 100%;
            margin: 10pt 0;
        }
        th, td {
            border: 1pt solid #cccccc;
            padding: 8pt;
            text-align: left;
        }
        th {
            background-color: #f0f0f0;
            font-weight: bold;
        }
        /* 链接 */
        a {
            color: #4f46e5;
            text-decoration: underline;
        }
    </style>
</head>
<body>
${htmlContent}
</body>
</html>`;
        return wordDoc;
    }

    async mdToPdf(markdown) {
        // 先解析 Markdown 为 HTML
        let htmlContent;
        if (typeof marked !== 'undefined') {
            htmlContent = marked.parse(markdown);
        } else {
            htmlContent = markdown
                .replace(/^### (.*$)/gim, '<h3>$1</h3>')
                .replace(/^## (.*$)/gim, '<h2>$1</h2>')
                .replace(/^# (.*$)/gim, '<h1>$1</h1>')
                .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
                .replace(/\*(.*?)\*/gim, '<em>$1</em>')
                .replace(/\n\n/g, '</p><p>')
                .replace(/\n/g, '<br>');
            htmlContent = '<p>' + htmlContent + '</p>';
        }

        if (typeof html2pdf !== 'undefined') {
            // 创建容器 - 必须完全可见才能让 html2canvas 正确渲染
            const container = document.createElement('div');
            container.id = 'pdf-render-container';
            container.innerHTML = `
                <div style="
                    font-family: 'Microsoft YaHei', SimSun, Arial, sans-serif;
                    font-size: 14px;
                    line-height: 1.8;
                    padding: 30px;
                    color: #333;
                    background: white;
                ">
                    <style>
                        #pdf-render-container h1 { font-size: 22px; font-weight: bold; margin: 16px 0 10px; color: #1a1a1a; border-bottom: 2px solid #4f46e5; padding-bottom: 6px; }
                        #pdf-render-container h2 { font-size: 18px; font-weight: bold; margin: 14px 0 8px; color: #333; }
                        #pdf-render-container h3 { font-size: 15px; font-weight: bold; margin: 10px 0 6px; color: #444; }
                        #pdf-render-container p { margin-bottom: 10px; }
                        #pdf-render-container ul, #pdf-render-container ol { margin-left: 20px; margin-bottom: 10px; }
                        #pdf-render-container li { margin-bottom: 4px; }
                        #pdf-render-container code { font-family: Consolas, monospace; background: #f0f0f0; padding: 1px 4px; border-radius: 3px; font-size: 13px; }
                        #pdf-render-container pre { font-family: Consolas, monospace; background: #f5f5f5; padding: 12px; margin: 10px 0; border-radius: 4px; white-space: pre-wrap; word-wrap: break-word; font-size: 12px; border: 1px solid #e0e0e0; }
                        #pdf-render-container blockquote { border-left: 3px solid #4f46e5; padding-left: 12px; margin: 10px 0; color: #666; }
                        #pdf-render-container a { color: #4f46e5; }
                        #pdf-render-container table { border-collapse: collapse; width: 100%; margin: 10px 0; }
                        #pdf-render-container th, #pdf-render-container td { border: 1px solid #ddd; padding: 6px 10px; text-align: left; }
                        #pdf-render-container th { background: #f5f5f5; font-weight: bold; }
                    </style>
                    ${htmlContent}
                </div>
            `;

            // 关键：容器必须可见！使用 opacity: 0 和绝对定位隐藏，但保持在文档流中
            container.style.cssText = `
                position: absolute;
                left: -9999px;
                top: 0;
                width: 800px;
                background: white;
            `;

            document.body.appendChild(container);

            // 等待 DOM 完全渲染
            await new Promise(resolve => setTimeout(resolve, 200));

            try {
                const element = container.querySelector('div');

                const pdfBlob = await html2pdf()
                    .set({
                        margin: [10, 10, 10, 10],
                        filename: 'document.pdf',
                        image: { type: 'jpeg', quality: 0.95 },
                        html2canvas: {
                            scale: 2,
                            useCORS: true,
                            logging: true, // 开启日志便于调试
                            allowTaint: true,
                            backgroundColor: '#ffffff'
                        },
                        jsPDF: {
                            unit: 'mm',
                            format: 'a4',
                            orientation: 'portrait'
                        }
                    })
                    .from(element)
                    .outputPdf('blob');

                this._pdfBlob = pdfBlob;
                console.log('PDF Blob 大小:', pdfBlob.size);
                return '[PDF 已生成，点击下载按钮保存]';
            } catch (error) {
                console.error('PDF 生成失败:', error);
                this.showToast('PDF 生成失败: ' + error.message, 'error');
                return htmlContent;
            } finally {
                if (document.body.contains(container)) {
                    document.body.removeChild(container);
                }
            }
        } else {
            this.showToast('PDF 库未加载', 'error');
            return htmlContent;
        }
    }

    mdToText(markdown) {
        return markdown
            .replace(/^#+\s*/gm, '')
            .replace(/\*\*\*(.*?)\*\*\*/g, '$1')
            .replace(/\*\*(.*?)\*\*/g, '$1')
            .replace(/\*(.*?)\*/g, '$1')
            .replace(/```[\s\S]*?```/g, (match) => match.replace(/```\w*\n?/g, '').trim())
            .replace(/`([^`]+)`/g, '$1')
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
            .replace(/^\s*[-*+]\s+/gm, '')
            .replace(/^>\s*/gm, '')
            .replace(/\n{3,}/g, '\n\n')
            .trim();
    }

    async convertDocx(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = async (e) => {
                try {
                    const arrayBuffer = e.target.result;
                    const result = await mammoth.extractRawText({ arrayBuffer });
                    resolve(this.formatMarkdown(result.value));
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = () => reject(new Error('读取失败'));
            reader.readAsArrayBuffer(file);
        });
    }

    async convertPdf(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = async (e) => {
                try {
                    const arrayBuffer = e.target.result;
                    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
                    let text = '';
                    for (let i = 1; i <= pdf.numPages; i++) {
                        const page = await pdf.getPage(i);
                        const content = await page.getTextContent();
                        const pageText = content.items.map(item => item.str).join(' ');
                        text += pageText + '\n\n';
                    }
                    resolve(this.formatMarkdown(text));
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = () => reject(new Error('读取失败'));
            reader.readAsArrayBuffer(file);
        });
    }

    async convertText(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(this.formatMarkdown(e.target.result));
            reader.onerror = () => reject(new Error('读取失败'));
            reader.readAsText(file);
        });
    }

    async convertRtf(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const rtf = e.target.result;
                    const text = rtf.replace(/\\par[d]?/g, '\n')
                        .replace(/\\'([0-9a-fA-F]{2})/g, (m, g1) => String.fromCharCode(parseInt(g1, 16)))
                        .replace(/\\[a-z]+[0-9]* ?/g, '')
                        .replace(/[{}]/g, '')
                        .replace(/\n{2,}/g, '\n');
                    resolve(this.formatMarkdown(text));
                } catch (err) {
                    reject(new Error('RTF 解析失败'));
                }
            };
            reader.onerror = () => reject(new Error('读取失败'));
            reader.readAsText(file);
        });
    }

    async convertDoc(file) {
        throw new Error('.doc 不支持，请转换为 .docx');
    }

    formatMarkdown(text) {
        if (!text) return '';
        let lines = text.split(/\r?\n/).map(l => l.trim());
        let result = [];
        for (let line of lines) {
            if (!line) {
                result.push('');
                continue;
            }
            if (/^([\u4e00-\u9fa5\w\s]{2,20})[：:。.？！?!]?$/.test(line) && line.length < 30) {
                result.push(`## ${line.replace(/[：:。.？！?!]$/, '')}`);
                continue;
            }
            if (/^(\d+\.|[-*•])\s?/.test(line)) {
                result.push(`- ${line.replace(/^(\d+\.|[-*•])\s?/, '')}`);
                continue;
            }
            result.push(line);
        }
        return result.join('\n').replace(/\n{3,}/g, '\n\n');
    }

    showResultModal() {
        const modal = document.getElementById('resultModal');
        const content = document.getElementById('markdownContent');
        content.value = this.convertedContent;
        modal.style.display = 'flex';
    }

    closeResultModal() {
        document.getElementById('resultModal').style.display = 'none';
    }

    downloadResult() {
        if (!this.convertedContent && !this._pdfBlob) {
            this.showToast('没有可下载的内容', 'error');
            return;
        }

        let blob, filename;
        const baseName = this.files.length > 0
            ? this.files[0].name.replace(/\.[^/.]+$/, '')
            : 'document';

        if (this.currentMode === 'toMd') {
            blob = new Blob([this.convertedContent], { type: 'text/markdown' });
            filename = baseName + '.md';
        } else {
            switch (this.outputFormat) {
                case 'html':
                    blob = new Blob([this.convertedContent], { type: 'text/html' });
                    filename = baseName + '.html';
                    break;
                case 'docx':
                    blob = new Blob([this.convertedContent], { type: 'application/msword' });
                    filename = baseName + '.doc';
                    break;
                case 'pdf':
                    blob = this._pdfBlob || new Blob([this.convertedContent], { type: 'text/html' });
                    filename = baseName + (this._pdfBlob ? '.pdf' : '.html');
                    break;
                case 'txt':
                    blob = new Blob([this.convertedContent], { type: 'text/plain' });
                    filename = baseName + '.txt';
                    break;
            }
        }

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showToast(`已下载 ${filename}`, 'success');
        this.closeResultModal();
    }

    async copyToClipboard() {
        if (!this.convertedContent) {
            this.showToast('没有可复制的内容', 'error');
            return;
        }

        try {
            await navigator.clipboard.writeText(this.convertedContent);
            this.showToast('已复制到剪贴板', 'success');
        } catch (error) {
            const textArea = document.createElement('textarea');
            textArea.value = this.convertedContent;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showToast('已复制到剪贴板', 'success');
        }
    }

    showToast(message, type = 'info') {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    new DocumentConverter();
});
