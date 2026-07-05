import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetFeedQuery } from '../../features/api/apiSlice';
import ProductCard from '../../components/common/ProductCard';
import CategoryChips from '../../components/common/CategoryChips';
import EmptyState from '../../components/common/EmptyState';
import { FeedSkeleton } from '../../components/common/LoadingSkeleton';
import { PackageOpen, RefreshCw } from 'lucide-react';

export default function Home() {
  const { t } = useTranslation('feed');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching, refetch } = useGetFeedQuery({ category, page, limit: 20 });

  if (isLoading) return <FeedSkeleton />;

  return (
    <div className="py-2">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-lg font-display font-bold text-gray-900">{t('new_arrivals')}</h1>
        <button onClick={refetch} className="p-2 rounded-full hover:bg-gray-100 transition">
          <RefreshCw size={16} className={`text-gray-400 ${isFetching ? 'animate-spin' : ''}`} />
        </button>
      </div>
      <CategoryChips selected={category} onSelect={(c) => { setCategory(c); setPage(1); }} />
      {data?.products?.length ? (
        <div className="space-y-3 mt-3">
          {data.products.map((product) => <ProductCard key={product._id} product={product} />)}
          {data.totalPages > 1 && (
            <div className="flex justify-center gap-2 py-4">
              {page > 1 && <button onClick={() => setPage(p => p - 1)} className="btn-secondary text-sm py-2 px-4">{t('common:back')}</button>}
              <span className="text-sm text-gray-400 self-center">{page}/{data.totalPages}</span>
              {page < data.totalPages && <button onClick={() => setPage(p => p + 1)} className="btn-primary text-sm py-2 px-4">{t('common:next')}</button>}
            </div>
          )}
        </div>
      ) : (
        <EmptyState icon={PackageOpen} title={t('empty_feed')} />
      )}
    </div>
  );
}