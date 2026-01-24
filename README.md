# Liga NGRX - Angular Football App

A modern Angular 20 application using NgRx for state management, Jest for testing, and TypeScript best practices.

---

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Documentation](#-documentation)
- [Project Overview](#-project-overview)
- [Technologies](#-technologies)

---

## 🚀 Quick Start

### Run Frontend and API Locally

**Requirements:**
- Node.js `v16.10.0` (use `nvm use v16.10.0`)

**Installation:**
```bash
npm i --force
```

**Run Application:**
```bash
npm run api      # Start API server
npm start        # Start Frontend (default: http://localhost:4200)
```

### Run Tests

**Requirements:**
- Node.js `v14.15.0` for testing (use `nvm use v14.15.0`)

**Test Commands:**
```bash
npm test              # Run all tests with Jest
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Run tests with coverage report
```

**Build:**
```bash
npm run build        # Production build
```

---

## 📚 Documentation

Comprehensive documentation for all migrations, configurations, and improvements:

### 🔄 Migration Guides

| Document | Description |
|----------|-------------|
| [**Angular 9 → 20 Migration**](./mdFiles/MIGRATION_TO_NG20.md) | Complete upgrade guide from Angular 9 to Angular 20 |
| [**Karma to Jest Migration**](./mdFiles/KARMA_TO_JEST_MIGRATION.md) | Testing framework migration guide |
| [**Standalone Components Migration**](./mdFiles/STANDALONE_MIGRATION.md) | NgModule to standalone architecture migration |
| [**Control Flow Migration**](./mdFiles/CONTROL_FLOW_MIGRATION.md) | Modern @if, @for, @switch syntax migration |
| [**Migration Summary**](./mdFiles/MIGRATION_SUMMARY.md) | Overall project migration status and achievements |

### 🎨 Code Quality & Standards

| Document | Description |
|----------|-------------|
| [**Optimization Recommendations**](./mdFiles/OPTIMIZATION_RECOMMENDATIONS.md) | Future improvements and best practices roadmap |
| [**Functional DI Migration**](./mdFiles/FUNCTIONAL_DI_MIGRATION.md) | Modern inject() function and lifecycle cleanup |
| [**camelCase Migration**](./mdFiles/CAMELCASE_MIGRATION.md) | TypeScript naming conventions implementation |
| [**Folder Naming Cleanup**](./mdFiles/FOLDER_NAMING_CLEANUP.md) | Standard Angular folder structure |
| [**Spelling Fixes**](./mdFiles/SPELLING_FIXES.md) | Code spelling and grammar corrections |

### ⚙️ Configuration

| Document | Description |
|----------|-------------|
| [**Sass Module Migration**](./mdFiles/SASS_MODULE_MIGRATION.md) | Modern @use/@forward syntax (no deprecation warnings) |
| [**cSpell Configuration**](./mdFiles/CSPELL_CONFIGURATION.md) | Spell-check setup for VS Code and project |

---

## 📖 Project Overview

### What This App Does
Fantasy Football (Soccer) application for managing teams and players in a Spanish La Liga context, built with Angular and NgRx for state management.

### Recent Improvements
- ✅ **Angular 20**: Upgraded from Angular 9 to latest version
- ✅ **Standalone Components**: Migrated to modern standalone architecture
- ✅ **Built-in Control Flow**: Migrated to @if, @for, @switch syntax
- ✅ **Functional DI**: Using inject() function, removed lifecycle hooks
- ✅ **Modern Sass**: Using @use/@forward (zero deprecation warnings)
- ✅ **Jest Testing**: Migrated from Karma to Jest (45% faster)
- ✅ **TypeScript Standards**: Implemented camelCase naming conventions
- ✅ **Code Quality**: Fixed spelling, grammar, and folder structure
- ✅ **Type Safety**: Full TypeScript support with strict mode

---

## 🛠 Technologies

### Core Framework
- **Angular 20** - Latest Angular framework
- **TypeScript 5.7** - Type-safe JavaScript
- **RxJS 7.8** - Reactive programming

### State Management
- **NgRx Store** - Redux-inspired state management
- **NgRx Effects** - Side effect management
- **NgRx Facade** - Simplified state access pattern

### Testing
- **Jest 29** - Fast, parallel test runner
- **Jest Preset Angular** - Angular-specific Jest configuration
- **@angular/core/testing** - Angular testing utilities

### UI & Styling
- **Angular Material** - Material Design components
- **SCSS** - Enhanced CSS with Sass

### Development Tools
- **ESLint** - Code linting with TypeScript support
- **cSpell** - Spell checking
- **VS Code** - Recommended IDE

---

## 📁 Project Structure

```
src/app/
├── liga-clubs/              # Main feature module
│   ├── interfaces/          # TypeScript interfaces (API & internal)
│   ├── services/            # HTTP services
│   ├── store/               # NgRx state management
│   │   ├── actions         # Action definitions
│   │   ├── effects         # Side effects
│   │   ├── facade          # Facade pattern
│   │   ├── reducer         # State reducers
│   │   └── selectors       # State selectors
│   ├── utils/               # Helper functions & transformers
│   └── teams/               # Teams feature component
├── pipes/                   # Custom pipes
├── shared/                  # Shared components
└── static/                  # Static components (header, footer)
```

---

## 🧪 Testing

### Coverage Goals
```
Statements   : 77.84%
Branches     : 33.33%
Functions    : 58.62%
Lines        : 77.35%
```

### Test Suites
- ✅ 10 test suites
- ✅ 27 passing tests
- ⚡ ~8 seconds execution time

---

## 🤝 Contributing

When contributing to this project:

1. Follow **TypeScript camelCase** conventions
2. Use **standard folder naming** (no underscores)
3. Write **Jest tests** for new features
4. Update **documentation** in `mdFiles/`
5. Run **ESLint** before committing
6. Ensure **build passes** (`npm run build`)

---

## 📝 License

This project is part of a coding challenge/assessment.

---

## 🆘 Support

For detailed information on specific topics, refer to the [Documentation](#-documentation) section above.

---

**Last Updated:** October 26, 2025
