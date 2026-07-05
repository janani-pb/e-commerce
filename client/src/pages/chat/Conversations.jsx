import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useGetConversationsQuery } from '../../features/api/apiSlice';
import { useAuth } from '../../hooks/useAuth';
import { timeAgo } from '../../utils/formatPrice';
import EmptyState from '../../components/common/EmptyState';
import { MessageCircle, Store } from 'lucide-react';

export default function Conversations() {
  const { t } = useTranslation('chat');
  const { user } = useAuth();
  const { data: conversations = [], isLoading } = useGetConversationsQuery();

  if (isLoading) return <div className="space-y-3 py-4">{[1,2,3].map(i => <div key={i} className="card h-16 animate-pulse bg-gray-100" />)}</div>;

  return (
    <div className="py-4">
      <h1 className="text-xl font-display font-bold mb-4">{t('conversations')}</h1>
      {conversations.length ? (
        <div className="space-y-2">
          {conversations.map(conv => {
            const other = conv.participants?.find(p => p._id !== user?._id);
            return (
              <Link to={`/chat/${conv._id}`} key={conv._id} className="card p-3.5 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                  <Store size={20} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm truncate">{other?.shopName || other?.name}</span>
                    <span className="text-[10px] text-gray-400">{timeAgo(conv.lastMessageAt)}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate mt-0.5">{conv.lastMessage || '...'}</p>
                </div>
                {conv.unread > 0 && <span className="bg-secondary text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">{conv.unread}</span>}
              </Link>
            );
          })}
        </div>
      ) : <EmptyState icon={MessageCircle} title={t('no_conversations')} />}
    </div>
  );
}