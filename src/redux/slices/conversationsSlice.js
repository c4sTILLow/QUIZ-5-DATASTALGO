import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// 90s Music Trivia Questions Bank
const triviaQuestions = [
  { question: "Which band released 'Smells Like Teen Spirit' in 1991?", answer: "nirvana" },
  { question: "Who sang 'I Will Always Love You' in the 1992 movie 'The Bodyguard'?", answer: "whitney houston" },
  { question: "What was the name of the Spice Girls' debut single released in 1996?", answer: "wannabe" },
  { question: "Which rapper released the album 'All Eyez on Me' in 1996?", answer: "2pac" },
  { question: "What band performed 'Creep' which became a hit in 1993?", answer: "radiohead" },
  { question: "Who sang 'Baby One More Time' in 1998?", answer: "britney spears" },
  { question: "Which boy band released 'I Want It That Way' in 1999?", answer: "backstreet boys" },
  { question: "What was TLC's biggest hit from 1999 that told people not to chase certain things?", answer: "no scrubs" },
  { question: "Which band released 'Wonderwall' in 1995?", answer: "oasis" },
  { question: "Who performed 'Killing Me Softly' with the Fugees in 1996?", answer: "lauryn hill" },
  { question: "What Alanis Morissette song asks 'Isn't it ironic'?", answer: "ironic" },
  { question: "Which band released 'Under the Bridge' in 1992?", answer: "red hot chili peppers" },
  { question: "Who sang 'Livin' La Vida Loca' in 1999?", answer: "ricky martin" },
  { question: "What was the name of Celine Dion's hit from the Titanic soundtrack?", answer: "my heart will go on" },
  { question: "Which group released 'MMMBop' in 1997?", answer: "hanson" },
  { question: "Who sang 'Waterfalls' in 1995?", answer: "tlc" },
  { question: "What band performed 'Losing My Religion' in 1991?", answer: "rem" },
  { question: "Which artist released 'Nothing Compares 2 U' in 1990?", answer: "sinead o'connor" },
  { question: "Who performed 'Gangsta's Paradise' for the Dangerous Minds soundtrack?", answer: "coolio" },
  { question: "What Destiny's Child song from 1999 featured the lyrics 'Say my name'?", answer: "say my name" },
];

// Helper function to get storage key for user
const getStorageKey = (userId) => `conversations_${userId}`;

// Helper to load conversations from localStorage
const loadConversationsFromStorage = (userId) => {
  if (!userId) return [];
  try {
    const stored = localStorage.getItem(getStorageKey(userId));
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

// Helper to save conversations to localStorage
const saveConversationsToStorage = (userId, conversations) => {
  if (!userId) return;
  localStorage.setItem(getStorageKey(userId), JSON.stringify(conversations));
};

// Generate AI response based on user's answer
const generateAIResponse = (userMessage, currentQuestion, score, questionsAnswered) => {
  const userAnswer = userMessage.toLowerCase().trim();
  const correctAnswer = currentQuestion?.answer?.toLowerCase();
  
  let newScore = score;
  let feedback = '';
  
  if (correctAnswer && userAnswer.includes(correctAnswer)) {
    newScore = score + 1;
    feedback = `🎉 Correct! Great job! The answer is indeed "${currentQuestion.answer}".`;
  } else if (correctAnswer) {
    feedback = `❌ Not quite! The correct answer was "${currentQuestion.answer}".`;
  }
  
  const newQuestionsAnswered = questionsAnswered + 1;
  
  // Get next question
  const nextQuestionIndex = newQuestionsAnswered % triviaQuestions.length;
  const nextQuestion = triviaQuestions[nextQuestionIndex];
  
  const scoreUpdate = `\n\n📊 Your current score: ${newScore}/${newQuestionsAnswered}`;
  const nextQ = `\n\n🎵 Next Question:\n${nextQuestion.question}`;
  
  return {
    response: feedback + scoreUpdate + nextQ,
    newScore,
    newQuestionsAnswered,
    nextQuestion,
  };
};

const initialState = {
  conversations: [],
  activeConversation: null,
  loading: false,
  error: null,
  currentQuestion: null,
  score: 0,
  questionsAnswered: 0,
};

const conversationsSlice = createSlice({
  name: 'conversations',
  initialState,
  reducers: {
    // Load conversations for a specific user
    loadConversations: (state, action) => {
      const userId = action.payload;
      state.conversations = loadConversationsFromStorage(userId);
    },
    
    // Create new conversation (saved only after first message)
    createConversation: (state, action) => {
      const { userId } = action.payload;
      const randomIndex = Math.floor(Math.random() * triviaQuestions.length);
      const firstQuestion = triviaQuestions[randomIndex];
      
      const newConversation = {
        id: uuidv4(),
        title: 'New Quiz Session',
        userId,
        messages: [],
        createdAt: new Date().toISOString(),
        score: 0,
        questionsAnswered: 0,
        currentQuestion: firstQuestion,
        saved: false, // Not saved until first message
      };
      
      state.activeConversation = newConversation;
      state.currentQuestion = firstQuestion;
      state.score = 0;
      state.questionsAnswered = 0;
    },
    
    // Select an existing conversation
    selectConversation: (state, action) => {
      const conversation = state.conversations.find(c => c.id === action.payload);
      if (conversation) {
        state.activeConversation = conversation;
        state.currentQuestion = conversation.currentQuestion;
        state.score = conversation.score || 0;
        state.questionsAnswered = conversation.questionsAnswered || 0;
      }
    },
    
    // Send a message (user's answer)
    sendMessage: (state, action) => {
      const { content, userId } = action.payload;
      
      if (!state.activeConversation) return;
      
      const timestamp = new Date().toISOString();
      
      // Add user message
      const userMessage = {
        id: uuidv4(),
        role: 'user',
        content,
        timestamp,
      };
      
      state.activeConversation.messages.push(userMessage);
      
      // Generate AI response
      const { response, newScore, newQuestionsAnswered, nextQuestion } = generateAIResponse(
        content,
        state.currentQuestion,
        state.score,
        state.questionsAnswered
      );
      
      // Add AI message
      const aiMessage = {
        id: uuidv4(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      };
      
      state.activeConversation.messages.push(aiMessage);
      
      // Update scores and question
      state.score = newScore;
      state.questionsAnswered = newQuestionsAnswered;
      state.currentQuestion = nextQuestion;
      state.activeConversation.score = newScore;
      state.activeConversation.questionsAnswered = newQuestionsAnswered;
      state.activeConversation.currentQuestion = nextQuestion;
      
      // Update title based on first message
      if (state.activeConversation.messages.length === 2) {
        state.activeConversation.title = `Quiz: ${content.substring(0, 30)}...`;
      }
      
      // Save conversation if it's the first message
      if (!state.activeConversation.saved) {
        state.activeConversation.saved = true;
        state.conversations.unshift({ ...state.activeConversation });
      } else {
        // Update existing conversation
        const index = state.conversations.findIndex(c => c.id === state.activeConversation.id);
        if (index !== -1) {
          state.conversations[index] = { ...state.activeConversation };
        }
      }
      
      // Save to localStorage
      saveConversationsToStorage(userId, state.conversations);
    },
    
    // Delete conversation
    deleteConversation: (state, action) => {
      const { conversationId, userId } = action.payload;
      state.conversations = state.conversations.filter(c => c.id !== conversationId);
      
      if (state.activeConversation?.id === conversationId) {
        state.activeConversation = null;
        state.currentQuestion = null;
        state.score = 0;
        state.questionsAnswered = 0;
      }
      
      // Save to localStorage
      saveConversationsToStorage(userId, state.conversations);
    },
    
    // Clear active conversation
    clearActiveConversation: (state) => {
      state.activeConversation = null;
      state.currentQuestion = null;
      state.score = 0;
      state.questionsAnswered = 0;
    },
    
    // Clear all conversations (on logout)
    clearAllConversations: (state) => {
      state.conversations = [];
      state.activeConversation = null;
      state.currentQuestion = null;
      state.score = 0;
      state.questionsAnswered = 0;
    },
  },
});

export const {
  loadConversations,
  createConversation,
  selectConversation,
  sendMessage,
  deleteConversation,
  clearActiveConversation,
  clearAllConversations,
} = conversationsSlice.actions;

export default conversationsSlice.reducer;
