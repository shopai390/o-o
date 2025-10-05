import React from 'react';
import { useChat } from './hooks/useChat';
import ChatHistory from './components/ChatHistory';
import ChatWindow from './components/ChatWindow';
import { DEFAULT_USER_PROMPT } from './constants';

function App() {
  const {
    conversations,
    activeConversation,
    isLoading,
    addConversation,
    selectConversation,
    sendMessage,
  } = useChat();

  const isNewConversation = activeConversation?.messages.length === 0;

  return (
    <div className="flex h-screen bg-gray-900 font-sans" dir="rtl">
      <ChatHistory
        conversations={conversations}
        activeConversationId={activeConversation?.id || null}
        onSelectConversation={selectConversation}
        onNewConversation={addConversation}
      />
      <ChatWindow
        conversation={activeConversation}
        isLoading={isLoading}
        onSendMessage={sendMessage}
        initialPrompt={isNewConversation ? DEFAULT_USER_PROMPT : undefined}
      />
    </div>
  );
}

export default App;