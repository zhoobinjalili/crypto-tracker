# 🪙 CryptoTracker - Modern Angular 20 Cryptocurrency Dashboard

[![Angular](https://img.shields.io/badge/Angular-20.3-DD0031?style=flat&logo=angular)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat&logo=bootstrap)](https://getbootstrap.com/)
[![Cypress](https://img.shields.io/badge/Cypress-14.5-17202C?style=flat&logo=cypress)](https://www.cypress.io/)

A modern, responsive cryptocurrency tracking dashboard built with Angular 20, showcasing the latest features including signals, observables, and advanced state management patterns. This project demonstrates enterprise-level Angular development practices with comprehensive testing, internationalization, and multiple environment configurations.

## 🚀 Key Features

- **📊 Real-time Cryptocurrency Data** - Live price tracking via CoinGecko API
- **🎯 Signal-based Architecture** - Modern Angular 20 with WritableSignal, LinkedSignal, and ComputedSignal
- **🌐 Multi-environment Support** - Production, Development, and Stubby mock configurations
- **🧪 Complete Testing Suite** - 100% code coverage with Jasmine/Karma + Cypress E2E
- **🌍 Internationalization** - English and Spanish language support
- **📱 Responsive Design** - Mobile-first approach with Bootstrap 5
- **🎨 Code Quality** - Prettier formatting and ESLint for consistent code style

## 🛠 Tech Stack

### Core Framework

- **Angular 20.3** - Latest Angular with standalone components
- **TypeScript 5.9** - Strict typing for enhanced developer experience
- **RxJS 7.8** - Reactive programming with observables

### State Management

- **WritableSignal** - Mutable state management
- **LinkedSignal** - Derived state relationships
- **ComputedSignal** - Reactive computed values
- **Observables** - Asynchronous data streams

### UI & Styling

- **Bootstrap 5.3** - Modern responsive CSS framework
- **Angular i18n** - Internationalization with @ngx-translate/core
- **Bootstrap Icons** - Comprehensive icon library

### Testing & Quality

- **Jasmine & Karma** - Unit testing with 100% code coverage
- **Cypress 14.5** - End-to-end testing framework
- **Stubby 5.1** - Mock API server for development
- **ESLint** - Code linting and style enforcement
- **Prettier** - Code formatting

## 📋 Prerequisites

- **Node.js** 20.19+ or 22.12+ or 24+
- **npm** 8.0+
- **Angular CLI** 20.3+

## 🚀 Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/zhoobinjalili/crypto-tracker.git
cd crypto-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Choose your development environment

#### Development with Real API

```bash
npm run start
```

#### Development with Mock Data

```bash
npm run stubby
```

#### Production Build

```bash
npm run build
```

Navigate to `http://localhost:4200/` to view the application.

## 🌍 Environment Configurations

### Production Environment

- **API**: Real CoinGecko API
- **Optimization**: Full optimization enabled
- **Usage**: `npm run build`

### Development Environment

- **API**: Real CoinGecko API
- **Features**: Source maps, hot reload
- **Usage**: `npm run start`

### Stubby Environment

- **API**: Mock server on localhost:1500
- **Benefits**: No rate limits, consistent test data
- **Usage**: `npm run stubby`

## 🧪 Testing

### Unit Tests (100% Coverage)

```bash
# Run unit tests
npm run test

# Run with coverage report
npm run test --code-coverage
```

### End-to-End Tests

```bash
# Run Cypress tests
npx cypress open

# Run headless E2E tests
npx cypress run
```

### Testing Strategy

- **Service Layer**: HTTP interceptors and mock data
- **Component Layer**: Template and logic testing
- **Integration**: Full user workflows with Cypress
- **API Mocking**: Stubby server for reliable testing

## 🌐 Internationalization

The application supports multiple languages:

- **English** (default) - `en`
- **Spanish** - `es`

Language files are located in `src/assets/i18n/`:

- `en.json` - English translations
- `es.json` - Spanish translations

## 📁 Project Structure

```
src/
├── app/
│   ├── core/                 # Core services and models
│   │   ├── models/          # TypeScript interfaces
│   │   └── services/        # API and utility services
│   ├── features/            # Feature modules
│   │   ├── components/      # Feature components
│   │   └── services/        # Feature-specific services
│   ├── shared/              # Shared components and utilities
│   │   ├── components/      # Reusable UI components
│   │   └── models/          # Shared interfaces
│   └── environments/        # Environment configurations
├── assets/
│   └── i18n/               # Translation files
├── cypress/                # E2E tests
│   ├── e2e/                # Test specifications
│   ├── fixtures/           # Test data
│   └── support/            # Cypress configuration
└── server/                 # Stubby mock server
    ├── stubby.config.json  # API endpoint configuration
    └── mocked-response.json # Mock data responses
```

## 🔧 Available Scripts

| Command          | Description                    |
| ---------------- | ------------------------------ |
| `npm start`      | Development server (default)   |
| `npm run start`  | Development with real API      |
| `npm run stubby` | Start both mock server and app |
| `npm run build`  | Production build               |
| `npm test`       | Run unit tests                 |
| `npm run lint`   | Run ESLint                     |

## 🎯 Signal-Based Architecture

This project showcases modern Angular signal patterns:

### WritableSignal

```typescript
public readonly cryptoData = signal<CryptoCurrency[]>([]);
public readonly isLoading = signal<boolean>(false);
```

### ComputedSignal

```typescript
public readonly filteredCrypto = computed(() => {
  const data = this.cryptoData();
  const filter = this.searchFilter();
  return data.filter(crypto => crypto.name.includes(filter));
});
```

### LinkedSignal

```typescript
public readonly currentLanguage = linkedSignal(() =>
  this.translateService.currentLang
);
```

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🏆 Portfolio Highlights

This project demonstrates:

- **Modern Angular Development** - Latest Angular 20 features and best practices
- **Advanced State Management** - Signal-based architecture with reactive patterns
- **Enterprise Testing** - Comprehensive testing strategy with 100% coverage
- **Production Ready** - Multiple environments, CI/CD ready, performance optimized
- **User Experience** - Responsive design, internationalization, accessibility
- **Code Quality** - TypeScript strict mode, ESLint rules, Prettier formatting

## 📞 Contact

**Your Name** - [zhoobinjalili@gmail.com](mailto:zhoobinjalili@gmail.com)

**Project Link** - [https://github.com/zhoobinjalili/crypto-tracker](https://github.com/zhoobinjalili/crypto-tracker)

---

⭐ **Star this repository if you found it helpful!**
