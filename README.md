# React TypeScript User Management

A React application built with TypeScript that provides user management features through a clean, service-based architecture. Includes configurable API integration, error handling, and TypeScript interfaces for type safety.


## Features

- User listing with TypeScript interface definitions
- Axios-based HTTP service layer
- Comprehensive error handling and logging
- Environment-based API configuration
- Loading and error states management

## Installation

```bash
# Clone the repository
git clone [repository-url]

# Navigate to project directory
cd [project-name]

# Install dependencies
npm install
```

## Project Structure

```
src/
├── App.tsx                 # Main application component
├── component/
│   └── UserList.tsx       # User listing component
├── config/
│   └── apiConfig.ts       # API configuration
└── services/
    ├── errorLogger.ts     # Error handling utilities
    └── httpService.ts     # HTTP service layer
```

## Configuration

The application can be configured through environment variables:

```env
REACT_APP_API_BASE_URL=http://localhost:8080
REACT_APP_API_TIMEOUT=60000
```

Default values are provided if environment variables are not set:
- Base URL: http://localhost:8080
- Timeout: 60000ms

## Usage

1. Start the development server:
```bash
npm start
```

2. Build for production:
```bash
npm run build
```

3. Run tests:
```bash
npm test
```

## Dependencies

Main dependencies include:

- **React**: ^19.1.0
- **React DOM**: ^19.1.0
- **TypeScript**: ^4.9.5
- **Axios**: ^1.9.0

Development dependencies:
- @testing-library/react: ^16.3.0
- @testing-library/jest-dom: ^6.6.3
- @types/react: ^19.1.8
- @types/node: ^16.18.126

For a complete list of dependencies, see `package.json`.

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm test`: Launches the test runner
- `npm run build`: Builds the app for production
- `npm run eject`: Ejects from Create React App

## Error Handling

The application includes a robust error handling system with:
- Axios interceptors for API errors
- Custom error processing
- Automatic logout handling for authentication errors
- Loading and error state management in components