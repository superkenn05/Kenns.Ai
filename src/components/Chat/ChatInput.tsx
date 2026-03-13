import React, { useState, useRef } from 'react';
import { Box, IconButton, Typography, Tooltip, Chip } from '@mui/material';
import { ArrowUpward as SendIcon, Stop as StopIcon, AttachFile as AttachIcon, Close as CloseIcon } from '@mui/icons-material';
import { cn } from '../../utils/cn';

interface ChatInputProps {
  onSendMessage: (content: string, attachment?: { data: string, mimeType: string }) => void;
  isTyping: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isTyping }) => {
  const [input, setInput] = useState('');
  const [attachment, setAttachment] = useState<{ data: string, mimeType: string, name: string } | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if ((input.trim() || attachment) && !isTyping) {
      onSendMessage(input, attachment ? { data: attachment.data, mimeType: attachment.mimeType } : undefined);
      setInput('');
      setAttachment(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        const data = base64.split(',')[1];
        setAttachment({
          data,
          mimeType: file.type,
          name: file.name
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Box className="fixed bottom-0 left-0 right-0 md:left-[260px] p-4 bg-gradient-to-t from-chat-bg via-chat-bg to-transparent">
      <Box className="max-w-3xl mx-auto relative">
        {attachment && (
          <Box className="mb-2 flex px-2">
            <Chip
              label={attachment.name}
              onDelete={() => setAttachment(null)}
              deleteIcon={<CloseIcon fontSize="small" className="text-text-muted" />}
              className="bg-surface-hover text-text-main border border-border-main"
            />
          </Box>
        )}
        <Box className="relative flex items-center bg-surface-hover border border-border-main rounded-2xl overflow-hidden focus-within:border-accent/50 transition-colors backdrop-blur-md">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*,application/pdf,text/*"
          />
          <IconButton 
            className="ml-2 hover:text-text-main/80"
            sx={{ color: 'var(--text-main)', p: 1 }}
            onClick={() => fileInputRef.current?.click()}
          >
            <AttachIcon />
          </IconButton>
          
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message Kenns.Ai..."
            className="flex-1 bg-transparent border-none outline-none text-text-main py-4 px-3 resize-none max-h-[200px] min-h-[56px] text-sm leading-relaxed"
            rows={1}
            style={{ height: 'auto' }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = 'auto';
              target.style.height = `${target.scrollHeight}px`;
            }}
          />

          <Box className="flex items-center pr-2">
            {isTyping ? (
              <Tooltip title="Stop generating">
                <IconButton 
                  className="bg-text-main hover:bg-text-main/90 p-2"
                  sx={{ color: 'var(--chat-bg)' }}
                >
                  <StopIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            ) : (
              <IconButton 
                onClick={handleSend}
                disabled={!input.trim() && !attachment}
                className={cn(
                  "p-1.5 transition-all rounded-lg",
                  (input.trim() || attachment) 
                    ? "bg-accent text-white shadow-sm" 
                    : "text-text-muted opacity-40"
                )}
                sx={{ 
                  backgroundColor: (input.trim() || attachment) ? 'var(--color-accent) !important' : 'transparent',
                  color: (input.trim() || attachment) ? 'white !important' : 'var(--text-muted)',
                  '&:hover': {
                    opacity: 0.8
                  },
                  '&.Mui-disabled': {
                    color: 'var(--text-muted)',
                    opacity: 0.3
                  }
                }}
              >
                <SendIcon sx={{ fontSize: 22 }} />
              </IconButton>
            )}
          </Box>
        </Box>
        <Typography variant="caption" className="block text-center mt-2 text-text-muted">
          Kenns.Ai can make mistakes. Check important info.
        </Typography>
      </Box>
    </Box>
  );
};

export default ChatInput;
