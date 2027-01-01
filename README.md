# z-megarepo

A personal development platform and monorepo for experimenting with
cloud-native technologies, infrastructure-as-code, and modern development
practices.

## Repository structure

```text
z-megarepo/
├── architecture-tests/     # Architectural fitness tests (Jest + ts-jest)
├── book-reports/           # Marp markdown slideshows
├── docs/                   # Conventions and reference documentation
├── duration/               # Structured fixed-duration library (TypeScript)
├── functional/             # Dependency-free curried functional helpers (TypeScript)
├── infra/                  # GCP infrastructure (Terraform)
├── personal-mobile-app/    # Expo/React Native mobile app
├── personal-webapp/        # Next.js + React 19 + TypeScript
├── personal-website/       # Gatsby blog (zach.lysobey.com)
├── project-templates/      # Scaffolding templates for new projects
├── simple-predicates/      # Dependency-free type-narrowing predicates (TypeScript)
└── time-units/             # Dependency-free time-unit conversions (TypeScript)
```

Several subdirectories are Node-based subprojects, each self-contained with
its own `package.json`, `.nvmrc`, and CI workflow.

## Documentation

- [Vision](./docs/vision.md) — platform goals and technical direction
- [Engineering Principles](./docs/engineering-principles.md) — technical
  philosophy and standards
- [Development Process](./docs/development-process.md) — workflow and commit
  conventions
- [Contributing](./CONTRIBUTING.md) — code style, git workflow, and
  development conventions

## License

All contents of this repository are licensed under the
[GNU General Public License v3.0 or later](./LICENSE), with the exception
of [`time-units/`](./time-units/), [`duration/`](./duration/),
[`simple-predicates/`](./simple-predicates/),
[`functional/`](./functional/), and
[`personal-website/`](./personal-website/), which are licensed under the MIT
License ([time-units/LICENSE](./time-units/LICENSE),
[duration/LICENSE](./duration/LICENSE),
[simple-predicates/LICENSE](./simple-predicates/LICENSE),
[functional/LICENSE](./functional/LICENSE),
[personal-website/LICENSE](./personal-website/LICENSE)).
