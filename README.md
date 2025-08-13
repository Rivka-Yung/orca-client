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

The application includes a sophisticated real-time data update system using a custom polling mechanism that provides automatic data refreshes without requiring WebSocket connections.

### Core Components

#### 1. usePolling Hook (`src/hooks/usePolling.ts`)
The central hook that manages automatic data fetching with smart features:

```typescript
import { usePolling } from '../hooks/usePolling';
import { getPollingConfig, getEnvironmentInterval } from '../config/pollingConfig';

const { 
  data, 
  isLoading, 
  error, 
  refresh, 
  lastUpdated, 
  isPaused 
} = usePolling<DataType>(
  fetchFunction,
  {
    ...getPollingConfig('CONFIG_KEY'),
    interval: getEnvironmentInterval(pollingConfig.interval)
  }
);
```

#### Key Features:
- **Smart Polling**: Automatically pauses when browser tab is not visible
- **Exponential Backoff**: Increases interval on consecutive errors  
- **Error Recovery**: Automatic retry with configurable limits
- **Memory Cleanup**: Automatic cleanup on component unmount
- **Performance Optimized**: Uses useRef pattern to prevent infinite re-renders

#### 2. Polling Configuration (`src/config/pollingConfig.ts`)
Centralized configuration for polling intervals:

```typescript
export const POLLING_INTERVALS = {
  DASHBOARD_GRID: 20000,        // 20 seconds - Manager dashboard
  SKIPPER_DASHBOARD: 15000,     // 15 seconds - Skipper dashboard (more critical)
  SAIL_DETAILS: 30000,          // 30 seconds - Sail details page
  METADATA: 300000,             // 5 minutes - System metadata
};

// Get configuration for a component
const pollingConfig = getPollingConfig('DASHBOARD_GRID');
```

### 🔧 Adding Auto-Refresh to a New Page

Follow these steps to implement auto-refresh functionality:

#### Step 1: Import Required Dependencies
```typescript
import { usePolling } from '../hooks/usePolling';
import { getPollingConfig, getEnvironmentInterval } from '../config/pollingConfig';
import { useTranslation } from 'react-i18next';
import RefreshStatusBar from '../components/RefreshStatusBar';
```

#### Step 2: Create or Use Existing API Service
```typescript
// In your service file (e.g., src/services/yourService.ts)
export const fetchYourData = async (): Promise<YourDataType> => {
  const response = await httpService.get('/api/your-endpoint');
  return response.data;
};
```

#### Step 3: Add Polling Configuration
Add your page configuration to `src/config/pollingConfig.ts`:
```typescript
export const POLLING_INTERVALS = {
  // ... existing configs
  YOUR_PAGE: 30000,  // 30 seconds
};
```

#### Step 4: Implement usePolling in Your Component
```typescript
import RefreshStatusBar from '../components/RefreshStatusBar';

const YourComponent: React.FC = () => {
  const { t } = useTranslation();

  // Setup polling
  const pollingConfig = getPollingConfig('YOUR_PAGE');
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

  // Handle loading state
  if (isLoading && !data) {
    return <div>{t('common.loading')}</div>;
  }

  // Handle error state
  if (error && !data) {
    return (
      <div className="error-state">
        <p>{t('common.error')}: {error.message}</p>
        <button onClick={refresh}>{t('autoRefresh.retrying')}</button>
      </div>
    );
  }

  return (
    <div className="your-component">
      {/* Real-time status bar using RefreshStatusBar component */}
      <RefreshStatusBar
        isLoading={isLoading}
        isPaused={isPaused}
        lastUpdated={lastUpdated}
        onRefresh={refresh}
      />
      
      {/* Your content */}
      {data && <YourDataComponent data={data} />}
    </div>
  );
};
```

#### Step 5: Add Translation Keys
Ensure these keys exist in your translation files (`public/locales/{he,en,ar}/translation.json`):

```json
{
  "autoRefresh": {
    "lastUpdated": "Last updated",
    "refreshing": "Refreshing data...",
    "automaticRefresh": "Auto-refresh active",
    "autoRefreshPaused": "Auto-refresh paused",
    "manualRefresh": "Manual refresh",
    "refreshError": "Error refreshing data",
    "retrying": "Retrying..."
  }
}
```

#### Step 6: RefreshStatusBar Component
The `RefreshStatusBar` component is already styled and ready to use. It includes:

- **Responsive Design**: Adapts to mobile screens
- **RTL Support**: Works with Hebrew/Arabic layouts  
- **Accessibility**: ARIA labels and keyboard navigation
- **Consistent Styling**: Matches the application design system
- **Customization**: Optional `className` and `style` props for custom styling

If you need custom styling, you can override the default styles:

```typescript
<RefreshStatusBar
  isLoading={isLoading}
  isPaused={isPaused}
  lastUpdated={lastUpdated}
  onRefresh={refresh}
  className="your-custom-class"
  style={{ marginBottom: '15px', backgroundColor: '#e3f2fd' }}
/>
```

### ⚠️ Critical Implementation Notes

**Avoid Infinite Loops**: Never add the fetch function to useCallback dependencies:

```typescript
// ❌ WRONG - This causes infinite re-renders
const fetchFunction = useCallback(async () => {
  return await apiCall();
}, [dependency, fetchFunction]); // Don't include fetchFunction!

// ✅ CORRECT - Use useRef pattern as implemented in usePolling hook
```

**State Access**: Always access state correctly:
```typescript
// ✅ CORRECT
const roles = useAppSelector(state => state.metadata.data.roles);

// ❌ WRONG  
const roles = useAppSelector(state => state.metadata.data.data.roles);
```

### 🎯 Configuration Options

#### Environment-Based Intervals
Different intervals for development vs production:
```typescript
export const getEnvironmentInterval = (baseInterval: number): number => {
  if (process.env.NODE_ENV === 'development') {
    return Math.max(baseInterval / 2, 5000); // Faster in development, minimum 5s
  }
  return baseInterval;
};
```

#### Advanced Configuration
```typescript
const customConfig = {
  interval: 10000,
  pauseOnBlur: true,
  immediate: true,
  retryOnError: true,
  maxRetries: 3,
};
```

### 🐛 Troubleshooting Auto-Refresh Issues

**RefreshStatusBar component not visible:**
- Check if component returns early before rendering the RefreshStatusBar
- Ensure RefreshStatusBar is rendered in all code paths (loading, error, no data states)
- Verify the import path: `import RefreshStatusBar from '../components/RefreshStatusBar'`

**Infinite loading states:**
- Verify usePolling fetch function doesn't change on every render
- Check that dependencies in useCallback are minimal and stable

**Data not updating:**
- Verify API endpoints are responding correctly
- Check polling configuration in `pollingConfig.ts`
- Ensure translation keys exist for status messages

**RefreshStatusBar styling issues:**
- The component includes responsive design and RTL support by default
- Use `className` and `style` props for custom styling if needed
- Check browser DevTools for CSS conflicts

**Performance issues:**
- Review polling intervals - don't poll too frequently
- Check if multiple components are polling the same endpoint
- Use browser DevTools to monitor network requests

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