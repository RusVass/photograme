## Snapgram — Modern Social Photo Sharing (React + TypeScript + Vite)

Snapgram is a modern, mobile-first social photo-sharing web application. It delivers an Instagram-like experience with authentication, a photo feed, likes and comments, stories, direct messages, profiles, and more. The app uses Firebase (Auth, Firestore, Storage) for secure, scalable backend services and Vercel for hosting.

### Goals
- Deliver a fast, intuitive Instagram-like experience.
- Keep the codebase clean, typed, and maintainable.
- Favor reusable UI primitives and composable components.
- Ship with sensible defaults for accessibility, performance, and DX.

## Key Features
- **Authentication**: Email/password signup & login via Firebase Auth, protected routes, session persistence.
- **Feed & Posts**: Create posts with images, view a feed, like, and comment.
- **Stories**: Ephemeral story-style components on the home page.
- **Direct Messages**: Basic 1:1 direct messaging view.
- **Profiles**: Public profile, edit profile, and “My Photos”.
- **Notifications**: Placeholder route for notifications.
- **Responsive Layout**: Sidebar + content layout optimized for mobile-first and scales up.

## Tech Stack
- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **UI**: Reusable headless-style components under `src/components/ui`
- **State/Context**: React Context for Auth (`userAuthContext`)
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Build/Tooling**: Vite, PostCSS, ESLint/TypeScript
- **Hosting**: Vercel (see `vercel.json`)

## Project Structure
- `app/` — Global styles (`globals.css`) for frameworks that consume `/app` pattern (kept minimal).
- `public/` — Static assets served directly (e.g., `vite.svg`).
- `src/`
  - `assets/` — Icons and images used in UI and mock data.
  - `components/`
    - `layout/` — App shell, sidebar layout, shared chrome.
    - `postCard/`, `stories/`, `userList/`, `fileUploader/` — Feature components.
    - `protectedRoutes/` — Guards for authenticated-only pages.
    - `ui/` — Reusable UI primitives (`button`, `card`, `input`, `label`, `textarea`, `icons`).
  - `context/`
    - `userAuthContext.tsx` — Auth provider wrapping Firebase Auth, exposing user/session.
  - `firebaseConfig.ts` — Firebase app initialization (Auth, Firestore, Storage).
  - `lib/utils.ts` — Utility helpers (e.g., classnames).
  - `pages/` — Route-aligned pages:
    - `home/`, `post/`, `profile/`, `myphotos/`, `direct/`, `notifications/`, `settings/`
    - Auth flows: `login/`, `signup/`
    - Error handling: `error/`
  - `repository/` — Data layer for Firestore access:
    - `post.service.ts`, `user.service.ts`
  - `routes.tsx` — App routes configuration (uses protected routes).
  - `main.tsx`, `App.tsx` — App bootstrap and root.
- Root config files: `tailwind.config.js`, `firebase.json`, `firestore.rules`, `firestore.indexes.json`, `vercel.json`, `vite.config.ts`, `tsconfig*.json`.

## Routing
- The app uses a routes file (`src/routes.tsx`) to register pages.
- Protected areas are wrapped by `components/protectedRoutes`.
- Layouts are composed via `components/layout`.

## Data & Services
- **Users**: Managed via Firebase Auth and stored in Firestore for profile metadata.
- **Posts**: Stored in Firestore; images uploaded to Firebase Storage via `fileUploader`.
- **Interactions**: Likes and comments persisted in Firestore collections/subcollections.
- **Messaging**: Basic direct messages modeled as conversations/messages in Firestore.
- Repositories under `src/repository` encapsulate Firestore logic for testability and reuse.

## Environment & Configuration
Create a local `.env` (not committed) in the project root with:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

- These `VITE_`-prefixed variables are required for Vite.
- Review `firebase.json`, `firestore.rules`, and `firestore.indexes.json` before deployment.

## Scripts
- `npm install` — Install dependencies
- `npm run dev` — Start Vite dev server
- `npm run build` — Production build
- `npm run lint` — Run ESLint
- `npm run typecheck` — Type check without emitting files
- `npm test` — Run tests with Jest
- `npm run test:watch` — Run tests in watch mode
- `npm run test:coverage` — Run tests with coverage report
- `npm run preview` — Preview production build locally

## Getting Started (Local Dev)
1. Clone the repository and `cd` into it.
2. Run `npm install`.
3. Create `.env` with your Firebase credentials (see above).
4. Start the dev server with `npm run dev`.
5. Open the printed local URL in your browser.

## Styling & UI
- Tailwind CSS is configured in `tailwind.config.js` and `postcss.config.js`.
- Reusable UI components live under `src/components/ui`.
- Keep the design system consistent by extending primitives rather than ad-hoc styling.

## Accessibility
- Use semantic HTML in pages and components.
- Ensure focus states and keyboard navigation work in all interactive elements.
- Provide alt text for images and aria-labels for icon-only buttons.

## Performance
- Vite-powered dev/build for fast HMR and production bundling.
- Prefer client-side pagination/lazy-loading for heavy lists (e.g., feed).
- Defer non-critical Firebase reads where feasible and cache query results in memory.

## CI/CD

Проект налаштований з GitHub Actions для автоматизації CI/CD процесів.

### Workflows

- **`ci.yml`** — Основний CI/CD pipeline з автоматичним деплоєм на Vercel
- **`pr-checks.yml`** — Перевірки якості коду для Pull Requests
- **`test.yml`** — Workflow для тестів (готовий до використання)
- **`ci-simple.yml`** — Спрощений варіант без деплою (для Vercel GitHub Integration)

### Налаштування

1. Додайте Firebase secrets в GitHub Settings → Secrets and variables → Actions
2. Для автоматичного деплою додайте `VERCEL_TOKEN` secret
3. Детальна документація в `.github/workflows/README.md`

## Deployment
- Recommended: Vercel. Configure environment variables in the Vercel dashboard.
- Ensure Firebase production project is correctly referenced in `.env` for builds.
- Validate Firestore security rules (`firestore.rules`) before a production deploy.
- CI/CD pipeline автоматично деплоїть на Vercel при push до `main` branch.

## Security & Rules
- Firestore rules should enforce:
  - Only owners can modify/delete their posts, profiles, and messages.
  - Reads may be public for public content; restrict private data accordingly.
  - Validate data schema and size constraints at write time.
- Use server-side timestamps and avoid trusting client timestamps where possible.

## Testing & QA

### Automated Tests
Проект використовує Jest та React Testing Library для unit та component тестів.

- **Запуск тестів**: `npm test`
- **Watch mode**: `npm run test:watch`
- **Coverage**: `npm run test:coverage`

Тести знаходяться в:
- `src/**/__tests__/**/*.test.{ts,tsx}`
- `src/**/*.{test,spec}.{ts,tsx}`

### Manual Testing
- Auth flows: signup, login, logout, protected pages.
- CRUD: create post, like, comment, delete own post.
- Messaging: send/receive messages.
- Profile: edit profile, view public profile, my photos.
- Responsive: mobile, tablet, desktop breakpoints.

## Contribution Guidelines
- Use TypeScript with explicit types for public APIs and component props.
- Prefer composition over inheritance; keep components small and focused.
- Keep repository modules pure and side-effect-free (except Firestore calls).
- Run the linter and build before committing; avoid introducing any TS errors.
- Write meaningful commit messages and PR descriptions.

## Roadmap Ideas
- Story editor with timers and multi-upload.
- Real-time presence and typing indicators in Direct.
- Push notifications and richer notifications center.
- Media optimization pipeline (thumbnails, responsive images).
- Theming (dark mode) and improved accessibility testing.




