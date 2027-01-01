import assert from "node:assert/strict";
import { test } from "node:test";
import { format } from "prettier";
import config from "../index.js";

const ts = code => format(code, { ...config, filepath: "file.tsx" });
const scss = code => format(code, { ...config, filepath: "file.scss" });
const lines = (...code) => code.join("\n") + "\n";

test("sorts the imports into their groups", async () => {
    const input = lines(
        'import styles from "./page.module.scss";',
        'import { local } from "./local";',
        'import { alias } from "@/lib/alias";',
        'import { Button } from "@caidant/ui";',
        'import z from "zod";',
        'import loader from "nextjs-toploader";',
        'import Link from "next/link";',
        'import { createRoot } from "react-dom/client";',
        'import { useState } from "react";',
        'import fs from "node:fs";'
    );

    assert.equal(
        await ts(input),
        lines(
            'import fs from "node:fs";',
            'import { useState } from "react";',
            'import { createRoot } from "react-dom/client";',
            'import Link from "next/link";',
            'import loader from "nextjs-toploader";',
            'import z from "zod";',
            'import { Button } from "@caidant/ui";',
            'import { alias } from "@/lib/alias";',
            'import { local } from "./local";',
            'import styles from "./page.module.scss";'
        )
    );
});

test("keeps imports without a name where they are", async () => {
    const input = lines(
        'import "server-only";',
        'import "@caidant/ui/styles/reset.scss";',
        'import "@caidant/ui/styles/tokens.scss";',
        'import "@caidant/ui/styles/motion.scss";',
        'import "./styles.scss";'
    );

    assert.equal(await ts(input), input);
});

test("indents with 4 spaces", async () => {
    assert.equal(
        await ts("const a = () => {\nreturn 1;\n};\n"),
        "const a = () => {\n    return 1;\n};\n"
    );
});

test("sorts CSS declarations alphabetically", async () => {
    assert.equal(
        await scss(".a {\n    width: 1px;\n    display: flex;\n}\n"),
        ".a {\n    display: flex;\n    width: 1px;\n}\n"
    );
});

test("keeps a longhand after its shorthand", async () => {
    const input = ".a {\n    margin: 0;\n    margin-left: 4px;\n}\n";

    assert.equal(await scss(input), input);
});
