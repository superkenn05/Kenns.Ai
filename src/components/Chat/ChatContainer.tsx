import React, { useEffect, useRef } from 'react';
import { Box, Typography, Card, CardContent, Grid, Avatar } from '@mui/material';
import { Psychology as BrainIcon, Lightbulb as IdeaIcon, Code as CodeIcon, Translate as LangIcon } from '@mui/icons-material';
import MessageItem from './MessageItem';
import { Message } from '../../types';

interface ChatContainerProps {
  messages: Message[];
  isTyping: boolean;
  onSendMessage: (content: string) => void;
}

const ExamplePrompts = [
  { icon: <IdeaIcon className="text-yellow-500" />, text: 'Explain quantum physics in simple terms' },
  { icon: <CodeIcon className="text-blue-500" />, text: 'Write a Python script to scrape a website' },
  { icon: <LangIcon className="text-green-500" />, text: 'How do I say "Where is the library?" in Japanese?' },
  { icon: <BrainIcon className="text-purple-500" />, text: 'Give me some creative ideas for a 10-year-old\'s birthday' },
];

const ChatContainer: React.FC<ChatContainerProps> = ({ messages, isTyping, onSendMessage }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  if (messages.length === 0) {
    return (
      <Box className="flex-1 flex flex-col items-center justify-center p-4 max-w-3xl mx-auto w-full">
        <Box className="mb-8 text-center">
          <Avatar sx={{ width: 64, height: 64, mb: 2, mx: 'auto' }} className="bg-accent text-white">
            <BrainIcon fontSize="large" />
          </Avatar>
          <Typography variant="h4" className="font-bold mb-2">Kenns.Ai</Typography>
          <Typography variant="body1" className="text-text-muted">How can I help you today?</Typography>
        </Box>

        <Grid container spacing={2}>
          {ExamplePrompts.map((prompt, index) => (
            <Grid size={{ xs: 12, sm: 6 }} key={index}>
              <Card 
                onClick={() => onSendMessage(prompt.text)}
                className="bg-surface-hover border-border-main hover:bg-surface-active cursor-pointer transition-colors h-full"
              >
                <CardContent className="flex items-center gap-3 p-4">
                  {prompt.icon}
                  <Typography variant="body2" className="text-text-main/80">{prompt.text}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  return (
    <Box ref={scrollRef} className="flex-1 overflow-y-auto pt-8 pb-32">
      <Box className="max-w-3xl mx-auto w-full px-6">
        {messages.map((message) => (
          <Box key={message.id} className="mb-6">
            <MessageItem message={message} />
          </Box>
        ))}
        {isTyping && (
          <Box className="flex gap-4 p-5 rounded-2xl bg-message-ai mb-6 animate-pulse">
             <Avatar sx={{ width: 32, height: 32 }} className="bg-accent">
                <BrainIcon fontSize="small" />
              </Avatar>
              <Box className="flex-1">
                <Typography variant="body2" className="text-text-muted italic">Kenn is thinking...</Typography>
              </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ChatContainer;
