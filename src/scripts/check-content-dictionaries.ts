import { irmContentByLocale } from "@/i18n/content/irm";
import { mirrorContentByLocale } from "@/i18n/content/mirror";
import { sandboxContentByLocale } from "@/i18n/content/sandbox";
import { sandboxPromptContentByLocale } from "@/i18n/content/sandbox-prompts";
import { checkContentDictionaryShape } from "@/i18n/checkContentDictionaryShape";

function printResult(
  title: string,
  items: string[],
) {
  if (!items.length) return;

  console.log(`  ${title} (${items.length})`);
  for (const item of items) {
    console.log(`    - ${item}`);
  }
}

function run() {
  const checks = [
    checkContentDictionaryShape(
      irmContentByLocale.en,
      irmContentByLocale.de,
      "irm",
      "de",
    ),
    checkContentDictionaryShape(
      irmContentByLocale.en,
      irmContentByLocale.zh,
      "irm",
      "zh",
    ),

    checkContentDictionaryShape(
      mirrorContentByLocale.en,
      mirrorContentByLocale.de,
      "mirror",
      "de",
    ),
    checkContentDictionaryShape(
      mirrorContentByLocale.en,
      mirrorContentByLocale.zh,
      "mirror",
      "zh",
    ),

    checkContentDictionaryShape(
      sandboxContentByLocale.en,
      sandboxContentByLocale.de,
      "sandbox",
      "de",
    ),
    checkContentDictionaryShape(
      sandboxContentByLocale.en,
      sandboxContentByLocale.zh,
      "sandbox",
      "zh",
    ),

    checkContentDictionaryShape(
      sandboxPromptContentByLocale.en,
      sandboxPromptContentByLocale.de,
      "sandbox-prompts",
      "de",
    ),
    checkContentDictionaryShape(
      sandboxPromptContentByLocale.en,
      sandboxPromptContentByLocale.zh,
      "sandbox-prompts",
      "zh",
    ),
  ];

  let hasError = false;

  console.log("Content dictionary completeness check\n");

  for (const result of checks) {
    console.log(`Group: ${result.group} | Locale: ${result.locale}`);

    if (result.ok) {
      console.log("  OK\n");
      continue;
    }

    hasError = true;

    printResult("Missing keys", result.missingKeys);
    printResult("Non-string leaf keys", result.nonStringLeafKeys);
    console.log("");
  }

  if (hasError) {
    process.exitCode = 1;
  } else {
    console.log("All content dictionaries are aligned.");
  }
}

run();

