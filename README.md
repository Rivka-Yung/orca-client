# 🐋 orca-client

## 📋 Description
A React application with modular architecture, built with TypeScript, Webpack, and Babel for advanced and efficient development.

## 🏗️ Architecture and Folder Structure

```
├── node_modules/           # Third-party libraries (created automatically)
├── public/                 # Static files accessible directly from browser
│   └── locales/           # Translation files for multi-language support
│       ├── en/            # English translations
│       │   └── translation.json
│       ├── he/            # Hebrew translations
│       │   └── translation.json
│       └── ar/            # Arabic translations
│           └── translation.json
├── src/                   # Application source code
│   ├── assets/            # Images and icons
│   ├── components/        # Reusable UI components (without logic)
│   ├── modules/           # Core code organized by features
│   │   ├── pages/         # View pages with minimal logic
│   │   └── features/      # Feature logic and state (Redux, Hooks, etc.)
│   ├── services/          # API calls and business logic
│   │   ├── errorLogger.ts # Error handling utilities
│   │   └── httpService.ts # HTTP service layer with Axios
│   ├── hooks/             # Custom React hooks (usePolling, etc.)
│   ├── config/            # Configuration files
│   │   ├── apiConfig.ts   # API configuration
│   │   └── pollingConfig.ts # Auto-refresh polling configuration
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
- **API calls** and HTTP requests with Axios
- **httpService.ts** - HTTP service layer with interceptors
- **errorLogger.ts** - Error handling and logging utilities
- **General business logic**
- **Data management** and storage
- Services shared across the entire application

### 📁 src/hooks/
- **Custom React hooks** for reusable logic
- **usePolling.ts** - Auto-refresh polling hook for real-time data updates
- Hooks for state management and component lifecycle

### 📁 src/config/
- **apiConfig.ts** - API configuration with environment variables
- **pollingConfig.ts** - Centralized configuration for auto-refresh intervals
- Application configuration settings

## 🌐 Internationalization (i18n) Support

### Translation Structure
The application supports multiple languages through structured translation files located in:
```
public/locales/<lang>/translation.json
```

### Supported Languages
- **en** - English
- **he** - Hebrew (עברית)
- **ar** - Arabic (العربية)

### Translation File Format
Each translation file follows a consistent JSON structure:
```json
{
  "common": {
    "save": "Save",
    "cancel": "Cancel",
    "download": "Download"
  },
  "forms": {
    "submit": "Submit",
    "reset": "Reset"
  }
}
```

### Translation Management Rules
- **Consistent Structure**: All language files must contain identical sections and keys
- **Adding Keys**: New keys must be added to every language file simultaneously
- **Flat Hierarchy**: Only two levels allowed - section → key → value
- **Plain Text Only**: Values must contain only plain text without HTML or code
- **File Validation**: Missing keys trigger fallback to default language
- **Version Control**: All translation changes must be committed

### Example Translation Workflow
When adding a new translation:
1. Add the key to all language files under the same section
2. Provide appropriate translations for each language
3. Commit all changes to version control

Example for "Download" button:
```json
// English (en/translation.json)
"download": "Download"

// Hebrew (he/translation.json)  
"download": "הורד"

// Arabic (ar/translation.json)
"download": "تنزيل"
```

## 🔄 Auto-Refresh System

The application uses a polling-based auto-refresh system for real-time data updates without WebSockets.

### Quick Implementation Guide

#### Step 1: Add Polling Configuration
Add your component's refresh interval to `src/config/pollingConfig.ts`:
```typescript
export const POLLING_INTERVALS = {
  // ... existing configs
  YOUR_COMPONENT: 30000,  // 30 seconds
};
```

#### Step 2: Create Data Fetch Function
```typescript
// In src/services/yourService.ts
export const fetchYourData = async (): Promise<YourDataType> => {
  const response = await httpService.get('/api/your-endpoint');
  return response.data;
};
```

#### Step 3: Implement in Component
```typescript
import { usePolling } from '../../hooks/usePolling';
import { getPollingConfig, getEnvironmentInterval } from '../../config/pollingConfig';
import RefreshStatusBar from '../../components/RefreshStatusBar';

const YourComponent: React.FC = () => {
  const { t } = useTranslation();
  
  // Setup polling
  const pollingConfig = getPollingConfig('YOUR_COMPONENT');
  const { 
    data, 
    isLoading, 
    error, 
    refresh, 
    lastUpdated, 
    isPaused 
  } = usePolling<YourDataType>(
    fetchYourData,
    {
      ...pollingConfig,
      interval: getEnvironmentInterval(pollingConfig.interval)
    }
  );

  // Handle states
  if (!data && !lastUpdated) return <div>{t('common.loading')}</div>;
  if (error && !data) return <div>{t('common.error')}: {error.message}</div>;
  if (!data) return <div>{t('common.noData')}</div>;

  return (
    <div>
      <RefreshStatusBar
        isLoading={isLoading}
        isPaused={isPaused}
        lastUpdated={lastUpdated}
        onRefresh={refresh}
        style={{ marginBottom: '10px' }}
      />
      
      {/* Your content here */}
      <YourContent data={data} />
    </div>
  );
};
```

### Key Features
- **Auto-pause**: Stops polling when tab is not visible
- **Error retry**: Automatic retry with exponential backoff
- **Manual refresh**: Users can trigger refresh anytime
- **Performance**: Uses useRef to prevent re-render loops

### Available Polling Intervals
```typescript
DASHBOARD_GRID: 20000      // 20 seconds
SKIPPER_DASHBOARD: 15000   // 15 seconds  
SAIL_DETAILS: 30000        // 30 seconds
METADATA: 300000           // 5 minutes
```

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Infinite loading | Ensure fetch function is stable (not recreated on each render) |
| RefreshStatusBar not showing | Check it's rendered before any early returns |
| Data not updating | Verify API endpoint and polling config |
| Performance issues | Increase interval, avoid duplicate polling |

### ⚠️ Important Notes
- **Never** add fetchFunction to useCallback dependencies
- **Always** handle loading, error, and no-data states
- **Use** the provided RefreshStatusBar component for consistency
- **Test** with tab visibility changes to ensure proper pause/resume

## 🛠️ Technologies and Tools

### Core Technologies
- **React 19** - UI library with the latest features
- **TypeScript 5.8** - Type-safe and professional development
- **Webpack 5** - Advanced bundling with Asset Modules
- **Axios** - HTTP client for API requests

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

## ⚙️ Configuration

The application can be configured through environment variables:

```env
REACT_APP_API_BASE_URL=http://localhost:8080
REACT_APP_API_TIMEOUT=60000
```

Default values are provided if environment variables are not set:
- Base URL: http://localhost:8080
- Timeout: 60000ms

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

## 🌐 HTTP Service & Error Handling

### Axios Integration
- Centralized HTTP service layer through `httpService.ts`
- Request/response interceptors for consistent API communication
- Automatic error handling and logging
- Configurable timeout and base URL settings

### Error Management
- **errorLogger.ts** - Comprehensive error logging system
- Automatic error processing and reporting
- Loading and error state management in components

## 📦 Dependency Management

### Dependencies (Production)
- **react** - Core UI library
- **react-dom** - DOM rendering
- **axios** - HTTP client for API requests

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
- Implement proper error handling for all API calls
- Use the centralized HTTP service for all API communications
- Follow translation management rules for consistent internationalization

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
- Check environment variables configuration
- Verify API base URL and timeout settings
- Review error logs in browser console

### Translation Issues
- Verify all language files have consistent structure
- Check for missing keys in translation files
- Ensure JSON format is valid across all language files

### Auto-Refresh Issues
- **RefreshStatusBar not showing**: Check if component returns early before rendering RefreshStatusBar, verify import path
- **Infinite loading**: Verify usePolling fetch function doesn't change on every render
- **Data not updating**: Check API endpoints and polling configuration  
- **Styling issues**: Use className/style props for customization, check for CSS conflicts
- **Performance problems**: Review polling intervals and monitor network requests in DevTools