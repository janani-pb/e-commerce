import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetMessagesQuery } from '../../features/api/apiSlice';
import { useAuth } from '../../hooks/useAuth';
import { useSocket } from '../../hooks/useSocket';
import { Send, ArrowLeft } from 'lucide-react';

export default function ChatRoom() {
  const { id } = useParams();
  const { t } = useTranslation('chat');
  const { user } = useAuth();
  const socket = useSocket();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef(null);
  const { data: initialMessages = [] } = useGetMessagesQuery({ id });

  useEffect(() => { if (initialMessages.length) setMessages(initialMessages); }, [initialMessages]);

  useEffect(() => {
    if (!socket || !id) return;
    socket.emit('join_conversation', id);
    socket.on('new_message', (msg) => setMessages(prev => [...prev, msg]));
    socket.emit('mark_read', { conversationId: id });
    return () => { socket.emit('leave_conversation', id); socket.off('new_message'); };
  }, [socket, id]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!message.trim() || !socket) return;
    socket.emit('send_message', { conversationId: id, text: message.trim(), type: 'text' });
    setMessage('');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
        <Link to="/chat" className="p-1"><ArrowLeft size={20} /></Link>
        <h2 className="font-semibold text-sm">Chat</h2>
      </div>
      <div className="flex-1 overflow-y-auto py-3 space-y-2">
        {messages.map((msg, i) => {
          const isMe = msg.sender?._id === user?._id || msg.sender === user?._id;
          return (
            <div key={msg._id || i} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] px-3.5 py-2 rounded-2xl text-sm ${isMe ? 'bg-primary text-white rounded-br-md' : 'bg-gray-100 text-gray-800 rounded-bl-md'}`}>
                {msg.text}
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={handleSend} className="flex gap-2 pt-3 border-t border-gray-100">
        <input type="text" value={message} onChange={e => setMessage(e.target.value)} placeholder={t('type_message')} className="input-field flex-1 py-2.5 text-sm" />
        <button type="submit" disabled={!message.trim()} className="bg-primary text-white p-3 rounded-xl disabled:opacity-40"><Send size={18} /></button>
      </form>
    </div>
  );
}