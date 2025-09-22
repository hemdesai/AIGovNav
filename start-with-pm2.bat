@echo off
echo Starting AI Governance Navigator with PM2...
cd /d C:\Users\hedesa\OneDrive - SAS\Code\AIGOVNAV\AIGovNav
pm2 start npm --name "aigovnav" -- run dev
pm2 save
pm2 startup
echo.
echo Application started successfully!
echo.
echo Access the application at:
echo Frontend: http://10.32.15.218:5173
echo Backend API: http://10.32.15.218:3000/api
echo.
echo To check status: pm2 status
echo To check logs: pm2 logs
echo To stop: pm2 stop aigovnav
echo To restart: pm2 restart aigovnav