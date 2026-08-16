import fs from "node:fs";
import { fileURLToPath } from "node:url";
import yaml from "yaml";
import path from "node:path";

export const load = (url, context, nextLoad) => {
  const ext = path.extname(url);
  if (ext === ".yml" || ext === ".yaml") {

    const filePath = fileURLToPath(url);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const modifiedSource = `${JSON.stringify(yaml.parse(fileContent))}`;

    return { source: modifiedSource, format: "json", shortCircuit: true };
  }

  return nextLoad(url, context);
};
