# Jayaram Buddepu · Engineering Portfolio

**[Open the live portfolio](https://jayaram-buddepu-portfolio.futurebarracuda16.chatgpt.site)**

A cinematic developer portfolio featuring seven projects in applied AI, browser security and data engineering. It includes original server-stack artwork, filterable case studies, a guided IntelliGateway walkthrough, and a printable résumé.

## Run locally

Requires **Node.js 22.13+**. No npm dependencies or API keys are required.

    npm run preview

Open **http://127.0.0.1:4173**. The local preview includes the public portfolio and résumé; it does not simulate a signed-in user or save changes. The walkthrough uses fictional examples and does not send data to a model.

    npm test       # route, storage, and authorization tests
    npm run build  # writes the Worker entry point to dist/server/index.js

## Project structure

- **src/**: page templates, styles, original artwork, client interactions, portfolio defaults, and Worker.
- **drizzle/**: schema for the hosted editor's database.
- **portfolio.test.js**: tests for saved edits, visibility, and owner-only access.

This repository contains source files, not the live database or deployment settings. The hosted Owner Studio uses Sites authentication and D1 storage. GitHub is the source-code copy, not a replacement for the hosted editor or a GitHub Pages deployment.

Visual direction inspired by [Engineering Scalable Web Architecture](https://dribbble.com/shots/27534133-Engineering-Scalable-Web-Architecture-Developer-Portfolio) by Muhammad Jahirul Islam. Portfolio graphics and content are original to this implementation.
