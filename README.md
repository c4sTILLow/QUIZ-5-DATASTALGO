# 90s Music Trivia Quiz Master 🎵

A full-stack web application featuring a React frontend and Django REST API backend for an AI-powered 90s music trivia quiz with ChatGPT-style chat interface.

## Features

- **User Authentication**: JWT-based authentication system with user registration and login
- **AI-Powered Quizzes**: Integration with Google's Gemini AI for generating trivia questions
- **ChatGPT-Style Chat Interface**: Interactive quiz experience with a modern chat UI
- **Conversation History**: Save and revisit previous quiz sessions
- **90s Music Trivia**: Test your knowledge of 90s music hits, artists, and albums
- **Responsive Design**: Beautiful UI built with Tailwind CSS
- **RESTful API**: Clean REST API endpoints for all functionality

## Tech Stack

### Frontend
- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API requests
- **Tailwind CSS** - Utility-first CSS framework

### Backend
- **Django 6.0.3** with Django REST Framework
- **Authentication**: Django REST Framework Simple JWT
- **AI Integration**: Google Gemini AI (gemini-2.5-flash-lite model)
- **Database**: SQLite (development) / PostgreSQL (production recommended)
- **CORS**: django-cors-headers for cross-origin requests

## Prerequisites

- Node.js (v16 or higher)
- Python 3.8+
- Google Gemini API Key
- npm or yarn
- pip (Python package manager)

## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/c4sTILLow/QUIZ-5-DATASTALGO.git
   cd QUIZ-5-DATASTALGO
   ```

2. **Set up the backend**:
   ```bash
   cd backend
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # macOS/Linux:
   source venv/bin/activate
   pip install -r requirements.txt
   ```

3. **Configure backend environment**:
   Create a `.env` file in the `backend/` directory:
   ```env
   SECRET_KEY=your-secret-key-here
   DEBUG=True
   GEMINI_API_KEY=your-gemini-api-key-here
   ```

4. **Run backend migrations**:
   ```bash
   python manage.py migrate
   python manage.py createsuperuser  # Optional
   ```

5. **Set up the frontend**:
   ```bash
   # From the root directory
   npm install
   ```

6. **Configure frontend environment**:
   Create a `.env` file in the root directory:
   ```
   REACT_APP_API_URL=http://localhost:8000/api/v1
   ```

## Usage

### Running the Application

1. **Start the backend server**:
   ```bash
   cd backend
   python manage.py runserver
   ```
   The API will be available at `http://127.0.0.1:8000/`

2. **Start the frontend development server**:
   ```bash
   # From the root directory
   npm start
   ```
   The app will open at [http://localhost:3000](http://localhost:3000)

### API Endpoints

#### Authentication Endpoints
- `POST /api/v1/auth/signup/` - User registration
- `POST /api/v1/auth/signin/` - User login (returns JWT tokens)

#### Conversation Endpoints
- `POST /api/v1/conversation/` - Start a new quiz conversation with AI
- `GET /api/v1/conversations/` - List all user conversations
- `GET /api/v1/conversation/<id>/` - Get conversation details with messages

#### Admin Interface
- `/admin/` - Django admin interface (requires superuser login)

## Project Structure

```
QUIZ-5-DATASTALGO/
├── backend/                 # Django backend
│   ├── backend/            # Main Django project settings
│   │   ├── settings.py     # Project configuration
│   │   ├── urls.py         # Main URL routing
│   │   └── ...
│   ├── authentication/     # User authentication app
│   ├── conversations/      # Quiz conversations app
│   ├── db.sqlite3          # SQLite database
│   ├── manage.py           # Django management script
│   └── requirements.txt    # Python dependencies
├── src/                    # React frontend source
├── public/                 # Static assets
├── package.json            # Node dependencies
└── README.md              # This file
```

## Database Models

### Conversation Model
- `_id`: Primary key
- `title`: Conversation title (first 50 chars of initial message)
- `created_at`: Timestamp when conversation started
- `updated_at`: Timestamp when conversation was last updated
- `user`: Foreign key to Django User model

### Message Model
- `conversation`: Foreign key to Conversation
- `role`: Either 'user' or 'assistant'
- `content`: Message text content
- `created_at`: Timestamp when message was created

## AI Integration

The application uses Google's Gemini AI with a specialized system prompt to act as a trivia quiz master. The AI:

- Creates engaging trivia questions about 90s music
- Tracks user scores
- Provides feedback on answers
- Offers hints when requested
- Allows users to end quizzes at any time

## Development

### Backend Development
```bash
cd backend
# Run tests
python manage.py test
# Create migrations
python manage.py makemigrations
# Apply migrations
python manage.py migrate
```

### Frontend Development
```bash
# Install new dependencies
npm install <package-name>
# Start development server
npm start
# Build for production
npm run build
```

## Deployment

### Production Checklist
- Set `DEBUG=False` in backend environment variables
- Use a production-grade database (PostgreSQL recommended)
- Configure proper CORS origins in Django settings
- Set up proper logging
- Use environment-specific settings
- Implement proper error handling
- Set up monitoring and alerts

### Example Production Environment Setup
```env
# Backend .env
SECRET_KEY=your-production-secret-key
DEBUG=False
GEMINI_API_KEY=your-production-gemini-key
DATABASE_URL=postgresql://user:password@host:port/database
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com

# Frontend .env
REACT_APP_API_URL=https://your-api-domain.com/api/v1
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please contact the development team or create an issue in the repository.

## Acknowledgments

- Django REST Framework for the API framework
- Google Gemini AI for the AI-powered quiz functionality
- Django Simple JWT for authentication</content>
<parameter name="filePath">c:\Users\ALDRIN\OneDrive\Desktop\QUIZ 5\README.md
=======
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

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API base URL | `http://localhost:8000/api/v1` |

## License

MIT License

## Author

Paul Torres
>>>>>>> master
