import { en } from "@/i18n/dictionaries/en";
import { de } from "@/i18n/dictionaries/de";
import { zh } from "@/i18n/dictionaries/zh";
import { checkDictionaryShape } from "@/i18n/checkDictionaryShape";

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
    checkDictionaryShape(en, de, "de"),
    checkDictionaryShape(en, zh, "zh"),
  ];

  let hasError = false;

  console.log("Dictionary completeness check\n");

  for (const result of checks) {
    console.log(`Locale: ${result.locale}`);

    if (result.ok) {
      console.log("  OK\n");
      continue;
    }

    hasError = true;

    printResult("Missing keys", result.missingKeys);
    printResult("Extra keys", result.extraKeys);
    printResult("Non-string leaf keys", result.nonStringLeafKeys);
    console.log("");
  }

  if (hasError) {
    process.exitCode = 1;
  } else {
    console.log("All dictionaries are aligned.");
  }
}

run();

