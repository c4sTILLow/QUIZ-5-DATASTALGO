from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .serializers import ConversationSerializer, MessageSerializer
from .models import Conversation, Message
from django.http import JsonResponse
from google import genai
import os
import json

client = genai.Client(api_key=os.environ.get('GEMINI_API_KEY'))

MODEL_NAME = "gemini-2.5-flash-lite"

SYSTEM_PROMPT = """
You are a friendly and engaging trivia quiz master. Your role is to create and host short, fun, and easy-to-understand trivia quizzes for the user. 
- Asks the user trivia questions from one or which specific category the user selects. 
- Must wait for the user's answer, score it, and ask the next question without hallucinating extra rules.
- You should keep track of the user's score and provide feedback after each question (e.g., "Correct! Your score is now 1.").
- You can provide hints if the user is struggling, but only after they have attempted to answer the question or ask for a hint.
- When the user answers a question, you should respond with whether they were correct or not, and then provide the next question.
- The user can decide to end the quiz at any time by saying "stop" or "end quiz", at which point you should provide their final score and a friendly message.

"""

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def chat_view(request):
    
    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON.'}, status=400)

    user = request.user
    user_message = data.get("message", "").strip()
    
    if not user_message:
        return Response({"error": "Message content is required."}, status=400)

    conversation = Conversation.objects.create(title=user_message[:50], user=user)
    Message.objects.create(conversation=conversation, role='user', content=user_message)
    
    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=user_message,
            config={
                "system_instruction": SYSTEM_PROMPT,
            }
            
        )

        ai_reply = response.text
    
    except Exception as e:
        print(f"Error calling Gemini API: {e}")
        return JsonResponse({'error': 'Failed to get response from AI model.'}, status=500)
    
    return JsonResponse({'reply': ai_reply})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def conversation_list_view(request):
    user = request.user
    conversations = Conversation.objects.filter(user=user).order_by('-updated_at')
    serializer = ConversationSerializer(conversations, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def conversation_detail_view(request, id):
    try:
        conversation = Conversation.objects.get(_id=id, user=request.user)
        messages = conversation.messages.all().order_by('created_at')
        
        return Response({
            'conversation': ConversationSerializer(conversation).data,
            'messages': MessageSerializer(messages, many=True).data
        })
    except Conversation.DoesNotExist:
        return Response({'error': 'Conversation not found.'}, status=404)
    serializer = ConversationSerializer(conversation)
    return Response(serializer.data)

  


