import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useGetMyOrdersQuery } from '../../features/api/apiSlice';
import OrderStatusStepper from '../../components/common/OrderStatusStepper';
import EmptyState from '../../components/common/EmptyState';
import { formatPrice } from '../../utils/formatPrice';
import { ORDER_STATUS_COLORS } from '../../utils/constants';
import { ShoppingBag } from 'lucide-react';

export default function MyOrders() {
  const { t } = useTranslation('order');
  const [status, setStatus] = useState('');
  const { data, isLoading } = useGetMyOrdersQuery({ status, page: 1 });

  return (
    <div className="py-4">
      <h1 className="text-xl font-display font-bold mb-4">{t('common:my_orders')}</h1>
      <div className="flex gap-2 overflow-x-auto chips-scroll mb-4">
        {['', 'pending', 'confirmed', 'dispatched', 'delivered', 'cancelled'].map(s => (
          <button key={s} onClick={() => setStatus(s)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition ${status === s ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>
            {s ? t(s) : 'All'}
          </button>
        ))}
      </div>
      {isLoading ? <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="card h-28 animate-pulse bg-gray-100" />)}</div>
      : data?.orders?.length ? (
        <div className="space-y-3">
          {data.orders.map(order => (
            <Link to={`/orders/${order._id}`} key={order._id} className="card p-4 block">
              <div className="flex items-start justify-between mb-2">
                <div><span className="text-xs text-gray-400">#{order._id.slice(-8).toUpperCase()}</span>
                  <p className="font-medium text-sm mt-0.5">{order.seller?.shopName}</p></div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${ORDER_STATUS_COLORS[order.status]}`}>{t(order.status)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">{order.items?.length} item(s)</span>
                <span className="font-display font-bold text-primary">{formatPrice(order.totalAmount)}</span>
              </div>
              <div className="mt-3"><OrderStatusStepper status={order.status} /></div>
            </Link>
          ))}
        </div>
      ) : <EmptyState icon={ShoppingBag} title={t('no_orders')} />}
    </div>
  );
}