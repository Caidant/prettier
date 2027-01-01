# @caidant/prettier

The Prettier configuration of Caidant.

## Installation

The package is in GitHub Packages. Add to the `.npmrc` of the project:

```ini
@caidant:registry=https://npm.pkg.github.com
```

GitHub Packages asks for a GitHub token even for public packages. Create one with `read:packages` and set it once in your `~/.npmrc`:

```ini
//npm.pkg.github.com/:_authToken=YOUR_TOKEN
```

Then install it:

```bash
pnpm add -D @caidant/prettier prettier
```

And add to the `package.json`:

```json
{
    "prettier": "@caidant/prettier",
    "scripts": {
        "format": "prettier --write .",
        "format:check": "prettier --check ."
    }
}
```

Prettier skips what is in `.gitignore`. Put other files which it must not touch into `.prettierignore`, e.g.
`pnpm-lock.yaml` and `next-env.d.ts`.

## Style

4 spaces, lines of 100 characters, semicolons, double quotes, trailing commas where ES5 allows them.

## Imports

Sorted into these groups, without blank lines between them:

1. Node.js (`node:fs`)
2. `react`, `react-dom`
3. `next`
4. other packages
5. `@caidant/*`
6. `@/*`
7. relative imports
8. relative style imports (`./page.module.scss`)

Imports without a name, like `import "server-only"` or `import "./reset.scss"`, are never moved, and no import is
sorted past them, as their order can change how the app behaves or looks.

## CSS

Declarations in CSS and SCSS files are sorted alphabetically.

## Release

1. Set the `version` in `package.json`, remove `(unreleased)` from its section in `CHANGELOG.md`, commit and push
2. Push the tag: `git tag v1.0.0 && git push origin v1.0.0`

The [workflow](.github/workflows/publish.yml) checks that tag, `package.json` and changelog match, tests, publishes
to GitHub Packages and creates the GitHub release.

## License

[Apache-2.0](LICENSE)
