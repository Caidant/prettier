import { fileURLToPath } from "node:url";

// Resolved from here, so that projects don't have to install the plugins themselves
const plugin = name => fileURLToPath(import.meta.resolve(name));

const STYLE = "[.](css|scss|sass|less)$";

/** @type {import("prettier").Config} */
const config = {
    tabWidth: 4,
    printWidth: 100,
    semi: true,
    singleQuote: false,
    trailingComma: "es5",
    arrowParens: "avoid",
    bracketSameLine: true,

    plugins: [plugin("@ianvs/prettier-plugin-sort-imports"), plugin("prettier-plugin-css-order")],

    // Imports without a name (`import "./reset.scss"`) are never moved, and nothing moves past them
    importOrder: [
        "<BUILTIN_MODULES>",
        "^react(-dom)?(/|$)",
        "^next(/|$)",
        "<THIRD_PARTY_MODULES>",
        "^@caidant/",
        "^@/",
        `^[.](?!.*${STYLE})`,
        `^[.].*${STYLE}`,
    ],
};

export default config;
