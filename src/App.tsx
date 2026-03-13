import React, { useState, useEffect, useMemo } from 'react';
import { Box, IconButton, Typography, AppBar, Toolbar, CssBaseline, ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import Sidebar from './components/Sidebar/Sidebar';
import ChatContainer from './components/Chat/ChatContainer';
import ChatInput from './components/Chat/ChatInput';
import SettingsModal from './components/UI/SettingsModal';
import ProfileModal from './components/UI/ProfileModal';
import LoginScreen from './components/Auth/LoginScreen';
import { useChat } from './hooks/useChat';
import { useAuth } from './hooks/useAuth';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { cn } from './utils/cn';

function AppContent() {
  const { user, login, logout, updateUser, isAuthenticated } = useAuth();
  const { theme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const muiTheme = useMemo(() => {
    const mode = theme === 'system' 
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : theme;

    return createTheme({
      palette: {
        mode: mode as 'light' | 'dark',
        primary: {
          main: '#10a37f',
        },
      },
      typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      },
    });
  }, [theme]);
  
  const { 
    sessions, 
    currentSession, 
    createNewChat, 
    sendMessage, 
    isTyping, 
    setCurrentSessionId 
  } = useChat();

  // Create initial chat if none exists
  useEffect(() => {
    if (isAuthenticated && sessions.length === 0) {
      createNewChat();
    }
  }, [isAuthenticated, sessions.length]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogin = (name: string, email: string, password?: string) => {
    login({ id: Date.now().toString(), name, email });
  };

  if (!isAuthenticated) {
    return (
      <MuiThemeProvider theme={muiTheme}>
        <CssBaseline />
        <LoginScreen onLogin={handleLogin} />
      </MuiThemeProvider>
    );
  }

  return (
    <MuiThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Box className="flex h-screen bg-chat-bg overflow-hidden text-text-main">
        <Sidebar
          sessions={sessions}
          currentSessionId={currentSession?.id || null}
          onSelectSession={setCurrentSessionId}
          onNewChat={createNewChat}
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          onOpenProfile={() => setProfileOpen(true)}
          onOpenSettings={() => setSettingsOpen(true)}
          user={user}
          onLogout={logout}
        />

        <Box className="flex-1 flex flex-col relative">
          {/* Mobile Header */}
          <AppBar 
            position="static" 
            className={cn(
              "md:hidden border-b border-border-main shadow-none",
              theme === 'light' ? "bg-accent" : "bg-chat-bg"
            )}
          >
            <Toolbar className="flex justify-between">
              <IconButton
                color="inherit"
                edge="start"
                onClick={handleDrawerToggle}
                className={theme === 'light' ? "text-white" : "text-text-muted"}
              >
                <MenuIcon />
              </IconButton>
              <Typography variant="h6" className={cn("font-bold text-sm", theme === 'light' ? "text-white" : "text-text-main")}>
                {currentSession?.title || 'Kenns.Ai'}
              </Typography>
              <Box className="w-10" /> {/* Spacer */}
            </Toolbar>
          </AppBar>

          {/* Desktop Header (Subtle) */}
          <Box className="hidden md:flex items-center justify-between p-4 bg-chat-bg/80 backdrop-blur-sm z-10 border-b border-border-main">
            <Typography variant="subtitle2" className="font-bold text-text-muted ml-4">
              Kenns.Ai 2.0
            </Typography>
          </Box>

          <ChatContainer 
            messages={currentSession?.messages || []} 
            isTyping={isTyping} 
            onSendMessage={sendMessage}
          />

          <ChatInput 
            onSendMessage={sendMessage} 
            isTyping={isTyping} 
          />
        </Box>

        <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
        <ProfileModal 
          open={profileOpen} 
          onClose={() => setProfileOpen(false)} 
          user={user} 
          onUpdate={(name) => updateUser({ name })}
        />
      </Box>
    </MuiThemeProvider>
  );
}

import { SettingsProvider } from './context/SettingsContext';

export default function App() {
  return (
    <ThemeProvider>
      <SettingsProvider>
        <AppContent />
      </SettingsProvider>
    </ThemeProvider>
  );
}
