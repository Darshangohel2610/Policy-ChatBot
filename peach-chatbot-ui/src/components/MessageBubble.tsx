import { Box, Typography, useTheme } from '@mui/material';
import type { ChatMessage } from '../types';

interface Props { message: ChatMessage }

export default function MessageBubble({ message }: Props) {
  const theme = useTheme();
  const isUser = message.role === 'user';
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        mb: 2,
        px: isUser ? 0 : 1,
      }}
    >
      <Box
        sx={{
          maxWidth: '75%',
          px: 2.5,
          py: 1.5,
          borderRadius: isUser ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
          bgcolor: isUser ? theme.palette.primary.main : '#F5F5F5',
          color: isUser ? '#fff' : theme.palette.text.primary,
          boxShadow: isUser ? 2 : 1,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          ml: isUser ? 'auto' : 0,
          mr: isUser ? 0 : 'auto',
        }}
      >
        <Typography variant="body2" sx={{ lineHeight: 1.4 }}>{message.content}</Typography>
      </Box>
    </Box>
  );
}
