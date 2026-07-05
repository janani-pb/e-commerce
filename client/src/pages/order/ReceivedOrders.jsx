import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetReceivedOrdersQuery, useUpdateOrderStatusMutation } from '../../features/api/apiSlice';
import EmptyState from '../../components/common/EmptyState';
import { formatPrice } from '../../utils/formatPrice';
import { ORDER_STATUS_COLORS } from '../../utils/constants';
import { Package, Check, Truck, PackageCheck, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ReceivedOrders() {
  const { t } = useTranslation('order');
  const [status, setStatus] = useState('');
  const { data, isLoading } = useGetReceivedOrdersQuery({ status, page: 1 });
  const [updateStatus] = useUpdateOrderStatusMutation();

  const handleUpdate = async (id, newStatus) => {
    try { await updateStatus({ id, status: newStatus }).unwrap(); toast.success(t('status_updated')); }
    catch (err) { toast.error(err?.data?.message || 'Failed'); }
  };

  return (
    <div className="py-4">
      <h1 className="text-xl font-display font-bold mb-4">{t('common:received_orders')}</h1>
      <div className="flex gap-2 overflow-x-auto chips-scroll mb-4">
        {['', 'pending', 'confirmed', 'dispatched', 'delivered'].map(s => (
          <button key={s} onClick={() => setStatus(s)} className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition ${status === s ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>
            {s ? t(s) : 'All'}
          </button>
        ))}
      </div>
      {isLoading ? <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="card h-32 animate-pulse bg-gray-100" />)}</div>
      : data?.orders?.length ? (
        <div className="space-y-3">
          {data.orders.map(order => (
            <div key={order._id} className="card p-4">
              <div className="flex items-start justify-between mb-2">
                <div><span className="text-xs text-gray-400">#{order._id.slice(-8).toUpperCase()}</span>
                  <p className="font-medium text-sm mt-0.5">{order.buyer?.shopName}</p></div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${ORDER_STATUS_COLORS[order.status]}`}>{t(order.status)}</span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{order.items?.map(i => `${i.title} x${i.quantity}`).join(', ')}</p>
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-primary">{formatPrice(order.totalAmount)}</span>
                <div className="flex gap-2">
                  {order.status === 'pending' && <>
                    <button onClick={() => handleUpdate(order._id, 'confirmed')} className="btn-primary text-sm py-2 px-3 flex items-center gap-1"><Check size={14} /> {t('confirm_order')}</button>
                    <button onClick={() => handleUpdate(order._id, 'rejected')} className="bg-red-500 text-white px-3 py-2 rounded-xl text-sm"><X size={14} /></button>
                  </>}
                  {order.status === 'confirmed' && <button onClick={() => handleUpdate(order._id, 'dispatched')} className="btn-primary text-sm py-2 px-3 flex items-center gap-1"><Truck size={14} /> {t('mark_dispatched')}</button>}
                  {order.status === 'dispatched' && <button onClick={() => handleUpdate(order._id, 'delivered')} className="btn-primary text-sm py-2 px-3 flex items-center gap-1"><PackageCheck size={14} /> {t('mark_delivered')}</button>}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : <EmptyState icon={Package} title={t('no_orders')} />}
    </div>
  );
}