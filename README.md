<h1 align="center">Centria AI Candidate Portal</h1>

## 📦 Installation

```sh
pnpm install
```

## 🚀 Development

```sh
pnpm dev
# or
pnpm start
```

Opens at http://localhost:3002

## 🏗️ Build

```sh
pnpm build
```

## 🧪 Testing

```sh
pnpm test
pnpm test:coverage
```

<br />

> [!TIP]
> Remember to update the project name inside the `package.json` file.

<br />

## ⚗️ Technologies list

-   [TypeScript](https://www.typescriptlang.org/)
-   [Sass](https://sass-lang.com/)
-   [Redux Toolkit](https://redux-toolkit.js.org/)
-   [Router](https://reactrouter.com/)
-   [Axios](https://axios-http.com/)
-   [Moment](https://momentjs.com/)
-   [ESlint](https://eslint.org/) & [Prettier](https://prettier.io/)

---

<br />

> [!TIP]
> After cloning the repo you can delete all the previous text for a cleaner README.

<br />

This is a blank README file that you can customize at your needs.\
Describe your project, how it works and how to contribute to it.

<br />

# 🚀 Available Scripts

In the project directory, you can run:

<br />

## ⚡️ start

```sh
pnpm start
```

Runs the app in the development mode.\
Open [http://localhost:3002](http://localhost:3002) to view it in the browser.

<br />

## 🧪 test

```sh
pnpm test
```

Launches the test runner in the interactive watch mode.

<br />

## 🦾 build

```sh
pnpm build
```

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.

<br />

## 🧶 lint

```sh
pnpm lint
```

Creates a `.eslintcache` file in which ESLint cache is stored. Running this command can dramatically improve ESLint's running time by ensuring that only changed files are linted.

<br />

## 🎯 format

```sh
pnpm format
```

Checks if your files are formatted. This command will output a human-friendly message and a list of unformatted files, if any.

<br />


# 🧬 Clean Architecture Project Structure

This project uses a highly segregated clean architecture for React, TypeScript, and Material UI. All layers are separated for maintainability and scalability.

```sh
src/
    presentation/                # UI Layer
        components/                # Reusable Material UI components
        pages/                     # Route-level components (e.g., Login)
        styles/                    # CSS/SCSS, theme, variables
        hooks/                     # Custom React hooks for UI logic
        assets/                    # Images, fonts, icons
    application/                 # Application Layer
        store/                     # State management (Redux, Zustand, etc.)
        services/                  # Application services (orchestrate domain/infrastructure)
        routes/                    # Route definitions
    domain/                      # Domain Layer
        models/                    # Domain entities, TypeScript types/interfaces
        usecases/                  # Business use cases (pure functions/classes)
        validators/                # Domain validation logic
    infrastructure/              # Infrastructure Layer
        api/                       # API clients, Axios/fetch wrappers
        repositories/              # Data repositories (CRUD logic, connect domain to API)
        config/                    # Environment/configuration files
    shared/                      # Shared code/utilities
        utils/                     # Utility functions
        types/                     # Shared types/interfaces
    App.tsx                      # Root component
    main.tsx                     # App entry point
```

## Path Aliases

Import from any layer using short aliases (see `tsconfig.json` and `vite.config.ts`):

```ts
import Button from '@presentation/components/Button';
import { applyForJob } from '@domain/usecases/applyForJob';
import { fetchCandidate } from '@infrastructure/api/candidateApi';
import { formatDate } from '@shared/utils/date';
```

---

# 🤖 Magic Prompt for Copilot

Use this prompt to instruct Copilot to generate code in a clean architecture way:

> Generate a React TypeScript project structure using Material UI, strictly following clean architecture with segregated layers: presentation (UI), application (state/services/routes), domain (models/usecases/validators), infrastructure (api/repositories/config), and shared (utils/types). Include example files for each folder and explain the purpose of each layer and folder.

# 📖 Learn More

You can learn more in the [Vite documentation](https://vitejs.dev/guide/).

To learn React, check out the [React documentation](https://reactjs.org/).

---

#

<p align="center">Bootstrapped with Vite.</p>
