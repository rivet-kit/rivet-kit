# Rivet Kit

A modular UI component ecosystem for modern web frameworks, hosted under [@rivet-kit](https://github.com/rivet-kit).

## Packages

| Package                                | Status   | Version | Description                                                 |
| -------------------------------------- | -------- | ------- | ----------------------------------------------------------- |
| [`@rivet-kit/vue3`](./packages/vue3)   | Ready    | `0.1.0` | Core UI primitives, components, and design tokens for Vue 3 |
| [`@rivet-kit/react`](./packages/react) | Upcoming | `0.0.0` | UI component library for React                              |

---

## Installing Packages in Local Projects

Packages are published to GitHub Packages under the `@rivet-kit` scope.

### 1. Authenticate with GitHub Packages

Create a Personal Access Token (classic) on GitHub with `read:packages` permission:

- Go to GitHub -> **Settings** -> **Developer settings** -> **Personal access tokens** -> **Tokens (classic)**
- Generate new token with scope: `read:packages`

Configure npm with your token by adding to your user `~/.npmrc` or running:

```bash
npm login --registry=https://npm.pkg.github.com --scope=@rivet-kit
# Username: your-github-username
# Password: <your Personal Access Token with read:packages>
```

Alternatively, in your target project directory create a `.npmrc`:

```ini
@rivet-kit:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

### 2. Install

```bash
npm install @rivet-kit/vue3
```

---

## Development & Automation

### Quality Checks

```bash
npm run lint          # Lint with oxlint
npm run format:check  # Check code formatting with oxfmt
npm run typecheck     # Validate TypeScript definitions
npm run test          # Run Vitest test suites
npm run build         # Build dist artifacts (ESM, CJS, CSS, types)
```

### Automated SemVer & Releases

Automated releases use **[Release Please](https://github.com/googleapis/release-please)** driven by [Conventional Commits](https://www.conventionalcommits.org/):

| Commit Message Prefix                               | SemVer Bump                    | Example                                       |
| --------------------------------------------------- | ------------------------------ | --------------------------------------------- |
| `fix(...)`                                          | **Patch** (`0.1.0` -> `0.1.1`) | `fix(vue3): resolve select dropdown indexing` |
| `feat(...)`                                         | **Minor** (`0.1.0` -> `0.2.0`) | `feat(vue3): add datepicker primitive`        |
| `feat(...): ...` + `BREAKING CHANGE:` or `feat!...` | **Major** (`0.1.0` -> `1.0.0`) | `feat(vue3)!: migrate theme provider API`     |

#### How the Release Flow Works:

1. When you push Conventional Commits to `main`, the **Release** GitHub Action runs Release Please.
2. Release Please automatically opens (or updates) an aggregated **Release Pull Request** with generated changelogs and bumped version numbers.
3. When you **merge** the Release PR:
   - A GitHub Release & Git tag (e.g. `vue3-v0.2.0`) are created automatically.
   - The workflow builds and publishes the new package version directly to **GitHub Packages**.

### Required GitHub Repository Settings

To allow the release workflow to manage Release PRs:

1. Go to repository **Settings** -> **Actions** -> **General**.
2. Scroll to **Workflow permissions**:
   - Select **Read and write permissions**.
   - Check **Allow GitHub Actions to create and approve pull requests**.
