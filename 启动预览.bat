@echo off
chcp 65001 >nul
cd /d %~dp0
echo ============================================
echo   洛克王国·世界档案馆 - 本地预览
echo   启动后在浏览器打开 http://localhost:7100/
echo   关闭本窗口即停止服务器
echo ============================================
npm run dev -- --port 7100
pause
