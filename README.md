# 🐋 Orca Client - React TypeScript User Management

## 📋 Description
A React application with modular architecture, built with TypeScript, Webpack, and Babel for advanced and efficient development. Provides user management features through a clean, service-based architecture with configurable API integration, error handling, and TypeScript interfaces for type safety.

## 🌟 Features

- User listing with TypeScript interface definitions
- Axios-based HTTP service layer
- Comprehensive error handling and logging
- Environment-based API configuration
- Loading and error states management
- Modular architecture for scalable development
- Multi-language support with i18n

## 🏗️ Architecture and Folder Structure

```
├── node_modules/           # Third-party libraries (created automatically)
├── public/                 # Static files accessible directly from browser
│   └── locales/           # Translation files for multi-language support
├── src/                   # Application source code
│   ├── assets/            # Images and icons
│   ├── components/        # Reusable UI components (without logic)
│   │   └── UserList.tsx   # User listing component
│   ├── modules/           # Core code organized by features
│   │   ├── pages/         # View pages with minimal logic
│   │   └── features/      # Feature logic and state (Redux, Hooks, etc.)
│   ├── services/          # API calls and business logic
│   │   ├── errorLogger.ts # Error handling utilities
│   │   └── httpService.ts # HTTP service layer
│   ├── config/            # Configuration files
│   │   └── apiConfig.ts   # API configuration
│   ├── App.tsx            # Main application component
│   └── index.tsx          # Application entry point
├── .babelrc               # Babel configuration
├── .gitignore             # Files excluded from Git
├── eslint.config.js       # ESLint configuration for consistency
├── index.html             # Main HTML file
├── package.json           # Dependency and script management
├── package-lock.json      # Version lock management
├── README.md              # Project documentation (this file)
├── tsconfig.json          # TypeScript settings
└── webpack.config.js      # Webpack configuration
```

## 📚 Detailed File Structure Explanation

### 📁 public/
Contains static files accessible directly from the browser:
- **locales/** - Translation files in JSON format for multi-language support

### 📁 src/assets/
Includes graphic assets such as:
- Images (PNG, JPG, SVG)
- Icons
- Additional media files

### 📁 src/components/
General display components **without business logic**:
- **UserList.tsx** - User listing component with TypeScript interfaces
- Buttons, forms, modals
- Reusable UI components
- Focus on presentation only

### 📁 src/modules/
**Core application code** divided by features:

#### 📁 pages/
- Page components with **minimal logic**
- Focus on layout composition and page structure
- Connect different components together

#### 📁 features/
- **State management** (Redux, Context, Hooks)
- **Complex operations** and data handling
- **Service connections** and API calls
- Business logic for each feature

### 📁 src/services/
- **API calls** and HTTP requests with Axios
- **errorLogger.ts** - Comprehensive error handling utilities
- **httpService.ts** - HTTP service layer with interceptors
- **General business logic**
- **Data management** and storage
- Services shared across the entire application

### 📁 src/config/
- **apiConfig.ts** - API configuration with environment variables
- Application configuration settings

## 🛠️ Technologies and Tools

### Core Technologies
- **React 19** - UI library with the latest features
- **React DOM 19** - DOM rendering
- **TypeScript 5.8** - Type-safe and professional development
- **Webpack 5** - Advanced bundling with Asset Modules
- **Axios 1.9** - HTTP client for API requests

### Development Tools
- **Babel** - Modern code transpilation
- **ESLint** - Code quality checking and consistency
- **Webpack Dev Server** - Development with Hot Reload
- **@testing-library/react 16.3** - Testing utilities
- **@testing-library/jest-dom 6.6** - Additional Jest matchers

### Build Configuration
- **Source Maps** - Easy debugging in development environment
- **Content Hashing** - Caching optimization
- **Path Aliases** - Convenient imports with shortcuts (@components, @modules)

## 🚀 Installation and Setup

### System Requirements
- Node.js (version 16 and above)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd orca-client

# Install dependencies
npm install
```

## ⚙️ Configuration

The application can be configured through environment variables:

```env
REACT_APP_API_BASE_URL=http://localhost:8080
REACT_APP_API_TIMEOUT=60000
```

Default values are provided if environment variables are not set:
- Base URL: http://localhost:8080
- Timeout: 60000ms

## 🎮 Usage

### Running the Project

#### Development Mode
```bash
npm start
```
- Opens the application in browser: http://localhost:3000
- Enables Hot Reload - changes load automatically
- Includes Source Maps for debugging

#### Production Build
```bash
npm run build
```
- Creates `dist/` folder with optimized files
- Performs minification and file bundling
- Ready for server deployment

#### Testing
```bash
npm test
```
- Launches the test runner in interactive watch mode

#### Code Quality Check
```bash
# ESLint - code checking
npm run lint

# TypeScript - type checking
npm run typecheck
```

#### Advanced Scripts
```bash
# Eject from Create React App (use with caution)
npm run eject
```

## 📦 Dependencies

### Main Dependencies
- **react**: ^19.1.0 - Core UI library
- **react-dom**: ^19.1.0 - DOM rendering
- **axios**: ^1.9.0 - HTTP client
- **typescript**: ^4.9.5 - TypeScript compiler

### Development Dependencies
- **@testing-library/react**: ^16.3.0 - Testing utilities
- **@testing-library/jest-dom**: ^6.6.3 - Additional Jest matchers
- **@types/react**: ^19.1.8 - React TypeScript definitions
- **@types/node**: ^16.18.126 - Node.js TypeScript definitions
- **@babel/** - Code transpilation tools
- **@typescript-eslint/** - ESLint for TypeScript
- **webpack/** - Build and development tools

For a complete list of dependencies, see `package.json`.

## 🔧 Advanced Configuration

### Path Aliases
The project is configured with shortcuts for convenient imports:
```typescript
import Button from '@components/Button';
import { userService } from '@services/userService';
import HomePage from '@modules/pages/HomePage';
import UserList from '@components/UserList';
```

### ESLint Configuration
- TypeScript and React checking
- Rules to prevent common errors
- Code style consistency

### Webpack Features
- **Hot Module Replacement** - Fast development updates
- **Code Splitting** - Optimized loading
- **Asset Optimization** - Image compression and caching
- **Development Server** - Advanced development server

## 🛡️ Error Handling

The application includes a robust error handling system with:
- Axios interceptors for API errors
- Custom error processing through errorLogger service
- Automatic logout handling for authentication errors
- Loading and error state management in components
- Comprehensive error logging and reporting

## 🎯 Continued Development

### Adding New Features
1. Create a new folder in `src/modules/features/`
2. Add components in `src/components/`
3. Create relevant services in `src/services/`
4. Connect everything in a page in `src/modules/pages/`

### Best Practices
- Use TypeScript interfaces for all data
- Split large components into smaller ones
- Maintain separation between UI and logic
- Write code with accessibility in mind
- Follow the service-based architecture pattern
- Implement proper error handling for all API calls

## 🐛 Common Troubleshooting

### Project Won't Start
```bash
# Clear cache and node_modules
rm -rf node_modules package-lock.json
npm install
npm start
```

### TypeScript Errors
```bash
# Check configuration
npm run typecheck
```

### ESLint Errors
```bash
# Fix automatic errors
npm run lint -- --fix
```

### API Connection Issues
- Check environment variables in `.env` file
- Verify API base URL configuration
- Check network connectivity and CORS settings

---

## 📄 Available Scripts Summary

| Script | Description |
|--------|-------------|
| `npm start` | Runs the app in development mode |
| `npm test` | Launches the test runner |
| `npm run build` | Builds the app for production |
| `npm run eject` | Ejects from Create React App |
| `npm run lint` | Checks code quality with ESLint |
| `npm run typecheck` | Validates TypeScript types |