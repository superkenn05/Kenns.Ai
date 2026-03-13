import React from 'react';
import { 
  Box, 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  Button, 
  Typography,
  IconButton,
  Divider,
  Avatar
} from '@mui/material';
import { 
  Add as AddIcon, 
  ChatBubbleOutline as ChatIcon,
  Settings as SettingsIcon,
  Person as PersonIcon,
  Menu as MenuIcon
} from '@mui/icons-material';
import { ChatSession } from '../../types';
import { User } from '../../hooks/useAuth';

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  open: boolean;
  onClose: () => void;
  onOpenProfile: () => void;
  onOpenSettings: () => void;
  user: User | null;
  onLogout: () => void;
}

import { useSettings } from '../../context/SettingsContext';

const Sidebar: React.FC<SidebarProps> = ({ 
  sessions, 
  currentSessionId, 
  onSelectSession, 
  onNewChat,
  open,
  onClose,
  onOpenProfile,
  onOpenSettings,
  user,
  onLogout
}) => {
  const drawerWidth = 260;
  const { settings } = useSettings();

  const drawerContent = (
    <Box className="h-full flex flex-col bg-sidebar-bg text-text-main">
      <Box className="p-4">
        <Button
          fullWidth
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            onNewChat();
            if (window.innerWidth < 768) onClose();
          }}
          className="bg-accent hover:bg-accent/90 text-white normal-case justify-start py-3 px-4 rounded-lg shadow-none"
          sx={{ 
            color: 'white !important',
            '& .MuiButton-startIcon': { color: 'white' }
          }}
        >
          New Chat
        </Button>
      </Box>

      {settings.showChatHistory && (
        <Box className="flex-1 overflow-y-auto px-2">
          <Typography variant="caption" className="px-3 py-2 text-text-muted uppercase font-bold tracking-wider">
            Recent
          </Typography>
          <List>
            {sessions.map((session) => (
              <ListItem key={session.id} disablePadding className="mb-1">
                <ListItemButton
                  selected={currentSessionId === session.id}
                  onClick={() => {
                    onSelectSession(session.id);
                    if (window.innerWidth < 768) onClose();
                  }}
                  className={`rounded-lg hover:bg-surface-hover ${currentSessionId === session.id ? 'bg-surface-active' : ''}`}
                >
                  <ListItemIcon className="min-w-[40px]" sx={{ color: 'var(--text-main)' }}>
                    <ChatIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText 
                    primary={session.title} 
                    primaryTypographyProps={{ 
                      className: 'truncate text-sm text-text-main/90' 
                    }} 
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      )}

      {!settings.showChatHistory && <Box className="flex-1" />}

      <Divider className="bg-border-main" />

      <Box className="p-2">
        <ListItemButton 
          className="rounded-lg hover:bg-surface-hover"
          onClick={onOpenProfile}
        >
          <ListItemIcon className="min-w-[40px]">
            <Avatar sx={{ width: 24, height: 24, bgcolor: 'var(--color-accent)', color: 'white' }}>
              {user?.name?.charAt(0) || <PersonIcon fontSize="small" />}
            </Avatar>
          </ListItemIcon>
          <ListItemText 
            primary={user?.name || "User Profile"} 
            secondary={user?.email}
            primaryTypographyProps={{ className: 'text-sm font-bold' }} 
            secondaryTypographyProps={{ className: 'text-xs text-text-muted truncate' }}
          />
        </ListItemButton>
        <ListItemButton 
          className="rounded-lg hover:bg-surface-hover"
          onClick={onOpenSettings}
        >
          <ListItemIcon className="min-w-[40px]" sx={{ color: 'var(--text-main)' }}>
            <SettingsIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Settings" primaryTypographyProps={{ className: 'text-sm' }} />
        </ListItemButton>
        <ListItemButton 
          className="rounded-lg hover:bg-surface-hover text-red-500"
          onClick={onLogout}
        >
          <ListItemIcon className="min-w-[40px] text-red-500">
            <PersonIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Logout" primaryTypographyProps={{ className: 'text-sm' }} />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
        className="hidden md:block"
      >
        <Drawer
          variant="permanent"
          sx={{
            '& .MuiDrawer-paper': { 
              width: drawerWidth, 
              boxSizing: 'border-box',
              borderRight: '1px solid var(--border-main)',
              bgcolor: 'var(--sidebar-bg)',
              color: 'var(--text-main)'
            },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
