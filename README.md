# Paryatech Design Playground

A design workspace prototype for a travel SaaS product team. It brings the design system, layout explorations and engineering handoff notes into one place.

Designed by Rishika Choudhary and built with [Lovable](https://lovable.dev).

## Pages

| Page | Status |
| --- | --- |
| Overview | Built. Workspace metrics, connected modules, recent activity and recently updated projects. |
| Design System | Built. Colour tokens with copyable HEX values, type scale, spacing, radius and live component states. |
| Design Exploration | Built. Three Supplier Management layouts (table, cards, split view) with comments and approval. |
| Engineering Handoff | Built. Layout specs, token mappings, an edge-state simulator (loading, empty, error) and a handoff checklist. |

Names, suppliers and figures shown in the app are sample data.

## Tech

TanStack Start, React 19, TypeScript, Tailwind CSS 4 and shadcn/ui components. State is saved in the browser with local storage.

## Run it locally

You need [Bun](https://bun.sh). The project ships a Bun lockfile, and `npm install` fails on it.

```sh
git clone https://github.com/Rishikarc11/paryatech-playground-2026.git
cd paryatech-playground-2026
bun install
bun run dev
```

Other commands: `bun run build`, `bun run test`, `bun run lint`.

## Editing in Lovable

This repository is connected to the [Lovable editor](https://lovable.dev/projects/5cb87b93-ae45-4ac5-841e-82ace19670da). Changes made in Lovable are committed here, and commits pushed to `main` sync back to Lovable.
