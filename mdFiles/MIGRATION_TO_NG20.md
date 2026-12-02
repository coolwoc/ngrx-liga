# Angular 20 Migration Summary

## Overview
Successfully migrated from **Angular 9.1.13** to **Angular 20.3.7** (11 major versions jump).

## Migration Date
October 26, 2025

---

## What Was Changed

### 1. Package Dependencies

#### Angular Core Packages (9.x → 20.x)
- `@angular/animations`: 9.1.13 → 20.0.0
- `@angular/common`: 9.1.13 → 20.0.0
- `@angular/compiler`: 9.1.13 → 20.0.0
- `@angular/core`: 9.1.13 → 20.0.0
- `@angular/forms`: 9.1.13 → 20.0.0
- `@angular/platform-browser`: 9.1.13 → 20.0.0
- `@angular/platform-browser-dynamic`: 9.1.13 → 20.0.0
- `@angular/router`: 9.1.13 → 20.0.0

#### Angular Material & CDK
- `@angular/cdk`: Added 20.0.0 (new dependency)
- `@angular/material`: 9.0.0 → 20.0.0

#### State Management (NgRx)
- `@ngrx/store`: 9.1.13 → 19.0.0
- `@ngrx/effects`: 9.2.1 → 19.0.0
- `@ngrx/store-devtools`: 9.1.13 → 19.0.0

#### Other Core Dependencies
- `rxjs`: 6.6.7 → 7.8.1
- `zone.js`: 0.10.3 → 0.15.0
- `tslib`: 2.0.0 → 2.8.1
- `typescript`: 3.7 → 5.8.3

#### Development Tools - REPLACED
**Removed (Deprecated):**
- `tslint` - Replaced with ESLint
- `codelyzer` - No longer needed
- `protractor` - Removed (use Cypress/Playwright instead)
- `@types/jasminewd2` - No longer needed
- `karma-coverage-istanbul-reporter` - Replaced with karma-coverage

**Added (Modern Tooling):**
- `@angular-eslint/builder`: 19.0.0
- `@angular-eslint/eslint-plugin`: 19.0.0
- `@angular-eslint/eslint-plugin-template`: 19.0.0
- `@angular-eslint/schematics`: 19.0.0
- `@angular-eslint/template-parser`: 19.0.0
- `@typescript-eslint/eslint-plugin`: 8.0.0
- `@typescript-eslint/parser`: 8.0.0
- `eslint`: 9.0.0

#### Testing Framework Updates
- `jasmine-core`: 3.5.0 → 5.5.0
- `@types/jasmine`: 2.8.3 → 5.1.0
- `karma`: 5.2.3 → 6.4.0
- `karma-jasmine`: 3.1.0 → 5.1.0
- `karma-jasmine-html-reporter`: 1.5.2 → 2.1.0
- `karma-coverage`: 2.2.0 (new, replaces karma-coverage-istanbul-reporter)

---

### 2. Configuration Files Updated

#### `tsconfig.json`
- Updated `target`: ES2015 → ES2022
- Updated `module`: commonjs → ES2022
- Changed `moduleResolution`: node → bundler
- Added strict mode flags:
  - `forceConsistentCasingInFileNames`
  - `noImplicitOverride`
  - `noPropertyAccessFromIndexSignature`
  - `noImplicitReturns`
  - `noFallthroughCasesInSwitch`
- Added `resolveJsonModule`, `esModuleInterop`, `allowSyntheticDefaultImports`

#### `angular.json`
- **Build system updated**: `@angular-devkit/build-angular:browser` → `@angular-devkit/build-angular:application`
- Changed `main` → `browser` for entry point
- Updated `polyfills`: from file reference to array format `["zone.js"]`
- Removed deprecated options:
  - `extractCss`
  - `aot` (always on by default)
  - `vendorChunk`
  - `buildOptimizer`
- Updated `browserTarget` → `buildTarget` (for serve configuration)
- Replaced `tslint` builder with `@angular-eslint/builder:lint`
- Removed e2e project configuration (Protractor removed)
- Set `standalone: false` as default for components

#### `src/tsconfig.app.json` & `src/tsconfig.spec.json`
- Removed `polyfills.ts` from files array
- Removed `baseUrl` from app config
- Removed `module: commonjs` from spec config

#### `karma.conf.js`
- Replaced `karma-coverage-istanbul-reporter` with `karma-coverage`
- Updated coverage reporter configuration format

#### New Files Created
- **`eslint.config.js`** - ESLint configuration (replaces tslint.json)

---

### 3. Build Script Changes

#### `package.json` scripts
```json
// Before
"build": "ng build --prod"

// After
"build": "ng build"
```
- Removed `--prod` flag (production mode is now the default configuration)
- Removed `"e2e"` script (Protractor removed)
- Added `"watch"` script for development builds

---

### 4. Code Changes

#### Component Updates
Added `standalone: false` explicitly to all components:
- `AppComponent`
- `HeaderComponent`
- `FooterComponent`
- `TeamsComponent`
- `ItemsListComponent`
- `NgDialogItemComponent`

**Why?** Angular 14+ defaults new components to standalone. We kept the NgModule approach.

#### TypeScript Strict Mode Fixes

**Property initialization:**
```typescript
// Before
teams$: Observable<Team[]>;

// After
teams$!: Observable<Team[]>;
```

**Type parameters:**
```typescript
// Before
openDialog(item) {

// After
openDialog(item: any) {
```

#### State Management Updates

**`liga-clubs.reducer.ts`:**
```typescript
// Before
selectedTeam: Team;
selectedPlayer: any;

// After
selectedTeam: Team | null;
selectedPlayer: any | null;
```

**`liga-clubs.facade.ts`:**
```typescript
// Before
selectedTeam$: Observable<Team>

// After
selectedTeam$: Observable<Team | null>
```

**Template null handling:**
```html
<!-- Before -->
[data]="teams$ | async"

<!-- After -->
[data]="(teams$ | async) ?? []"
```

#### Pipe Updates
Added `standalone: false` to `CurrencyPipe`

---

### 5. Known Issues & Warnings

#### Sass Deprecation Warnings
⚠️ **Non-breaking warnings** about `@import` usage in SCSS files:
```scss
// Current (deprecated)
@import './styles/main.scss';

// Future recommendation (not urgent)
@use './styles/main.scss';
```

**Action needed:** Consider migrating from `@import` to `@use` syntax in future updates.

---

## Installation & Build Commands

### Install Dependencies
```bash
npm install --legacy-peer-deps
```

**Note:** `--legacy-peer-deps` is required due to NgRx 19 being designed for Angular 19, but works fine with Angular 20.

### Development Server
```bash
npm start
# Runs on http://localhost:4201/
```

### Production Build
```bash
npm run build
# Output: dist/the-challenge/
```

### Run Tests
```bash
npm test
```

### Linting (with ESLint)
```bash
npm run lint
```

---

## Breaking Changes Summary

### 1. Polyfills Handling
- **Before:** `src/polyfills.ts` file imported in config
- **After:** Polyfills specified as array in `angular.json`
- No longer need `core-js` imports for modern browsers

### 2. Build Configuration
- New `application` builder (esbuild-based, much faster)
- `--prod` flag removed (use `--configuration production`)
- AOT compilation is always enabled

### 3. TypeScript Strictness
- Strict mode enabled by default
- Must handle null/undefined explicitly
- Property initialization must be declared with `!` or initialized

### 4. Module Resolution
- Changed to `bundler` mode (better for modern tooling)
- Improved tree-shaking and bundle optimization

### 5. Testing
- Karma coverage reporter changed
- New Jasmine version with updated APIs

---

## Performance Improvements

### Build Speed
- **esbuild** integration provides 10x faster builds
- **Watch mode** is more efficient with incremental compilation

### Bundle Size
Angular 20 features:
- Better tree-shaking
- Optimized runtime
- Smaller core bundles

### Developer Experience
- Faster rebuilds in development
- Better error messages
- Improved TypeScript support

---

## Recommendations for Future Updates

### 1. Consider Standalone Components
The codebase currently uses NgModules, but Angular 14+ recommends standalone components for:
- Simpler dependency management
- Better tree-shaking
- Easier lazy loading

### 2. Migrate Sass @import to @use
Update SCSS files to use the modern `@use` syntax to prepare for Dart Sass 3.0.

### 3. Add E2E Testing
Since Protractor was removed, consider adding:
- **Cypress** - Modern, fast E2E testing
- **Playwright** - Cross-browser testing with great DX

### 4. Update to ESM Modules
Consider migrating Jest configuration and other tooling to native ESM.

### 5. Explore New Angular Features
- **Signals** - New reactive primitive (Angular 16+)
- **Deferrable views** - Lazy loading for templates (Angular 17+)
- **Built-in control flow** - @if, @for, @switch syntax (Angular 17+)

---

## Migration Verification Checklist

- ✅ All dependencies updated to Angular 20 compatible versions
- ✅ Build completes successfully without errors
- ✅ Development server starts correctly
- ✅ TypeScript compilation passes
- ✅ ESLint configuration working
- ✅ NgRx state management functional
- ✅ Angular Material components compatible

---

## Support & Resources

- [Angular Update Guide](https://update.angular.io/)
- [Angular 20 Release Notes](https://blog.angular.io/)
- [NgRx Documentation](https://ngrx.io/)
- [Angular Material Documentation](https://material.angular.io/)
- [Angular ESLint](https://github.com/angular-eslint/angular-eslint)

---

## Troubleshooting

### Build Fails with Peer Dependency Errors
```bash
npm install --legacy-peer-deps
```

### Module Not Found Errors
Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### TypeScript Errors
Ensure TypeScript version is 5.8.x:
```bash
npm install typescript@~5.8.3 --save-dev --legacy-peer-deps
```

---

## Migration Success! 🎉

Your Angular application has been successfully migrated from version 9 to 20. The application builds and runs without errors. All core functionality has been preserved while benefiting from modern Angular features and improved performance.
