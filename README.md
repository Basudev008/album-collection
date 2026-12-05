# Album Collection

A React application for managing a collection of albums with full CRUD (Create, Read, Update, Delete) functionality.

## Overview

This project demonstrates state management with Redux, routing with React Router, and asynchronous operations with Redux Thunk. It connects to the JSONPlaceholder API to fetch, add, update, and delete album data.

## Features

- **View Albums**: Display albums in a table with ID, user ID, and title, sorted by latest ID first
- **Pagination**: Browse pages with configurable page sizes (`10`, `20`, `50`) and item range summary
- **Add Album**: Create new albums with title and user ID
- **Update Album**: Modify existing album information with immediate optimistic UI updates
- **Delete Album**: Confirm album removal through an accessible modal dialog
- **Status Notifications**: Bottom-right toast notifications with auto-dismissal for add, update, and delete actions

## Technologies Used

- **React 18.2.0** - UI library
- **Redux 4.2.0** - State management
- **React Redux 8.0.4** - React bindings for Redux
- **Redux Thunk 2.4.1** - Middleware for async actions
- **React Router DOM 6.4.2** - Client-side routing
- **Create React App** - Build tool

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd album-collection
```

2. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm start
```

The app will open in your browser at [http://localhost:3000](http://localhost:3000).

### Running Tests

```bash
npm test
```

### Building for Production

```bash
npm run build
```

The build folder will contain optimized production-ready files.

## Project Structure

```
src/
├── actions/             # Redux action creators and async thunks
├── components/          # React components and tests
│   ├── AddAlbum.js      # Form for adding new albums
│   ├── Album.js         # Individual album table row with update/delete actions
│   ├── App.js           # Main app component with routing and global notification
│   ├── ConfirmModal.js  # Accessible confirmation modal dialog for deletions
│   ├── Home.js          # Home page displaying sorted, paginated album table
│   ├── Home.test.js     # Unit and integration tests for sorting, pagination, modals, and notifications
│   ├── Navbar.js        # Navigation bar with app title and add-album link
│   ├── Notification.js  # Bottom-right toast notification component
│   ├── Page404.js       # Fallback 404 page
│   ├── Pagination.js    # Pagination controls and page-size selector
│   └── UpdateAlbum.js   # Form for updating existing albums
├── reducers/            # Redux reducers
├── index.css            # Global styles
└── index.js             # Entry point with Redux store configuration
```

## API Endpoints

This project uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for testing purposes:

- `GET /albums` - Fetch all albums
- `POST /albums` - Create a new album
- `PUT /albums/:id` - Update an album
- `DELETE /albums/:id` - Delete an album

## Deployment

This project is deployed on Netlify:

[https://main--album-collection.netlify.app/](https://main--album-collection.netlify.app/)

## Learn More

- [React Documentation](https://react.dev/)
- [Redux Documentation](https://redux.js.org/)
- [React Router Documentation](https://reactrouter.com/)
- [Create React App Guide](https://create-react-app.dev/)
