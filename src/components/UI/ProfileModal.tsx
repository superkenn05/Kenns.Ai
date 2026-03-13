import React, { useState, useEffect } from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button, 
  Typography, 
  Box, 
  Avatar,
  TextField,
  IconButton
} from '@mui/material';
import { Person as PersonIcon, PhotoCamera as CameraIcon } from '@mui/icons-material';
import { User } from '../../hooks/useAuth';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  onUpdate: (name: string) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ open, onClose, user, onUpdate }) => {
  const [name, setName] = useState(user?.name || '');

  useEffect(() => {
    if (user) {
      setName(user.name);
    }
  }, [user]);

  const handleUpdate = () => {
    if (name.trim()) {
      onUpdate(name);
      onClose();
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{
        className: "bg-sidebar-bg text-text-main border border-border-main rounded-3xl shadow-2xl"
      }}
    >
      <DialogTitle className="border-b border-border-main p-6 font-bold">User Profile</DialogTitle>
      <DialogContent className="py-10 px-8">
        <Box className="flex flex-col items-center">
          <Box className="relative mb-10">
            <Avatar sx={{ width: 120, height: 120 }} className="bg-accent text-5xl font-bold">
              {user?.name?.charAt(0) || 'U'}
            </Avatar>
            <IconButton 
              className="absolute bottom-0 right-0 bg-text-main text-chat-bg hover:bg-text-main/90 p-2 border-4 border-sidebar-bg"
              size="medium"
            >
              <CameraIcon fontSize="small" />
            </IconButton>
          </Box>

          <Box className="w-full">
            <Box sx={{ mb: 4 }}>
              <TextField
                fullWidth
                label="Display Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                variant="outlined"
                sx={{ 
                  '& .MuiOutlinedInput-root': { color: 'inherit', '& fieldset': { borderColor: 'var(--border-main)' } },
                  '& .MuiInputLabel-root': { color: 'var(--text-muted)' }
                }}
              />
            </Box>
            <Box sx={{ mb: 2 }}>
              <TextField
                fullWidth
                label="Email"
                defaultValue={user?.email}
                variant="outlined"
                disabled
                sx={{ 
                  '& .MuiOutlinedInput-root': { color: 'inherit', '& fieldset': { borderColor: 'var(--border-main)' } },
                  '& .MuiInputLabel-root': { color: 'var(--text-muted)' }
                }}
              />
            </Box>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions className="p-6 border-t border-border-main gap-3">
        <Button 
          onClick={onClose} 
          className="text-text-muted hover:bg-white/5 px-6 py-2 rounded-xl text-sm font-medium"
          sx={{ textTransform: 'none' }}
        >
          Cancel
        </Button>
        <Button 
          onClick={handleUpdate} 
          variant="contained" 
          className="bg-accent hover:bg-accent/90 px-8 py-2.5 rounded-xl font-bold"
          sx={{ textTransform: 'none' }}
        >
          Update Profile
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProfileModal;
