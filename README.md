# Trivia Quiz AI Backend

A Django REST API backend for an AI-powered trivia quiz application that uses Google's Gemini AI to create and host interactive trivia quizzes.

## Features

- **User Authentication**: JWT-based authentication system with user registration and login
- **AI-Powered Quizzes**: Integration with Google's Gemini AI for generating trivia questions and hosting quiz sessions
- **Conversation Management**: Store and retrieve quiz conversations and message history
- **RESTful API**: Clean REST API endpoints for all functionality
- **CORS Support**: Configured for cross-origin requests (frontend integration ready)

## Tech Stack

- **Backend Framework**: Django 6.0.3 with Django REST Framework
- **Authentication**: Django REST Framework Simple JWT
- **AI Integration**: Google Gemini AI (gemini-2.5-flash-lite model)
- **Database**: SQLite (development) / PostgreSQL (production recommended)
- **Environment Management**: django-environ for configuration
- **CORS**: django-cors-headers for cross-origin requests

## Prerequisites

- Python 3.8+
- Google Gemini API Key
- pip (Python package manager)

## Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd "c:\Users\ALDRIN\OneDrive\Desktop\QUIZ 5"
   ```

2. **Create a virtual environment**:
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment**:
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies**:
   ```bash
   pip install -r backend/requirements.txt
   ```

5. **Set up environment variables**:
   Create a `.env` file in the `backend/` directory:
   ```env
   SECRET_KEY=your-secret-key-here
   DEBUG=True
   GEMINI_API_KEY=your-gemini-api-key-here
   ```

6. **Run database migrations**:
   ```bash
   cd backend
   python manage.py migrate
   ```

7. **Create a superuser** (optional, for admin access):
   ```bash
   python manage.py createsuperuser
   ```

## Usage

### Running the Development Server

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Start the development server**:
   ```bash
   python manage.py runserver
   ```

The API will be available at `http://127.0.0.1:8000/`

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

### API Usage Examples

#### 1. User Registration
```bash
curl -X POST http://127.0.0.1:8000/api/v1/auth/signup/ \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "email": "test@example.com", "password": "password123"}'
```

#### 2. User Login
```bash
curl -X POST http://127.0.0.1:8000/api/v1/auth/signin/ \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
```

#### 3. Start a Quiz Conversation
```bash
curl -X POST http://127.0.0.1:8000/api/v1/conversation/ \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message": "Start a quiz about history"}'
```

#### 4. Get User Conversations
```bash
curl -X GET http://127.0.0.1:8000/api/v1/conversations/ \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Project Structure

```
backend/
├── backend/                 # Main Django project settings
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py         # Project configuration
│   ├── urls.py             # Main URL routing
│   └── wsgi.py
├── authentication/          # User authentication app
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
│   └── migrations/
├── conversations/           # Quiz conversations app
│   ├── models.py           # Conversation and Message models
│   ├── serializers.py
│   ├── views.py            # AI integration and API views
│   ├── urls.py
│   └── migrations/
├── db.sqlite3              # SQLite database
├── manage.py               # Django management script
└── requirements.txt        # Python dependencies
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

- Creates engaging trivia questions
- Tracks user scores
- Provides feedback on answers
- Offers hints when requested
- Allows users to end quizzes at any time

## Configuration

### Environment Variables
- `SECRET_KEY`: Django secret key for security
- `DEBUG`: Enable/disable debug mode
- `GEMINI_API_KEY`: Google Gemini API key for AI functionality

### CORS Configuration
The application is configured to allow all origins for development. For production, update `CORS_ALLOW_ALL_ORIGINS` in `settings.py` to specify allowed domains.

## Development

### Running Tests
```bash
python manage.py test
```

### Code Formatting
```bash
# Install black for code formatting
pip install black
black .
```

### Database Management
```bash
# Create new migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Reset database
python manage.py flush
```

## Deployment

### Production Checklist
- Set `DEBUG=False` in environment variables
- Use a production-grade database (PostgreSQL recommended)
- Configure proper CORS origins
- Set up proper logging
- Use environment-specific settings
- Implement proper error handling
- Set up monitoring and alerts

### Example Production Environment Setup
```env
SECRET_KEY=your-production-secret-key
DEBUG=False
GEMINI_API_KEY=your-production-gemini-key
DATABASE_URL=postgresql://user:password@host:port/database
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
```

## Contributing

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