@echo off
setlocal enabledelayedexpansion
set FILTER_BRANCH_SQUELCH_WARNING=1
cd /d "c:\Users\zakia\OneDrive\Desktop\Project\anime-store-ecommerce"
"C:\Program Files\Git\bin\git.exe" filter-branch --tree-filter "if exist .env del .env" -f HEAD
