# orca-client

## 📋 Description
A React application with modular architecture, built with TypeScript, Webpack, and Babel for advanced and efficient development.

## 🏗️ Architecture and Folder Structure

```
├── node_modules/           # Third-party libraries (created automatically)
├── public/                 # Static files accessible directly from browser
│   └── locales/           # Translation files for multi-language support
├── src/                   # Application source code
│   ├── assets/            # Images and icons
│   ├── components/        # Reusable UI components (without logic)
│   ├── modules/           # Core code organized by features
│   │   ├── pages/         # View pages with minimal logic
│   │   └── features/      # Feature logic and state (Redux, Hooks, etc.)
│   ├── services/          # API calls and business logic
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
- **API calls** and HTTP requests
- **General business logic**
- **Data management** and storage
- Services shared across the entire application

## 🛠️ Technologies and Tools

### Core Technologies
- **React 19** - UI library with the latest features
- **TypeScript 5.8** - Type-safe and professional development
- **Webpack 5** - Advanced bundling with Asset Modules

### Development Tools
- **Babel** - Modern code transpilation
- **ESLint** - Code quality checking and consistency
- **Webpack Dev Server** - Development with Hot Reload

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
# Clone the project
git clone <repository-url>
cd client

# Install dependencies
npm install
```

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

#### Code Quality Check
```bash
# ESLint - code checking
npm run lint

# TypeScript - type checking
npm run typecheck
```

## 🔧 Advanced Configuration

### Path Aliases
The project is configured with shortcuts for convenient imports:
```typescript
import Button from '@components/Button';
import { userService } from '@services/userService';
import HomePage from '@modules/pages/HomePage';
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

## 📦 Dependency Management

### Dependencies (Production)
- **react** - Core UI library
- **react-dom** - DOM rendering

### DevDependencies (Development)
- **@babel/** - Code transpilation
- **@types/** - TypeScript definitions
- **@typescript-eslint/** - ESLint for TypeScript  
- **webpack/** - Build and development tools
- **typescript** - TypeScript compiler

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

# i18n-Languages-Support

# Overview
This document outlines the translation structure and workflow for supporting multiple languages in the Orca Client application.

# File Structure
All translation files are located in:
public/locales/<lang>/translation.json
Where <lang> is a language code such as en, he, or ar.

 # Translation File Format
Each translation file must be a valid JSON object with a consistent structure across all languages.

# Structure:
{
    "common": {
    "save": "Save",
    "cancel": "Cancel"
  },
  "forms": {
    "submit": "Submit",
    "reset": "Reset"
  }
}
Section (e.g. "common"): groups related keys.

Key (e.g. "save"): a unique identifier for each text string.

Value (e.g. "Save"): the actual translated text.

Rules for Translation Management
Consistent Structure:
All language files must contain the exact same sections and keys.

Adding a Key:
When you add a new key, you must add it to every language file, even if the value is temporarily empty.

Flat Hierarchy Only:
Do not nest sections within sections. Structure must always be: section → key → value.

No HTML or Code:
Values must contain plain text only.

File Validation:
If a key is missing in one language, the app will fallback to the default language or display the raw key name.

Commit Required:
Every change to a translation file must be committed to version control.

Example Workflow:
  
You need to add a new button labeled "Download".
Add the following key to all files under the same section:

"download": "Download"
For Hebrew:

"download": "הורד"
  
For Arabic:
"download": "تنزيل"

=======
 