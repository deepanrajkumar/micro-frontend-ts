# Micro-Frontend TypeScript Project

This is a micro-frontend application built with TypeScript, React, and Webpack Module Federation. It demonstrates how to create a scalable micro-frontend architecture with shared dependencies and runtime integration.

## Architecture

The project consists of three main applications:

- **Shell**: The container application that hosts and orchestrates the micro-frontends
- **Auth MFE**: Authentication and user management micro-frontend
- **Dashboard MFE**: Dashboard and data visualization micro-frontend

### Tech Stack

- React 18.2.0
- TypeScript
- Material UI 5.14.18 with Emotion
- React Router 6.20.0
- Webpack 5 with Module Federation
- CSS Modules
- Material Icons

## Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm

### Installation

1. Clone the repository:
   \`\`\`bash
   git clone <repository-url>
   cd micro-frontend-ts
   \`\`\`

2. Install dependencies for each application:

```bash
# Install Shell dependencies
cd shell
npm install

# Install Auth MFE dependencies
cd ../mfe-auth
npm install

# Install Dashboard MFE dependencies
cd ../mfe-dashboard
npm install
```

### Running the Applications

Start each application in a separate terminal:

```bash
# Start Shell (Port 3000)
cd shell
npm start

# Start Auth MFE (Port 3001)
cd mfe-auth
npm start

# Start Dashboard MFE (Port 3002)
cd mfe-dashboard
npm start
```

The applications will be available at:

- Shell: http://localhost:3000
- Auth: http://localhost:3001
- Dashboard: http://localhost:3002

## UI Features

### Material UI Integration

The application uses Material UI (MUI) v5 with the following key features:

- **Theming**: Consistent theme across all micro-frontends

  - Custom color palette
  - Typography scale
  - Spacing system
  - Component style overrides

- **Core Components**:

  - AppBar and Toolbar for navigation
  - Tabs for route switching
  - Paper for content sections
  - Container for layout management
  - Typography for text hierarchy
  - CircularProgress for loading states

- **Icons and Visual Elements**:

  - Material Icons integration
  - Custom icon components
  - Consistent iconography

- **Responsive Design**:
  - Mobile-first approach
  - Responsive navigation
  - Flexible layouts using Grid and Box
  - Breakpoint-based styling

### Layout Structure

The application follows a consistent layout structure:

```
Shell Application
├── AppBar (Top Navigation)
│   ├── Application Title
│   └── Navigation Tabs
├── Main Content Area
│   ├── Container
│   └── Paper Section
└── Loading States
```

## Project Structure

```
micro-frontend-ts/
├── shell/                 # Container application
│   ├── src/
│   ├── package.json
│   ├── tsconfig.json
│   └── webpack.config.ts
├── mfe-auth/             # Authentication micro-frontend
│   ├── src/
│   ├── package.json
│   ├── tsconfig.json
│   └── webpack.config.ts
└── mfe-dashboard/        # Dashboard micro-frontend
    ├── src/
    ├── package.json
    ├── tsconfig.json
    └── webpack.config.ts
```

## Development

### Shared Dependencies

The following dependencies are shared between all micro-frontends:

- React (singleton)
- React DOM (singleton)
- React Router DOM
- Material UI Core
- Material UI Icons
- Emotion (styled-engine)
- MUI Styling utilities

All shared dependencies are configured with singleton mode to ensure consistent versioning and prevent duplicate instances.

### Module Federation Configuration

Each application has its own webpack configuration with Module Federation:

- **Shell**: Consumes micro-frontends and shares dependencies
- **Auth/Dashboard**: Expose their App components and share dependencies

### TypeScript Configuration

All applications use TypeScript with consistent configuration:

- ES2020 target
- React JSX transform
- Strict type checking
- Module resolution for Node.js

## Building for Production

To build any of the applications for production:

```bash
npm run build
```

This will create optimized production builds in the respective \`dist\` directories.

## Best Practices

1. **Dependency Management**:

   - Use consistent versions across all applications
   - Share common dependencies through Module Federation
   - Use singleton mode for React and other key libraries

2. **Type Safety**:

   - Maintain strict TypeScript configurations
   - Share types between applications when needed
   - Use proper type definitions for all APIs

3. **State Management**:

   - Keep state local to micro-frontends when possible
   - Share only necessary state through the shell
   - Use URL parameters for cross-MFE communication

4. **Styling and UI Components**:
   - Material UI as the primary component library
   - Consistent theme configuration across all micro-frontends
   - CSS-in-JS with Emotion for custom styling
   - Material Icons for consistent iconography
   - Responsive layout using MUI's Grid and Box components
   - Custom theme configuration with shared color palette

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

This project is licensed under the MIT License.
