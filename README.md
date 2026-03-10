# 90s Music Trivia Quiz Master 🎵

A React/Redux frontend for a 90s Music Trivia Quiz platform featuring ChatGPT-style chat interface, user authentication, and conversation history.

## Features

- **User Authentication**: Sign up and sign in functionality with JWT token handling
- **ChatGPT-Style Chat Interface**: Interactive quiz experience with a modern chat UI
- **Conversation History**: Save and revisit previous quiz sessions
- **90s Music Trivia**: Test your knowledge of 90s music hits, artists, and albums
- **Responsive Design**: Beautiful UI built with Tailwind CSS

## Tech Stack

- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API requests
- **Tailwind CSS** - Utility-first CSS framework
- **UUID** - Unique ID generation

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API server running on `http://localhost:8000` (Django)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend_quiz5
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```
   REACT_APP_API_URL=http://localhost:8000/api/v1
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

   The app will open at [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── components/
│   ├── ConversationItem/    # Sidebar conversation list item
│   ├── EmptyState/          # Empty chat state display
│   ├── FormComponent/       # Reusable form input component
│   ├── Loader/              # Loading spinner
│   └── Message/             # Chat message bubble
├── redux/
│   ├── slices/
│   │   ├── userAuthSlice.js      # Authentication state
│   │   └── conversationsSlice.js # Chat/quiz state
│   └── store.js             # Redux store configuration
├── screens/
│   ├── HomeScreen.js        # Main quiz interface
│   ├── LoginScreen.js       # User login page
│   └── RegisterScreen.js    # User registration page
├── App.js                   # Main app component with routes
├── index.js                 # App entry point
└── index.css                # Global styles & Tailwind imports
```

## API Endpoints

The frontend expects the following backend API endpoints:

### Authentication
- `POST /api/v1/auth/signup/` - User registration
- `POST /api/v1/auth/signin/` - User login (returns JWT tokens)

### Conversations
- `GET /api/v1/conversations/` - List all conversations
- `GET /api/v1/conversations/<id>/` - Get conversation details
- `POST /api/v1/conversation/` - Create new conversation/send message

## Available Scripts

- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API base URL | `http://localhost:8000/api/v1` |

## Backend Setup (Django)

Ensure your Django backend has CORS configured:

```python
# settings.py
INSTALLED_APPS = [
    'corsheaders',
    # ...
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    # ...
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
]
```

## Screenshots

The app features:
- Dark-themed modern UI
- Sidebar with conversation history
- Chat interface for quiz interactions
- User authentication forms

## License

MIT License

## Author

Paul Torres
