# Vidhan Extension (Chrome Extension Lifecycle Reference)

This repository serves as a **production-quality reference project** to demonstrate the complete lifecycle of developing, testing, building, publishing, and automatically releasing a Chrome Extension.

It is designed to be a learning tool for onboarding new engineers to extension development. The extension itself is intentionally simple so you can focus on mastering the deployment machinery.

## Features Demonstrated

- **Manifest V3** architecture.
- **TypeScript** & **Vite** build pipeline.
- Local development workflow.
- Automated packaging (`.zip` generation).
- **GitHub Actions** CI/CD pipelines (Lint, Typecheck, Build).
- (Mocked) Web Store Publishing automation.

## Project Structure

- `src/`: The source code (TypeScript, HTML, CSS).
- `public/`: Static assets (Manifest, Icons) copied verbatim to the build output.
- `scripts/`: Node.js scripts for packaging the extension.
- `docs/`: In-depth guides on the lifecycle.
- `.github/workflows/`: CI/CD pipelines.

## Getting Started

See [Local Development Guide](docs/LOCAL_DEVELOPMENT.md) to install dependencies and run the extension locally.

## Documentation Index

1. [Local Development](docs/LOCAL_DEVELOPMENT.md)
2. [Architecture](docs/ARCHITECTURE.md)
3. [Releasing & Publishing](docs/RELEASING_AND_PUBLISHING.md)
4. [Troubleshooting & Edge Cases](docs/TROUBLESHOOTING.md)
