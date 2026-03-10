from django.urls import path
from .views import *

urlpatterns = [
    path('conversation/', chat_view, name='chat_create'),
    path('conversations/', conversation_list_view, name='conversation_list'),
    path('conversation/<int:id>/', conversation_detail_view, name='conversation_detail'),
]