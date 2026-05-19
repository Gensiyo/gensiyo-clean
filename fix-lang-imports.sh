#!/bin/bash

echo "🔧 Fixing all getLangFromRequest usage..."

# 找到所有使用 getLangFromRequest 的文件
files=$(grep -rl "getLangFromRequest" app/ 2>/dev/null)

if [ -z "$files" ]; then
  echo "✅ No files to fix"
  exit 0
fi

echo "Found files to fix:"
echo "$files"
echo ""

# 对每个文件进行处理
for file in $files; do
  echo "Processing: $file"
  
  # 添加 "use client" 如果不存在
  if ! grep -q '"use client"' "$file"; then
    sed -i.bak '1s/^/"use client";\n\n/' "$file"
  fi
  
  # 替换导入
  sed -i.bak 's/getLangFromRequest/useLang/g' "$file"
  sed -i.bak 's/@\/lib\/lang\/serverLang/@\/lib\/lang\/clientLang/g' "$file"
  sed -i.bak 's/from "@\/lib\/lang"/from "@\/lib\/lang\/clientLang"/g' "$file"
  
  # 替换 async function 为普通 function
  sed -i.bak 's/export default async function/export default function/g' "$file"
  
  # 替换函数调用
  sed -i.bak 's/await getLangFromRequest()/useLang()/g' "$file"
  sed -i.bak 's/const lang = getLangFromRequest()/const lang = useLang()/g' "$file"
  
  # 清理备份文件
  rm "${file}.bak" 2>/dev/null
  
  echo "  ✓ Fixed"
done

echo ""
echo "✅ All files fixed!"
