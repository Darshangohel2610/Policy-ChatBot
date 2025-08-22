import { useState, useRef, useEffect } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { v4 as uuid } from 'uuid';
import type { ChatMessage } from '../types';
import MessageBubble from './MessageBubble';
import Composer from './Composer';
import { sendMessage } from '../api/client';

export default function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  const pushMessage = (msg: ChatMessage) => setMessages(prev => [...prev, msg]);

  const handleSend = async (text: string) => {
    const userMsg: ChatMessage = { id: uuid(), role: 'user', content: text };
    pushMessage(userMsg);
    setLoading(true);
    try {
      const reply = await sendMessage(text);
      // ensure reply has id; if backend didn't supply, generate
      const botMsg: ChatMessage = { id: reply.id || uuid(), role: 'bot', content: reply.content };
      pushMessage(botMsg);
    } catch (e: any) {
      pushMessage({ id: uuid(), role: 'bot', content: 'Error contacting server.' });
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <Box sx={{
      width: '100%',
      maxWidth: 1200,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      mx: 'auto',
      bgcolor: 'background.paper',
      borderRadius: 3,
      boxShadow: 3,
      overflow: 'hidden'
    }}>
      <Box ref={listRef} sx={{ flex: 1, overflowY: 'auto', p: 2, bgcolor: 'background.default' }}>
        {messages.map(m => <MessageBubble key={m.id} message={m} />)}
        {loading && (
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'flex-start', 
            mb: 1.5 
          }}>
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1, 
              px: 2, 
              py: 1.2, 
              borderRadius: 3, 
              bgcolor: '#ECECEC',
              boxShadow: 1 
            }}>
              <CircularProgress size={16} />
              <Typography variant="body2" color="text.secondary">
                Thinking...
              </Typography>
            </Box>
          </Box>
        )}
      </Box>
      <Composer onSend={handleSend} disabled={loading} />
    </Box>
  );
}
