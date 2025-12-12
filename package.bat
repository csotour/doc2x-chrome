@echo off
echo 正在准备打包Chrome扩展程序...

REM 创建临时打包目录
if exist "package" rmdir /s /q "package"
mkdir package

REM 复制必要文件到打包目录
echo 复制文件...
copy manifest.json package\
copy popup.html package\
copy popup.css package\
copy popup.js package\
copy background.js package\
copy content.js package\

REM 复制icons文件夹
xcopy icons package\icons\ /E /I

REM 复制lib文件夹
xcopy lib package\lib\ /E /I

echo.
echo 打包完成！
echo.
echo 请按以下步骤完成打包：
echo 1. 打开Chrome浏览器
echo 2. 访问 chrome://extensions/
echo 3. 启用"开发者模式"
echo 4. 点击"打包扩展程序"
echo 5. 选择 "package" 文件夹作为扩展程序根目录
echo 6. 点击"打包扩展程序"
echo.
echo 或者直接使用"加载已解压的扩展程序"加载 package 文件夹
echo.
pause