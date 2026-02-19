# Host Shell - Micro Frontend E-Commerce Platform

This is the host shell application for a micro frontend architecture e-commerce platform. It serves as the main container that manages routing, layout, and authentication while individual features can be loaded as separate micro frontends.

## Features

- **React 19** with TypeScript support
- **React Router 7** for client-side routing
- **Authentication Context** with login/logout functionality
- **Responsive Layout** with header and footer
- **Micro Frontend Ready** architecture foundation
- **Development Server** with hot reload
- **Production Build** optimization

## Project Structure

```
host-shell/
├── src/
│   ├── auth/                 # Authentication context and providers
│   │   └── AuthContext.tsx
│   ├── layout/               # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── pages/                # Page components
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── ProductList.tsx
│   │   ├── ProductDetails.tsx
│   │   ├── NotFound.tsx
│   │   └── Unauthorized.tsx
│   ├── routes/               # Route definitions
│   │   └── AppRoutes.tsx
│   ├── App.tsx               # Main application component
│   ├── bootstrap.tsx         # Application bootstrap
│   └── index.ts              # Application entry point
├── public/
│   └── index.html            # HTML template
├── webpack.config.js         # Webpack configuration
├── package.json              # Project dependencies and scripts
└── README.md                 # This file
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd host-shell
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

### Build for Production

Create a production build:
```bash
npm run build
```

The built files will be in the `dist/` directory.

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm test` - Run tests (placeholder)

## Authentication

The application includes a basic authentication system:

- **Login**: `/login` - Simple login form that stores user data in localStorage
- **Logout**: Available in the header when logged in
- **Protected Routes**: Routes like `/cart` and `/profile` are placeholders for future protected features

## Micro Frontend Architecture

This host shell is designed to work with micro frontends:

1. **Module Federation**: Ready for Webpack Module Federation integration
2. **Dynamic Loading**: Can load remote micro frontends on demand
3. **Shared Dependencies**: Common React/React-DOM dependencies can be shared
4. **Isolated Routing**: Each micro frontend can have its own routing

### Example Micro Frontend Integration

```javascript
// Future micro frontend loading example
const loadMicroFrontend = async (url) => {
  const module = await import(/* @vite-ignore */ url);
  return module.default;
};
```

## Routes

- `/` - Home page
- `/login` - Login page
- `/products` - Product listing page
- `/products/:id` - Product details page
- `/cart` - Shopping cart (placeholder)
- `/profile` - User profile (placeholder)
- `*` - 404 Not Found

## Styling

The application uses inline styles for simplicity. For production use, consider:

- CSS Modules
- Styled Components
- Emotion
- Tailwind CSS

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC License

## Future Enhancements

- [ ] Webpack Module Federation integration
- [ ] Real API integration for authentication
- [ ] Product micro frontend
- [ ] Cart micro frontend
- [ ] User profile micro frontend
- [ ] State management (Redux/Zustand)
- [ ] Unit and integration tests
- [ ] CSS framework integration
- [ ] Performance monitoring
- [ ] Error boundaries
- [ ] Loading states
