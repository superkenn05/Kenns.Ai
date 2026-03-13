import React, { useState } from 'react';
import { 
  Box, 
  Button, 
  Typography, 
  TextField, 
  Paper, 
  Avatar,
  Container,
  Divider
} from '@mui/material';
import { Psychology as BrainIcon, Mail as MailIcon, Facebook as FacebookIcon, Google as GoogleIcon, Cookie as CookieIcon } from '@mui/icons-material';

interface LoginScreenProps {
  onLogin: (name: string, email: string, password?: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && password) {
      onLogin(name, email, password);
    }
  };

  return (
    <Box className="min-h-screen flex items-center justify-center bg-chat-bg p-6 transition-colors duration-200">
      <Container maxWidth="xs">
        <Paper 
          className="bg-sidebar-bg text-text-main p-10 rounded-3xl border border-border-main shadow-2xl"
          sx={{ my: 4 }}
        >
          <Box className="flex flex-col items-center mb-10">
            <Avatar sx={{ width: 72, height: 72, mb: 3 }} className="bg-accent text-white">
              <BrainIcon fontSize="large" />
            </Avatar>
            <Typography variant="h4" className="font-bold tracking-tight">Welcome back</Typography>
            <Typography variant="body2" className="text-text-muted mt-3 text-center">
              Sign in to continue to Kenns.Ai
            </Typography>
          </Box>

          <form onSubmit={handleSubmit}>
            <Box sx={{ mb: 4 }}>
              <TextField
                fullWidth
                label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                variant="outlined"
                required
                sx={{ 
                  '& .MuiOutlinedInput-root': { color: 'inherit', '& fieldset': { borderColor: 'var(--border-main)' } },
                  '& .MuiInputLabel-root': { color: 'var(--text-muted)' }
                }}
              />
            </Box>
            <Box sx={{ mb: 4 }}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                variant="outlined"
                required
                sx={{ 
                  '& .MuiOutlinedInput-root': { color: 'inherit', '& fieldset': { borderColor: 'var(--border-main)' } },
                  '& .MuiInputLabel-root': { color: 'var(--text-muted)' }
                }}
              />
            </Box>
            <Box sx={{ mb: 5 }}>
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                variant="outlined"
                required
                sx={{ 
                  '& .MuiOutlinedInput-root': { color: 'inherit', '& fieldset': { borderColor: 'var(--border-main)' } },
                  '& .MuiInputLabel-root': { color: 'var(--text-muted)' }
                }}
              />
            </Box>
            <Button
              fullWidth
              type="submit"
              variant="contained"
              className="bg-accent hover:bg-accent/90 py-4 rounded-2xl font-bold"
              sx={{ mt: 2, textTransform: 'none', fontSize: '1rem' }}
            >
              Continue
            </Button>
          </form>

          <Box className="my-8 flex items-center gap-4">
            <Divider className="flex-1 bg-border-main" />
            <Typography variant="caption" className="text-text-muted font-medium">OR</Typography>
            <Divider className="flex-1 bg-border-main" />
          </Box>

          <Box className="flex flex-col gap-3">
            <Button
              fullWidth
              variant="outlined"
              startIcon={<GoogleIcon />}
              className="border-border-main text-text-main hover:bg-white/5 py-3 rounded-2xl font-medium"
              sx={{ textTransform: 'none' }}
              onClick={() => onLogin('Google User', 'google@example.com')}
            >
              Continue with Google
            </Button>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FacebookIcon />}
              className="border-border-main text-text-main hover:bg-white/5 py-3 rounded-2xl font-medium"
              sx={{ textTransform: 'none' }}
              onClick={() => onLogin('Facebook User', 'facebook@example.com')}
            >
              Continue with Facebook
            </Button>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<MailIcon />}
              className="border-border-main text-text-main hover:bg-white/5 py-3 rounded-2xl font-medium"
              sx={{ textTransform: 'none' }}
              onClick={() => onLogin('Email User', 'email@example.com')}
            >
              Continue with Email
            </Button>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<CookieIcon />}
              className="border-border-main text-text-main hover:bg-white/5 py-3 rounded-2xl font-medium"
              sx={{ textTransform: 'none' }}
              onClick={() => onLogin('Cookie User', 'cookie@example.com')}
            >
              Sign in with Cookies
            </Button>
          </Box>

          <Box className="mt-8 text-center">
            <Typography variant="caption" className="text-text-muted">
              By continuing, you agree to our Terms and Privacy Policy.
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default LoginScreen;
