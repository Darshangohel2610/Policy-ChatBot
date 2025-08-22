import axios from 'axios';
import type { ChatMessage } from '../types';

// Base URL can be overridden via Vite env var VITE_API_BASE_URL
const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({ baseURL });

export interface SendMessageResponse {
  message: ChatMessage; // the bot reply
}

// Sends a single user message to FastAPI backend and returns bot reply
export async function sendMessage(content: string): Promise<ChatMessage> {
  const endpoint = '/query'; // updated per provided FastAPI endpoint
  const res = await api.post(endpoint, { query: content });
  let replyText = '';
  const data: any = res.data;
  if (typeof data === 'string') replyText = data;
  else if (typeof data.response === 'string') replyText = data.response; // primary expected shape
  else if (typeof data.message === 'string') replyText = data.message;
  else if (data.answer) replyText = data.answer;
  else if (data.message && typeof data.message.content === 'string') replyText = data.message.content;
  else replyText = '[No response]';
  return { id: '', role: 'bot', content: replyText };
}

// (Optional) streaming / history variants can be added later if backend supports them.
