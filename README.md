# CMS Design System

A comprehensive design system for building consistent, modern CMS and administration interfaces.

Developed as the UI foundation for a modular CMS platform, this project brings together reusable components, design foundations, composable interface patterns and complete application layouts.

The system is organised around a clear component hierarchy, from foundational elements such as colour, typography and icons through to reusable UI primitives, complex interaction patterns and full application screens.

Storybook provides an interactive reference for exploring components, understanding their intended usage and seeing how individual building blocks come together to form complete interfaces.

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
