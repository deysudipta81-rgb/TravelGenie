import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage as ChatMessageType, TravelPlanData } from './types';
import { sendMessageToAI } from './services/geminiService';
import ChatInput from './components/ChatInput';
import ChatMessage from './components/ChatMessage';
import { SparklesIcon } from './components/icons/SparklesIcon';

const questions = [
  "First, where are you traveling from and to, and what are your travel dates or date range?",
  "Great! Who are you traveling with? Please list number of adults, seniors (with ages/needs), and children with their ages.",
  "Understood. What's your budget preference — total trip budget, per-person, or per-day?",
  "Perfect. Any accommodation preferences or must-haves (like a ground-floor room, elevator, or kitchenette)?",
  "And lastly, any transport preferences or restrictions, such as no night travel or a preference for driving?",
];

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessageType[]>([
    {
      role: 'model',
      content: "Hello! I'm TravelGenie. To create your perfect family trip, I'll ask you 5 quick questions."
    },
    {
      role: 'model',
      content: questions[0]
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [collectedAnswers, setCollectedAnswers] = useState<string[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (userInput: string) => {
    if (!userInput.trim() || isLoading) return;

    const newUserMessage: ChatMessageType = { role: 'user', content: userInput };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);

    const newAnswers = [...collectedAnswers, userInput];
    setCollectedAnswers(newAnswers);

    const nextQuestionIndex = currentQuestionIndex + 1;
    setCurrentQuestionIndex(nextQuestionIndex);

    if (nextQuestionIndex < questions.length) {
      const nextQuestionMessage: ChatMessageType = { role: 'model', content: questions[nextQuestionIndex] };
      setTimeout(() => {
        setMessages((prev) => [...prev, nextQuestionMessage]);
      }, 500); // A small delay feels more conversational
    } else {
      setIsLoading(true);
      setError(null);

      const summaryPrompt = `
        Please generate a travel plan based on the following details:
        - Destination & Dates: ${newAnswers[0]}
        - Travelers: ${newAnswers[1]}
        - Budget: ${newAnswers[2]}
        - Accommodation Needs: ${newAnswers[3]}
        - Transport Preferences: ${newAnswers[4]}
      `;
      
      try {
        const history = updatedMessages.map(msg => ({
          role: msg.role,
          parts: [{ text: typeof msg.content === 'string' ? msg.content : JSON.stringify(msg.content) }]
        }));

        const responseText = await sendMessageToAI(summaryPrompt, history);
        
        let newModelMessage: ChatMessageType;
        try {
          const jsonStart = responseText.indexOf('{');
          const jsonEnd = responseText.lastIndexOf('}');
          
          if (jsonStart !== -1 && jsonEnd > jsonStart) {
            const jsonString = responseText.substring(jsonStart, jsonEnd + 1).trim();
            const parsedJson: TravelPlanData = JSON.parse(jsonString);
            newModelMessage = { role: 'model', content: parsedJson };
          } else {
            newModelMessage = { role: 'model', content: responseText };
          }
        } catch (parseError) {
          console.warn("Failed to parse AI response as JSON, treating as plain text.", parseError);
          newModelMessage = { role: 'model', content: responseText };
        }

        setMessages((prevMessages) => [...prevMessages, newModelMessage]);
      } catch (err) {
        const errorMessage = 'Sorry, I encountered an error. Please try again.';
        setError(errorMessage);
        setMessages((prevMessages) => [...prevMessages, { role: 'model', content: errorMessage }]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="flex flex-col h-screen font-sans">
      <header className="bg-white shadow-md p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <SparklesIcon className="w-6 h-6 text-white"/>
        </div>
        <div>
            <h1 className="text-xl font-bold text-slate-800">TravelGenie</h1>
            <p className="text-sm text-slate-500">Your personal guide to budget-friendly family adventures</p>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-100">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white rounded-lg p-3 shadow animate-pulse">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          )}
          {error && <p className="text-red-500 text-center">{error}</p>}
          <div ref={chatEndRef} />
        </div>
      </main>
      <footer className="bg-white border-t border-slate-200 p-4">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </footer>
    </div>
  );
};

export default App;
