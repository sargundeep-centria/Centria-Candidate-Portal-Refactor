# Architecture Guidelines

## Project Structure

**React 19 + TypeScript 5.7 + Material UI + Vite 6**

```
src/
├── components/          # Reusable UI components
│   ├── layouts/         # Layout components (AuthLayout)
│   └── index.ts         # Barrel exports
├── pages/               # Route-level components
├── hooks/               # Custom hooks (useForm)
├── utils/               # Utilities (validators)
├── api/                 # API clients
├── store/               # Redux state
├── types/               # Shared TypeScript types
├── assets/              # Images, fonts (use barrel exports)
└── shared/mui/          # MUI component/icon exports
```

## Path Aliases

```typescript
@components/* → src/components/*
@pages/*      → src/pages/*
@hooks/*      → src/hooks/*
@utils/*      → src/utils/*
@assets/*     → src/assets/*
@shared/*     → src/shared/*
@api/*        → src/api/*
@store/*      → src/store/*
@types/*      → src/types/*
```

## Layers & Separation

- **UI Layer**: `components/`, `pages/` - React components only
- **Logic Layer**: `hooks/`, `utils/` - Business logic, validation
- **Data Layer**: `api/`, `store/` - API calls, state management
- **Types Layer**: `types/` - Shared interfaces

**Rule**: Keep layers separate. No mixing.

## Integration Points

- External APIs → `api/` using Axios
- Global state → Redux in `store/`
- Local state → `useState` or `useForm` hook
- Routes → `pages/` + route definitions in `store/` or dedicated file
