# B2B Revamp UI - Frontend

A modern B2B client management dashboard built with Next.js, featuring user authentication, client management, and comprehensive permission-based access control.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15.4.6, React 19, TypeScript 5
- **Authentication & Authorization**: JWT-based auth with role-based permissions
- **Client Management**: Dashboard for managing B2B clients with detailed analytics
- **State Management**: Redux Toolkit for global state management
- **Responsive Design**: Tailwind CSS for mobile-first responsive design
- **Type Safety**: Full TypeScript integration with strict mode
- **Code Quality**: ESLint, automated formatting, and CI/CD pipelines

## 🛠️ Tech Stack

### Core
- **Framework**: Next.js 15.4.6 with App Router
- **Runtime**: React 19.1.0
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4

### State & Data
- **State Management**: Redux Toolkit 2.8.2
- **HTTP Client**: Axios 1.11.0
- **Type-safe Hooks**: Custom Redux hooks with TypeScript

### Development
- **Linting**: ESLint with Next.js config
- **Code Formatting**: Automated with ESLint fix
- **Package Manager**: npm
- **Dev Server**: Turbopack for fast development

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── Provider.tsx       # Redux provider
│   ├── clients/           # Client management pages
│   └── home/              # Dashboard home
├── components/            # Reusable UI components
│   ├── Clients/           # Client-specific components
│   ├── Home/              # Dashboard components
│   ├── LoginMenu/         # Authentication UI
│   ├── Permission/        # Auth components
│   ├── SideBar/           # Navigation
│   ├── SortFilterBar/     # Data filtering
│   └── TopBar/            # Header navigation
├── store/                 # Redux store configuration
│   ├── store.ts           # Store setup
│   ├── hooks.ts           # Typed Redux hooks
│   └── authSlice.ts       # Authentication slice
├── hooks/                 # Custom React hooks
│   └── usePermissions.ts  # Permission management hooks
├── utils/                 # Utility functions
│   └── permissionUtils.ts # RBAC utilities
└── api/                   # API configuration
    └── http.ts            # Axios setup
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd B2B-Revamp-UI/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file with your configuration:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Create production build
npm run start        # Start production server
npm run lint         # Run ESLint checks
npm run lint:fix     # Fix ESLint issues automatically
```

## 🪝 Git Hooks Setup

This project includes Git hooks to maintain code quality and prevent issues before they reach the repository.

### Quick Installation

```bash
# From the project root directory
./install-hooks.sh
```

### Manual Installation

```bash
# Configure Git to use the .githooks directory
git config core.hooksPath .githooks

# Make hooks executable
chmod +x .githooks/*
```

### Available Hooks

- **pre-commit**: Runs ESLint, TypeScript checks, and code quality validations
- **pre-push**: Validates production build and security audit (especially for main branch)
- **commit-msg**: Enforces conventional commit message format
- **post-merge**: Runs dependency updates after merging

### Code Quality Checks

The hooks perform several quality checks:

1. **ESLint**: Enforces code style and catches common errors
2. **TypeScript**: Validates type safety and compilation
3. **TODO/FIXME Detection**: Warns about new TODO/FIXME comments in source code
   - Only checks TypeScript/JavaScript files in `src/` directory
   - Excludes CI/CD and hook configuration files
   - Provides warnings but doesn't block commits
4. **Console Statement Detection**: Warns about console.log statements
5. **Security Audit**: Checks for vulnerabilities (on push to main)

### Commit Message Format

Use conventional commits for better changelog generation:

```
<type>(<scope>): <description>

Examples:
feat(auth): add role-based permission system
fix(client): resolve client data loading issue
docs(readme): update installation instructions
style(components): improve button styling consistency
refactor(store): simplify Redux store structure
```

### Bypassing Hooks

If you need to bypass hooks temporarily:

```bash
git commit --no-verify    # Skip pre-commit hooks
git push --no-verify      # Skip pre-push hooks
```

### Uninstalling Hooks

```bash
git config --unset core.hooksPath
```

## 🔐 Authentication & Permissions

### Role-Based Access Control (RBAC)

The application implements a comprehensive permission system:

#### Available Roles
- **Super Admin**: Full system access
- **Admin**: User and client management
- **Manager**: Client management and reporting
- **Agent**: Client updates and basic reporting
- **Viewer**: Read-only access

#### Permission Categories
- **User Management**: `user:create`, `user:read`, `user:update`, `user:delete`
- **Client Management**: `client:create`, `client:read`, `client:update`, `client:delete`
- **Reports**: `reports:view`, `reports:export`
- **Analytics**: `analytics:view`
- **System**: `system:admin`, `settings:manage`

### Using Permission Hooks

```tsx
import { usePermissionChecker, useAuth } from '@/hooks/usePermissions';

function MyComponent() {
  const { hasPermission, hasRole } = usePermissionChecker();
  const { isAuthenticated, user } = useAuth();

  const canEditClients = hasPermission('client:update');
  const isAdmin = hasRole('admin');

  return (
    <div>
      {canEditClients && <EditButton />}
      {isAdmin && <AdminPanel />}
    </div>
  );
}
```

## 🎨 UI Components

### Key Components
- **ClientsList**: Main client management interface
- **TopBar**: Navigation and user menu
- **SideBar**: Application navigation
- **LoginMenu**: Authentication interface
- **Permission Components**: Access control wrappers

### Styling Guidelines
- Uses Tailwind CSS utility classes
- Responsive design patterns
- Consistent color scheme and typography
- Custom components for business logic

## 📊 State Management

### Redux Store Structure
```typescript
{
  auth: {
    user: User | null,
    token: string | null,
    error: string | null
  }
}
```

### Custom Hooks
- `useAppDispatch`: Typed dispatch hook
- `useAppSelector`: Typed selector hook
- `useAuth`: Authentication state and helpers
- `usePermissionChecker`: Permission checking utilities

## 🔧 Development Guidelines

### Code Quality
- **TypeScript**: Strict mode enabled for type safety
- **ESLint**: Enforced code style and best practices
- **Component Structure**: Functional components with hooks
- **File Organization**: Feature-based folder structure

### Best Practices
- Use typed Redux hooks (`useAppDispatch`, `useAppSelector`)
- Implement permission checks for sensitive operations
- Follow Next.js App Router conventions
- Write responsive, mobile-first CSS

## 🚀 Deployment

### Production Build
```bash
npm run build
npm run start
```

### Environment Variables
Set up production environment variables:
- `NEXT_PUBLIC_API_BASE_URL`
- Any additional API keys or configuration

### CI/CD
The project includes GitHub Actions workflows for:
- Automated testing and linting
- Security audits
- Production deployment
- Performance monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Workflow
- Run `npm run lint` before committing
- Ensure TypeScript compilation passes
- Test permission-based features thoroughly
- Update documentation for new features

## 📄 License

This project is proprietary software. All rights reserved.

---

Built with ❤️ using Next.js, TypeScript, and modern web technologies.
