import React from 'react';
import { Box, Avatar, Typography, IconButton } from '@mui/material';
import { Psychology as BrainIcon, Person as PersonIcon, ContentCopy as CopyIcon } from '@mui/icons-material';
import ReactMarkdown from 'react-markdown';
import { Message } from '../../types';
import { cn } from '../../utils/cn';

interface MessageItemProps {
  message: Message;
}

const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isAi = message.role === 'ai';

  return (
    <Box 
      className={cn(
        "flex gap-5 p-5 rounded-2xl transition-all",
        isAi ? "bg-message-ai" : "bg-transparent"
      )}
    >
      <Avatar 
        sx={{ width: 36, height: 36 }} 
        className={cn(isAi ? "bg-accent text-white" : "bg-blue-600 text-white")}
      >
        {isAi ? <BrainIcon fontSize="small" /> : <PersonIcon fontSize="small" />}
      </Avatar>

      <Box className="flex-1 min-w-0">
        <Typography variant="subtitle2" className="font-bold mb-2 text-white">
          {isAi ? 'Kenns.Ai' : 'You'}
        </Typography>
        
        <div className="markdown-body text-text-main/90 leading-relaxed">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>

        {isAi && message.content && (
          <Box className="mt-3 flex gap-3">
            <IconButton 
              size="small" 
              className="hover:text-text-main/60"
              sx={{ color: 'var(--text-main)' }}
            >
              <CopyIcon fontSize="inherit" />
            </IconButton>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default MessageItem;
