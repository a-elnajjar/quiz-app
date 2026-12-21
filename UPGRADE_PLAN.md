# React Modernization and Cleanup Plan

## Goal

Modernize the quiz application while preserving its current behavior: players match an author to a book, the quiz ends after 10 answers, authors can be added through the form, and game progress can be reset.

## Recommended target stack

- React 18 or 19
- Vite for development and production builds
- React Router 6
- Redux Toolkit with React-Redux
- React Testing Library with Vitest
- Native JavaScript shuffle/sample helpers or a maintained utility
- AJV validation with the existing author rules

React 19 may require checking third-party compatibility. React 18 is the lower-risk first upgrade target.

## Migration phases

### 1. Establish a safety baseline

- Add tests for quiz rendering and answer selection.
- Test correct, incorrect, continue, reset, and game-over behavior.
- Test author-name, image URL, and book validation.
- Test adding an author and redirecting to the quiz.
- Record the current build and test commands and confirm the existing app passes before changing dependencies.

### 2. Modernize the test setup

- Replace Enzyme and `enzyme-adapter-react-16` with React Testing Library.
- Replace the Create React App/Jest test setup with Vitest.
- Add the test environment and DOM setup required by the new runner.
- Update tests to exercise user-visible behavior instead of component internals.
- Keep tests passing continuously during later migration work.

### 3. Replace Create React App with Vite

- Create Vite entry and configuration files.
- Move `public` assets and environment conventions as needed.
- Replace CRA scripts with `dev`, `build`, `preview`, and `test` scripts.
- Update imports and public asset paths.
- Remove CRA-only dependencies and configuration.
- Preserve service-worker behavior intentionally or remove it if offline support is not required.

### 4. Upgrade React

- Upgrade `react` and `react-dom` to React 18.
- Replace `ReactDOM.render()` with `createRoot()`.
- Update the test environment for React 18.
- Review strict-mode behavior and asynchronous effects.
- Keep class components only where migration cost or behavior warrants a separate phase.

### 5. Upgrade routing

- Replace React Router 4 exports and route declarations with React Router 6.
- Replace the current `BrowserRouter` setup with `Routes` and `Route`.
- Update navigation from `history.push()` to `useNavigate()`.
- Place shared application structure in a layout or root route if needed.
- Define routes for `/` and `/add`.

### 6. Migrate Redux to Redux Toolkit

- Add a Redux Toolkit store with `configureStore()`.
- Move seed authors and game initialization into a slice.
- Replace string-based action dispatches with typed reducer actions.
- Replace `createStore()` and imperative `Object.assign()` state updates with immutable slice updates.
- Replace `connect()` components with hooks:
  - `useSelector` for quiz state
  - `useDispatch` for quiz actions
- Preserve the existing score and turn-data behavior.
- Decide whether custom authors are persisted across reloads; add persistence only if required.

### 7. Modernize React components

- Convert `AuthorForm` from a class component to a function component with hooks.
- Split components such as Hero, Turn, Score, and Game Over into focused files where appropriate.
- Replace inline event logic with clear named handlers.
- Add stable keys and accessible labels.
- Add keyboard interaction and appropriate button types.
- Use current PropTypes or migrate to TypeScript in a later optional phase.

### 8. Clean implementation details

- Remove unused React imports and old service-worker boilerplate.
- Replace Underscore shuffle and sample usage with reviewed application helpers.
- Centralize game constants and author types/data.
- Extract turn generation and answer evaluation into pure functions.
- Remove dead imports and redundant state copies.
- Keep author images in `public/images/authors/` or migrate to a structured asset directory.
- Update the README with current commands and architecture.

### 9. Improve validation and form behavior

- Define trim and required-field rules consistently.
- Make image URL validation clear and avoid accepting a scheme that cannot load.
- Prevent duplicate book titles and empty entries.
- Disable submission or show validation feedback while appropriate.
- Add a clear success or navigation state after author submission.

### 10. Final verification

- Run tests and fix regressions.
- Run the production build.
- Test all routes directly and under browser refresh.
- Verify quiz and author form behavior on desktop and mobile widths.
- Run a dependency audit and remove deprecated packages.
- Check for console warnings and browser accessibility issues.
- Document remaining work and the new development commands.
