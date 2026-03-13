import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Message, ChatSession } from '../types';

// Initialize AI lazily or inside the hook to ensure API key is available
const getAI = () => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

import { useSettings } from '../context/SettingsContext';

export function useChat() {
  const { settings } = useSettings();
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem('kenn_ai_sessions');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(() => {
    const saved = localStorage.getItem('kenn_ai_current_session_id');
    return saved || null;
  });
  const [isTyping, setIsTyping] = useState(false);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('kenn_ai_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    if (currentSessionId) {
      localStorage.setItem('kenn_ai_current_session_id', currentSessionId);
    }
  }, [currentSessionId]);

  const currentSession = sessions.find(s => s.id === currentSessionId);

  const createNewChat = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: Date.now(),
    };
    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
  };

  const sendMessage = async (content: string, attachment?: { data: string, mimeType: string }) => {
    if (!currentSessionId || (!content.trim() && !attachment)) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content || (attachment ? `[Attached File]` : ''),
      timestamp: Date.now(),
    };

    // Update session with user message
    setSessions(prev => prev.map(s => {
      if (s.id === currentSessionId) {
        const updatedMessages = [...s.messages, userMessage];
        const title = s.messages.length === 0 ? (content.slice(0, 30) || 'Attached File') + (content.length > 30 ? '...' : '') : s.title;
        return { ...s, messages: updatedMessages, title };
      }
      return s;
    }));

    setIsTyping(true);

    try {
      const ai = getAI();
      const parts: any[] = [{ text: content || 'Analyze this attachment' }];
      if (attachment) {
        parts.push({
          inlineData: {
            data: attachment.data,
            mimeType: attachment.mimeType
          }
        });
      }

      const response = await ai.models.generateContentStream({
        model: settings.model,
        contents: [{ role: 'user', parts }],
      });

      const aiMessageId = (Date.now() + 1).toString();
      let aiContent = '';

      // Add empty AI message first
      setSessions(prev => prev.map(s => {
        if (s.id === currentSessionId) {
          return {
            ...s,
            messages: [...s.messages, { id: aiMessageId, role: 'ai', content: '', timestamp: Date.now() }]
          };
        }
        return s;
      }));

      for await (const chunk of response) {
        const text = chunk.text;
        if (text) {
          aiContent += text;
          setSessions(prev => prev.map(s => {
            if (s.id === currentSessionId) {
              return {
                ...s,
                messages: s.messages.map(m => m.id === aiMessageId ? { ...m, content: aiContent } : m)
              };
            }
            return s;
          }));
        }
      }
    } catch (error) {
      console.error('Chat Error:', error);
      setSessions(prev => prev.map(s => {
        if (s.id === currentSessionId) {
          return {
            ...s,
            messages: [...s.messages, { id: Date.now().toString(), role: 'ai', content: 'Sorry, I encountered an error. Please try again.', timestamp: Date.now() }]
          };
        }
        return s;
      }));
    } finally {
      setIsTyping(false);
    }
  };

  return {
    sessions,
    currentSession,
    createNewChat,
    sendMessage,
    isTyping,
    setCurrentSessionId
  };
}
