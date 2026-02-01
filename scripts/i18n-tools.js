/** ========= 数组感知的结构校验工具 ========= */

/** 生成对象“形状”：把叶子替换为 true，数组保留为元素形状列表 */
function _shapeOf(value) {
  if (Array.isArray(value)) return value.map(_shapeOf);
  if (value && typeof value === "object") {
    const out = {};
    for (const k of Object.keys(value)) out[k] = _shapeOf(value[k]);
    return out;
  }
  return true; // 叶子
}

/** 对比两个形状，记录差异（缺失/多余/类型不匹配） */
function _diffShapes(base, other, prefix = "") {
  const issues = [];

  // 对象
  if (base && typeof base === "object" && !Array.isArray(base)) {
    const baseKeys = Object.keys(base);
    const otherKeys = other && typeof other === "object" && !Array.isArray(other) ? Object.keys(other) : [];

    for (const k of baseKeys) {
      if (!(k in (other || {}))) issues.push(`MISSING key: ${prefix}${k}`);
    }
    for (const k of otherKeys) {
      if (!(k in (base || {}))) issues.push(`EXTRA key: ${prefix}${k}`);
    }
    for (const k of baseKeys) {
      if (k in (other || {})) {
        issues.push(..._diffShapes(base[k], other[k], `${prefix}${k}.`));
      }
    }
    return issues;
  }

  // 数组
  if (Array.isArray(base)) {
    if (!Array.isArray(other)) {
      issues.push(`TYPE mismatch at ${prefix.slice(0, -1)} (array vs non-array)`);
      return issues;
    }
    const maxLen = Math.max(base.length, other.length);
    for (let i = 0; i < maxLen; i++) {
      if (i >= base.length) issues.push(`EXTRA array item at ${prefix}[${i}]`);
      else if (i >= other.length) issues.push(`MISSING array item at ${prefix}[${i}]`);
      else issues.push(..._diffShapes(base[i], other[i], `${prefix}[${i}].`));
    }
    return issues;
  }

  // 叶子 -> 无需比较内容（结构一致即可）
  return issues;
}

const fs = require('fs');
const path = require('path');

const LOCALES_DIR = path.join(process.cwd(), 'public', 'locales');
const SUPPORTED_LOCALES = ['zh', 'en', 'de'];
const NAMESPACES = ['common', 'mirror'];

/**
 * 多语言开发工具类
 */
class I18nDevTools {
  constructor() {
    this.ensureDirectories();
  }

  /**
   * 确保目录结构存在
   */
  ensureDirectories() {
    if (!fs.existsSync(LOCALES_DIR)) {
      fs.mkdirSync(LOCALES_DIR, { recursive: true });
    }

    for (const locale of SUPPORTED_LOCALES) {
      const localeDir = path.join(LOCALES_DIR, locale);
      if (!fs.existsSync(localeDir)) {
        fs.mkdirSync(localeDir, { recursive: true });
      }
    }
  }

  /**
   * 添加新的翻译键
   */
  addTranslationKey(namespace, keyPath, translations) {
    console.log(`🔧 添加翻译键: ${namespace}.${keyPath}`);

    for (const locale of SUPPORTED_LOCALES) {
      const filePath = path.join(LOCALES_DIR, locale, `${namespace}.json`);
      
      let data = {};
      if (fs.existsSync(filePath)) {
        try {
          data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        } catch (error) {
          console.error(`❌ 解析错误 ${filePath}:`, error.message);
          continue;
        }
      }

      // 设置嵌套值
      this.setNestedValue(data, keyPath, translations[locale] || `[${locale}] ${keyPath}`);

      // 写回文件
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
      console.log(`  ✅ 更新 ${locale}/${namespace}.json`);
    }
  }

  /**
   * 删除翻译键
   */
  removeTranslationKey(namespace, keyPath) {
    console.log(`🗑️  删除翻译键: ${namespace}.${keyPath}`);

    for (const locale of SUPPORTED_LOCALES) {
      const filePath = path.join(LOCALES_DIR, locale, `${namespace}.json`);
      
      if (!fs.existsSync(filePath)) continue;

      try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        this.deleteNestedValue(data, keyPath);
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
        console.log(`  ✅ 从 ${locale}/${namespace}.json 删除`);
      } catch (error) {
        console.error(`❌ 处理错误 ${filePath}:`, error.message);
      }
    }
  }

  /**
   * 同步翻译键结构
   */
  syncTranslationKeys() {
    console.log('🔄 同步翻译键结构...\n');

    for (const namespace of NAMESPACES) {
      console.log(`📋 处理 ${namespace} 命名空间:`);

      // 收集所有键
      const allKeys = new Set();
      const translationData = {};

      for (const locale of SUPPORTED_LOCALES) {
        const filePath = path.join(LOCALES_DIR, locale, `${namespace}.json`);
        
        if (fs.existsSync(filePath)) {
          try {
            const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            translationData[locale] = data;
            
            // 收集所有键
            this.getDeepKeys(data).forEach(key => allKeys.add(key));
          } catch (error) {
            console.error(`  ❌ 解析错误 ${filePath}:`, error.message);
          }
        } else {
          translationData[locale] = {};
        }
      }

      // 为每个语言添加缺失的键
      for (const locale of SUPPORTED_LOCALES) {
        const data = translationData[locale];
        let updated = false;

        for (const key of allKeys) {
          if (!this.getNestedValue(data, key)) {
            // 尝试从中文版本获取值，否则使用占位符
            const zhValue = this.getNestedValue(translationData['zh'], key);
            const fallbackValue = zhValue || `[${locale}] ${key}`;
            
            this.setNestedValue(data, key, fallbackValue);
            updated = true;
            console.log(`  + 添加 ${locale}: ${key}`);
          }
        }

        if (updated) {
          const filePath = path.join(LOCALES_DIR, locale, `${namespace}.json`);
          fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
          console.log(`  ✅ 更新 ${locale}/${namespace}.json`);
        } else {
          console.log(`  ✅ ${locale} - 无需更新`);
        }
      }

      console.log('');
    }
  }

  /**
   * 生成翻译模板
   */
  generateTemplate(namespace, outputPath) {
    console.log(`📝 生成 ${namespace} 翻译模板...`);

    const template = {
      zh: {},
      en: {},
      de: {}
    };

    // 从现有文件收集结构
    const zhFile = path.join(LOCALES_DIR, 'zh', `${namespace}.json`);
    if (fs.existsSync(zhFile)) {
      try {
        const zhData = JSON.parse(fs.readFileSync(zhFile, 'utf8'));
        const keys = this.getDeepKeys(zhData);
        
        for (const key of keys) {
          template.zh[key] = this.getNestedValue(zhData, key);
          template.en[key] = `[EN] ${key}`;
          template.de[key] = `[DE] ${key}`;
        }
      } catch (error) {
        console.error('❌ 生成模板时出错:', error.message);
        return;
      }
    }

    const outputFilePath = outputPath || `${namespace}-template.json`;
    fs.writeFileSync(outputFilePath, JSON.stringify(template, null, 2), 'utf8');
    console.log(`✅ 模板已保存到: ${outputFilePath}`);
  }

  /**
   * 验证翻译文件
   */
  validateTranslations() {
    console.log('🔍 验证翻译文件...\n');

    let hasErrors = false;

    for (const namespace of NAMESPACES) {
      console.log(`📋 验证 ${namespace}:`);

      const translationData = {};
      
      // 加载所有语言数据
      for (const locale of SUPPORTED_LOCALES) {
        const filePath = path.join(LOCALES_DIR, locale, `${namespace}.json`);
        
        if (fs.existsSync(filePath)) {
          try {
            translationData[locale] = JSON.parse(fs.readFileSync(filePath, 'utf8'));
          } catch (error) {
            console.error(`  ❌ JSON 解析错误 ${locale}:`, error.message);
            hasErrors = true;
          }
        } else {
          console.error(`  ❌ 文件不存在: ${filePath}`);
          hasErrors = true;
        }
      }

      // 比较键结构
      const baseKeys = this.getDeepKeys(translationData['zh'] || {});
      
      for (const locale of SUPPORTED_LOCALES) {
        if (locale === 'zh') continue;
        
        const currentKeys = this.getDeepKeys(translationData[locale] || {});
        const missingKeys = baseKeys.filter(key => !currentKeys.includes(key));
        const extraKeys = currentKeys.filter(key => !baseKeys.includes(key));

        if (missingKeys.length > 0) {
          console.error(`  ❌ ${locale} 缺少键: ${missingKeys.join(', ')}`);
          hasErrors = true;
        }

        if (extraKeys.length > 0) {
          console.error(`  ⚠️  ${locale} 额外键: ${extraKeys.join(', ')}`);
        }

        if (missingKeys.length === 0 && extraKeys.length === 0) {
          console.log(`  ✅ ${locale} - 结构完整`);
        }
      }

      console.log('');
    }

    if (hasErrors) {
      console.log('❌ 发现验证错误！');
      process.exit(1);
    } else {
      console.log('🎉 所有翻译文件验证通过！');
    }
  }

  /**
   * 工具方法：设置嵌套值
   */
  setNestedValue(obj, path, value) {
    const keys = path.split('.');
    let current = obj;

    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      if (!(key in current) || typeof current[key] !== 'object') {
        current[key] = {};
      }
      current = current[key];
    }

    current[keys[keys.length - 1]] = value;
  }

  /**
   * 工具方法：获取嵌套值
   */
  getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => current && current[key], obj);
  }

  /**
   * 工具方法：删除嵌套值
   */
  deleteNestedValue(obj, path) {
    const keys = path.split('.');
    let current = obj;

    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      if (!(key in current)) return;
      current = current[key];
    }

    delete current[keys[keys.length - 1]];
  }

  /**
   * 工具方法：获取所有深层键
   */
  getDeepKeys(obj, prefix = '') {
    let keys = [];

    for (const key in obj) {
      const fullKey = prefix ? `${prefix}.${key}` : key;

      if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
        keys = keys.concat(this.getDeepKeys(obj[key], fullKey));
      } else {
        keys.push(fullKey);
      }
    }

    return keys;
  }
}

// CLI 接口
function main() {
  const tools = new I18nDevTools();
  const command = process.argv[2];

  switch (command) {
    case 'add':
      const namespace = process.argv[3];
      const keyPath = process.argv[4];
      const zhText = process.argv[5] || `[zh] ${keyPath}`;
      const enText = process.argv[6] || `[en] ${keyPath}`;
      const deText = process.argv[7] || `[de] ${keyPath}`;
      
      tools.addTranslationKey(namespace, keyPath, {
        zh: zhText,
        en: enText,
        de: deText
      });
      break;

    case 'remove':
      const removeNamespace = process.argv[3];
      const removeKeyPath = process.argv[4];
      tools.removeTranslationKey(removeNamespace, removeKeyPath);
      break;

    case 'sync':
      tools.syncTranslationKeys();
      break;

    case 'validate':
      tools.validateTranslations();
      break;

    case 'template':
      const templateNamespace = process.argv[3];
      const outputPath = process.argv[4];
      tools.generateTemplate(templateNamespace, outputPath);
      break;

    case 'help':
    default:
      console.log(`
🌍 多语言开发工具

用法:
  node scripts/i18n-tools.js <command> [options]

命令:
  add <namespace> <key> [zh] [en] [de]  添加新的翻译键
  remove <namespace> <key>              删除翻译键
  sync                                  同步所有语言的键结构
  validate                              验证翻译文件完整性
  template <namespace> [output]         生成翻译模板
  help                                  显示帮助信息

示例:
  # 添加新的翻译键
  node scripts/i18n-tools.js add mirror "hero.newKey" "新标题" "New Title" "Neuer Titel"
  
  # 删除翻译键
  node scripts/i18n-tools.js remove mirror "hero.oldKey"
  
  # 同步所有语言
  node scripts/i18n-tools.js sync
  
  # 验证翻译文件
  node scripts/i18n-tools.js validate
  
  # 生成模板
  node scripts/i18n-tools.js template mirror mirror-template.json
      `);
      break;
  }
}

// 导出类以供其他脚本使用
module.exports = I18nDevTools;

// 如果直接运行此脚本
if (require.main === module) {
  main();
}
