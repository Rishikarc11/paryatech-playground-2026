# Paryatech Design Playground

A design workspace prototype for a travel SaaS product team. It brings the design system, layout explorations, and engineering handoff documentation into one place.

**Designed by Rishika Choudhary** and built with [Lovable](https://lovable.dev/).

## Pages

| Page | Features |
|---|---|
| Overview | Workspace metrics, connected modules, recent activity, and recently updated projects. |
| Design System | Colour tokens with copyable HEX values, typography scale, spacing, border radius, and interactive component states. |
| Design Exploration | Three Supplier Management layouts: table, cards, and split view, with comments and approval. |
| Engineering Handoff | Layout specifications, token mappings, an edge-state simulator (loading, empty, error), and a handoff checklist. |

All names, suppliers, and figures shown in the application are sample data.

## Tech Stack

- TanStack Start
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui components

Application state is persisted in the browser using local storage.

## Run Locally

**Prerequisite:** [Bun](https://bun.sh/)

```bash
git clone https://github.com/Rishikarc11/paryatech-playground-2026.git

cd paryatech-playground-2026

bun install

bun run dev
```

### Other Commands

```bash
bun run build
bun run test
bun run lint
```

## Editing in Lovable

This repository is connected to the [Lovable editor](https://lovable.dev/projects/5cb87b93-ae45-4ac5-841e-82ace19670da).

Changes made in Lovable are committed to this GitHub repository, and commits pushed to the `main` branch sync back to Lovable.
