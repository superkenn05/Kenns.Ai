import React from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button, 
  Typography, 
  Box, 
  Switch, 
  FormControlLabel,
  Divider,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material';
import { Settings as SettingsIcon } from '@mui/icons-material';
import { useTheme } from '../../context/ThemeContext';
import { useSettings } from '../../context/SettingsContext';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ open, onClose }) => {
  const { theme, setTheme } = useTheme();
  const { settings, updateSettings } = useSettings();
  const [tempSettings, setTempSettings] = React.useState(settings);
  const [tempTheme, setTempTheme] = React.useState(theme);

  React.useEffect(() => {
    if (open) {
      setTempSettings(settings);
      setTempTheme(theme);
    }
  }, [open, settings, theme]);

  const handleSave = () => {
    updateSettings(tempSettings);
    setTheme(tempTheme);
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        className: "bg-sidebar-bg text-text-main border border-border-main rounded-2xl"
      }}
    >
      <DialogTitle className="flex items-center gap-2 border-b border-border-main">
        <SettingsIcon fontSize="small" />
        Settings
      </DialogTitle>
      <DialogContent className="py-6">
        <Box className="space-y-6">
          <Box>
            <Typography variant="subtitle2" className="text-text-muted mb-4 uppercase tracking-wider font-bold text-xs">
              General
            </Typography>
            <Box className="space-y-4">
              <Box className="flex items-center justify-between">
                <Typography variant="body2">Theme</Typography>
                <Select
                  size="small"
                  value={tempTheme}
                  onChange={(e) => setTempTheme(e.target.value as any)}
                  className="bg-surface-hover text-text-main border-border-main min-w-[120px]"
                  sx={{ 
                    color: 'inherit', 
                    '.MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border-main)' },
                    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border-main)' },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--color-accent)' }
                  }}
                >
                  <MenuItem value="dark">Dark</MenuItem>
                  <MenuItem value="light">Light</MenuItem>
                  <MenuItem value="system">System</MenuItem>
                </Select>
              </Box>
              <FormControlLabel
                control={
                  <Switch 
                    checked={tempSettings.showChatHistory} 
                    onChange={(e) => setTempSettings({ ...tempSettings, showChatHistory: e.target.checked })}
                    color="primary" 
                  />
                }
                label={<Typography variant="body2">Show chat history</Typography>}
                className="w-full justify-between flex-row-reverse ml-0"
              />
            </Box>
          </Box>

          <Divider className="bg-border-main" />

          <Box>
            <Typography variant="subtitle2" className="text-text-muted mb-4 uppercase tracking-wider font-bold text-xs">
              AI Configuration
            </Typography>
            <Box className="space-y-4">
              <Box className="flex items-center justify-between">
                <Typography variant="body2">Model</Typography>
                <Select
                  size="small"
                  value={tempSettings.model}
                  onChange={(e) => setTempSettings({ ...tempSettings, model: e.target.value })}
                  className="bg-white/5 text-text-main border-border-main min-w-[150px]"
                  sx={{ 
                    color: 'inherit', 
                    '.MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border-main)' } 
                  }}
                >
                  <MenuItem value="gemini-3.1-pro-preview">Gemini 3.1 Pro</MenuItem>
                  <MenuItem value="gemini-3-flash-preview">Gemini 3 Flash</MenuItem>
                  <MenuItem value="gemini-2.0-flash" disabled>Gemini 2.0 Flash (Legacy)</MenuItem>
                </Select>
              </Box>
            </Box>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions className="p-4 border-t border-border-main">
        <Button onClick={onClose} className="text-text-muted hover:bg-white/5">
          Cancel
        </Button>
        <Button onClick={handleSave} variant="contained" className="bg-accent hover:bg-accent/90">
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SettingsModal;
