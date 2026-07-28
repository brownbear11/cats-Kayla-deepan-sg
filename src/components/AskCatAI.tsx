import React, { useState } from 'react';
import { ChatMessage, CatBreed } from '../types';
import { Sparkles, Send, Cat, User, Lightbulb, RefreshCw } from 'lucide-react';

type PuterChatResponse =
  | string
  | {
      text?: string;
      message?: {
        content?: string | Array<{ text?: string }>;
      };
    };

declare global {
  interface Window {
    puter?: {
      ai?: {
        chat: (prompt: string, options?: Record<string, unknown>) => Promise<PuterChatResponse>;
      };
    };
  }
}

interface AskCatAIProps {
  breeds: CatBreed[];
  initialBreedQuestion?: string;
}

const extractAnswer = (response: PuterChatResponse): string => {
  if (typeof response === 'string') return response;
  if (typeof response?.text === 'string') return response.text;

  const content = response?.message?.content;
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => part?.text || '')
      .filter(Boolean)
      .join('\n');
  }

  return '';
};

export const AskCatAI: React.FC<AskCatAIProps> = ({ breeds, initialBreedQuestion }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      role: 'assistant',
      text: "Greetings! I am **Felis Assistant**, your dedicated feline behaviorist and breed consultant. Inquire about breed temperaments, coat maintenance, dietary needs, or cat history.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState(
    initialBreedQuestion ? `Tell me more about the ${initialBreedQuestion} breed!` : ''
  );
  const [selectedBreedContext, setSelectedBreedContext] = useState<string>(initialBreedQuestion || '');
  const [isLoading, setIsLoading] = useState(false);

  const suggestedPrompts = [
    'Which cat breed is best for apartment living?',
    'Why do cats purr and knead on blankets?',
    'Are Maine Coons friendly with dogs?',
    'What is the difference between a Siamese and a Ragdoll?',
    'How do I care for a hairless Sphynx cat?',
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const puterChat = window.puter?.ai?.chat;
      if (!puterChat) {
        throw new Error('Puter AI did not load.');
      }

      const breedLine = selectedBreedContext
        ? `The user is asking in the context of the ${selectedBreedContext} cat breed.`
        : 'The user has not selected a specific cat breed.';

      const prompt = `You are Felis Assistant, a warm and accurate cat breed and cat-care guide for Kayla's Cat Studio.

${breedLine}

User question: ${query}

Give a concise, helpful answer in plain text with short paragraphs or bullet points. Do not use markdown tables. Avoid presenting veterinary guidance as a diagnosis. For urgent symptoms, poisoning, breathing difficulty, severe injury, inability to urinate, or prolonged refusal to eat, advise contacting a veterinarian promptly.`;

      const response = await puterChat(prompt);
      const answer = extractAnswer(response).trim();

      if (!answer) {
        throw new Error('The AI returned an empty response.');
      }

      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: 'I could not reach the AI service. Please allow the Puter sign-in window if one appears, then try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-[#EFEEE8] border border-[#1A1A1A]/10 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold text-[#1A1A1A]">Felis Intelligence Consultation</h2>
            <p className="text-xs text-[#1A1A1A]/70 mt-0.5">
              AI guidance delivered through Puter. First use may request a quick sign-in.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white p-2.5 rounded-2xl border border-[#1A1A1A]/15 shadow-sm">
          <span className="text-[10px] uppercase tracking-wider text-[#A59F8E] font-bold">Focus Breed:</span>
          <select
            value={selectedBreedContext}
            onChange={(e) => setSelectedBreedContext(e.target.value)}
            className="bg-[#EFEEE8] text-[#1A1A1A] text-xs font-semibold rounded-lg px-3 py-1 focus:outline-none"
          >
            <option value="">General Query</option>
            {breeds.map((breed) => (
              <option key={breed.id} value={breed.name}>
                {breed.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white border border-[#1A1A1A]/10 rounded-3xl overflow-hidden shadow-xl flex flex-col h-[550px]">
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-[#F9F8F4]">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 max-w-[92%] sm:max-w-[85%] ${
                message.role === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                  message.role === 'user'
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-[#EFEEE8] text-[#1A1A1A] border border-[#1A1A1A]/15'
                }`}
              >
                {message.role === 'user' ? <User className="w-4 h-4" /> : <Cat className="w-4 h-4" />}
              </div>

              <div className="space-y-1 min-w-0">
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words shadow-sm ${
                    message.role === 'user'
                      ? 'bg-[#1A1A1A] text-white font-medium rounded-tr-none'
                      : 'bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] rounded-tl-none'
                  }`}
                >
                  {message.text}
                </div>
                <span className="text-[9px] text-[#A59F8E] font-bold tracking-wider uppercase px-1 block text-right">
                  {message.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 max-w-[85%]">
              <div className="w-9 h-9 rounded-2xl bg-[#EFEEE8] text-[#1A1A1A] border border-[#1A1A1A]/15 flex items-center justify-center">
                <Cat className="w-4 h-4 animate-pulse" />
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#1A1A1A]/10 text-xs text-[#1A1A1A]/70 flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#1A1A1A]" />
                <span>Consulting feline archive...</span>
              </div>
            </div>
          )}
        </div>

        <div className="px-4 sm:px-6 py-2 bg-[#EFEEE8] border-t border-[#1A1A1A]/10 flex items-center gap-2 overflow-x-auto">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A59F8E] flex items-center gap-1 flex-shrink-0">
            <Lightbulb className="w-3.5 h-3.5 text-[#1A1A1A]" /> Suggested:
          </span>
          {suggestedPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSendMessage(prompt)}
              className="px-3 py-1 rounded-full bg-white hover:bg-[#F9F8F4] text-[#1A1A1A] text-xs font-semibold whitespace-nowrap border border-[#1A1A1A]/15 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="p-3 sm:p-4 bg-white border-t border-[#1A1A1A]/10 flex items-center gap-2 sm:gap-3">
          <input
            type="text"
            id="ask-ai-input-field"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            placeholder="Ask about cat breeds, care, or behaviour..."
            className="min-w-0 flex-1 bg-[#EFEEE8] border border-[#1A1A1A]/15 rounded-xl px-3 sm:px-4 py-3 text-[#1A1A1A] placeholder-[#1A1A1A]/40 text-xs sm:text-sm focus:outline-none focus:border-[#1A1A1A]"
          />

          <button
            id="send-ai-message-btn"
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isLoading}
            className="px-3 sm:px-5 py-3 rounded-xl bg-[#1A1A1A] hover:bg-[#1A1A1A]/80 text-white font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 shadow-md"
          >
            <span className="hidden sm:inline">Transmit</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
