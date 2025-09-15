#!/bin/bash

echo "修复页面title警告..."

# 修复所有直接使用 t() 在 title 中的页面
find src/pages -name "*.tsx" -exec sed -i '' 's/<title>{t(\([^}]*\))}<\/title>/<title>{String(t(\1))}<\/title>/g' {} \;

# 修复包含插值的title
find src/pages -name "*.tsx" -exec sed -i '' 's/<title>{\([^{}]*\)t(\([^}]*\))\([^{}]*\)}<\/title>/<title>{String(\1t(\2)\3)}<\/title>/g' {} \;

echo "修复完成！"
