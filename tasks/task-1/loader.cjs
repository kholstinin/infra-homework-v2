const yaml = require("yaml");
const fs = require("node:fs");
const path = require("node:path")

const { registerHooks } = require('node:module');

registerHooks({
  load(url, context, nextLoad) {
    const ext = path.extname(url);
    if (ext === '.yml' || ext === '.yaml') {
      const result = nextLoad(url, context);
      const modifiedSource = `module.exports=${JSON.stringify(yaml.parse(result.source))}`;

      return { source: modifiedSource, format: 'json', shortCircuit: true };
    }

    return nextLoad(url, context);
  }
});