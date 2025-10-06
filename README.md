# GetMobi Website

A production-ready React + Vite website for GetMobi, a device-lock based smartphone financing platform for emerging markets.

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ (use `.nvmrc` for version management)
- npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run test` - Run tests with Vitest

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, etc.)
│   ├── navigation/     # Navigation components
│   └── cards/          # Card components
├── features/           # Feature-specific components
│   └── homepage/       # Homepage sections
├── pages/              # Page components
├── layouts/            # Layout components
├── routes/             # Routing configuration
├── hooks/              # Custom React hooks
├── context/            # React context providers
├── lib/                # Utility libraries
├── styles/             # CSS and styling
└── assets/             # Static assets
```

## 🎨 Design System

The project uses TailwindCSS with custom design tokens defined in `src/styles/tokens.css`:

- **Colors**: Consistent color palette with CSS variables
- **Typography**: Semantic text styles
- **Spacing**: Consistent spacing scale
- **Components**: Reusable component classes

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
VITE_APP_NAME=GetMobi
VITE_API_BASE_URL=http://localhost:5173/api
```

### Code Quality

- **ESLint**: Configured for React with hooks support
- **Prettier**: Code formatting with consistent style
- **Husky**: Pre-commit hooks for code quality
- **lint-staged**: Run linters on staged files only

### Testing

- **Vitest**: Fast unit testing framework
- **Testing Library**: React component testing utilities
- **jsdom**: Browser environment simulation

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📝 Coding Guidelines

### Component Structure

- Use functional components with hooks
- Keep components small and focused
- Use TypeScript-style prop validation with JSDoc
- Follow the feature folder structure

### Styling

- Use TailwindCSS utility classes
- Leverage design tokens from `tokens.css`
- Create reusable component classes in `tailwind.css`
- Avoid custom CSS when possible

### State Management

- Use React hooks for local state
- Use Context API for global state
- Keep state as close to where it's used as possible

## 🌿 Branch Strategy

- `main` - Production-ready code
- `develop` - Integration branch for features
- `feature/*` - Feature branches
- `hotfix/*` - Critical bug fixes

## 🔄 Adding Environment Variables

1. Add the variable to `.env.example`
2. Add the variable to `.env` (local development)
3. Update deployment configuration
4. Document the variable in this README

## 🧪 Testing

Run tests in watch mode:

```bash
npm run test
```

Run tests once:

```bash
npm run test -- --run
```

## 📦 Dependencies

### Runtime

- React 19+ with React DOM
- React Router DOM for routing
- Axios for HTTP requests
- clsx for conditional classes

### Development

- Vite with React SWC plugin
- TailwindCSS for styling
- ESLint + Prettier for code quality
- Vitest + Testing Library for testing
- Husky for git hooks

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is proprietary software owned by GetMobi.
