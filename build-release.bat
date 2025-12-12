@echo off
setlocal enabledelayedexpansion

echo ========================================
echo    文档转Markdown工具 - 发布打包
echo ========================================
echo.

REM 获取版本号
for /f "tokens=2 delims=:" %%a in ('findstr "version" manifest.json') do (
    set version=%%a
    set version=!version:"=!
    set version=!version:,=!
    set version=!version: =!
)

echo 当前版本: !version!
echo.

REM 创建发布目录
set release_dir=release-!version!
if exist "!release_dir!" rmdir /s /q "!release_dir!"
mkdir "!release_dir!"

echo 正在复制文件到发布目录...

REM 复制核心文件
copy manifest.json "!release_dir!\"
copy popup.html "!release_dir!\"
copy popup.css "!release_dir!\"
copy popup.js "!release_dir!\"
copy background.js "!release_dir!\"
copy content.js "!release_dir!\"

REM 复制资源文件夹
echo 复制图标文件...
xcopy icons "!release_dir!\icons\" /E /I /Q

echo 复制库文件...
xcopy lib "!release_dir!\lib\" /E /I /Q

REM 创建README文件
echo 创建README文件...
(
echo 文档转Markdown工具 v!version!
echo ================================
echo.
echo 安装说明：
echo 1. 打开Chrome浏览器
echo 2. 访问 chrome://extensions/
echo 3. 启用"开发者模式"
echo 4. 点击"加载已解压的扩展程序"
echo 5. 选择此文件夹
echo.
echo 功能特性：
echo - 支持Word文档（.docx）转换
echo - 支持PDF文件转换
echo - 支持文本文件（.txt, .rtf）转换
echo - 拖拽上传文件
echo - 一键下载Markdown文件
echo - 复制到剪贴板功能
echo.
echo 使用方法：
echo 1. 点击浏览器工具栏中的扩展图标
echo 2. 选择或拖拽要转换的文件
echo 3. 点击"开始转换"
echo 4. 下载或复制转换结果
echo.
echo 支持格式：DOC, DOCX, PDF, TXT, RTF
) > "!release_dir!\README.txt"

REM 创建版本信息文件
(
echo {
echo   "name": "文档转Markdown工具",
echo   "version": "!version!",
echo   "build_date": "!date! !time!",
echo   "description": "将Word、PDF等文档转换为Markdown格式"
echo }
) > "!release_dir!\version.json"

echo.
echo ========================================
echo 打包完成！
echo ========================================
echo.
echo 发布文件夹: !release_dir!
echo.
echo 下一步操作：
echo 1. 测试扩展程序：
echo    - 在Chrome中加载 !release_dir! 文件夹
echo    - 测试所有功能是否正常
echo.
echo 2. 创建CRX包：
echo    - 在chrome://extensions/页面
echo    - 点击"打包扩展程序"
echo    - 选择 !release_dir! 文件夹
echo.
echo 3. 发布到Chrome Web Store：
echo    - 访问 https://chrome.google.com/webstore/devconsole
echo    - 上传生成的.crx文件
echo.
pause