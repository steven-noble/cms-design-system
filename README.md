# CMS Design System

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # static build in storybook-static/
npm run source           # original kit on http://localhost:8123 for comparison
```

## Structure

```
source/admin-kit.html      original single-file kit (source of truth for CSS)
scripts/extract-css.mjs    splits its <style> block into src/styles/sections/*
src/styles/                tokens + section CSS, imported globally in .storybook/preview.js
src/lib/                   icon set and HTML helpers
src/foundations/           Colours, Typography, Icons
src/components/            primitives: Button, Input, Field, Badge, Menu, Dialog, Tabs…
src/patterns/              composites: Data Table, Timeline, Board, Tree, Content Block…
src/screens/               area-specific pieces: Inbox, Payments, Analytics, Form Builder, Site Builder…
src/docs/                  design-system guidance (colours, type, spacing, motion, a11y, voice)
src/layout/                Sidebar, Topbar, App Shell page compositions
```
