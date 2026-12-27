@echo off
cd /d "%~dp0"
where git >nul 2>nul
if errorlevel 1 (
  echo Git is not installed. Get it from https://git-scm.com/download/win and run this again.
  goto end
)
echo First create an EMPTY PUBLIC repository at https://github.com/new
echo Then in that repository: Settings, Pages, Source = GitHub Actions
echo.
set "REPO="
set /p "REPO=Paste your repository link: "
if not defined REPO goto end
if not exist .git git init
git config user.name >nul 2>nul
if not errorlevel 1 goto haveName
set /p "GNAME=Your name: "
call git config user.name "%%GNAME%%"
:haveName
git config user.email >nul 2>nul
if not errorlevel 1 goto haveMail
set /p "GMAIL=Your GitHub email: "
call git config user.email "%%GMAIL%%"
:haveMail
git add -A
git commit -m "Update website"
git branch -M main
git remote remove origin >nul 2>nul
git remote add origin "%REPO%"
git push -u origin main
if errorlevel 1 (
  echo.
  echo Push FAILED. Read the message above. The repository must be empty and you must be signed in.
  goto end
)
echo.
echo Done. Open the Actions tab of your repository. A green tick means the site is live.
:end
pause
