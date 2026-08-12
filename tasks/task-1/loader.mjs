import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import yaml from "yaml";
import path from "node:path";
import { registerHooks } from "node:module";

console.log("yaml out");

/**
 * В этом файле наладить работы не могу.
 * Ловлю такой вывод:
 * --------------------------------------------------
$ yarn run test:esm
yaml out

node:internal/modules/run_main:107
    triggerUncaughtException(
    ^
TypeError [ERR_UNKNOWN_FILE_EXTENSION]: Unknown file extension ".yml" for D:\projects\infra-homework-v2\tasks\task-1\test\config.yml
    at Object.getFileProtocolModuleFormat [as file:] (node:internal/modules/esm/get_format:185:9)
    at defaultGetFormat (node:internal/modules/esm/get_format:211:36)
    at defaultLoad (node:internal/modules/esm/load:94:16)
    at nextLoad (node:internal/modules/esm/hooks:785:28)
    at AsyncLoaderHooksOnLoaderHookWorker.load (node:internal/modules/esm/hooks:416:26)
    at handleMessage (node:internal/modules/esm/worker:251:24)
    at Immediate.checkForMessages (node:internal/modules/esm/worker:193:28)
    at process.processImmediate (node:internal/timers:504:21) {
  code: 'ERR_UNKNOWN_FILE_EXTENSION'
}

Node.js v24.11.1
 * --------------------------------------------------
 * Почему нода не заходит в функции понять не могу. По идее должен выводиться
 * console.log("specifier", specifier);
 * и
 * console.log("url", url); 
 * но нода туда даже не заходит.
 */


registerHooks({
  resolve: function(specifier, context, nextResolve){
    console.log("specifier", specifier);
    if (specifier.endsWith(".yml") || specifier.endsWith(".yaml")) {
      const url = new URL(specifier, context.parentURL);
      url.searchParams.set("loader", "yaml");
      return { url: url.href, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
  load: function(url, context, nextLoad){
    const urlObj = new URL(url);

    console.log("url", url);

    if (urlObj.searchParams.get("loader") === "yaml") {
      const cleanUrl = url.split("?")[0];
      const filePath = fileURLToPath(cleanUrl);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const parsed = yaml.parse(fileContent);

      return {
        source: JSON.stringify(parsed),
        format: "json",
        shortCircuit: true,
      };
    }

    return nextLoad(url, context);
  },
});
