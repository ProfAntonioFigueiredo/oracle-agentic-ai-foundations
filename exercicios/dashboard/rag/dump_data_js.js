// Lê webapp/js/data.js e imprime courseData como JSON no stdout.
// Usa vm.runInContext (não eval/require) pra não arriscar quebrar com as
// aspas/template literals/backticks que o arquivo tem de sobra.
const fs = require("fs");
const vm = require("vm");

const dataJsPath = process.argv[2];
const code = fs.readFileSync(dataJsPath, "utf8");

// `const courseData = ...` no topo do arquivo é uma binding léxica — não
// vira propriedade do objeto global do sandbox sozinha. Anexa uma linha
// que expõe explicitamente via `this` (o global object do vm context).
const wrapped = code + "\nthis.courseData = courseData;";

const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(wrapped, sandbox);

process.stdout.write(JSON.stringify(sandbox.courseData));
