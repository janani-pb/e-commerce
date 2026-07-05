import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSearchProductsQuery } from '../../features/api/apiSlice';
import ProductCard from '../../components/common/ProductCard';
import SearchBar from '../../components/common/SearchBar';
import CategoryChips from '../../components/common/CategoryChips';
import EmptyState from '../../components/common/EmptyState';
import { Search } from 'lucide-react';

export default function Explore() {
  const { t } = useTranslation('feed');
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [category, setCategory] = useState('');
  const { data, isLoading } = useSearchProductsQuery({ q, category, page: 1 }, { skip: !q && !category });

  return (
    <div className="py-4 space-y-4">
      <SearchBar />
      <CategoryChips selected={category} onSelect={setCategory} />
      {isLoading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="card h-28 animate-pulse bg-gray-100" />)}</div>
      ) : data?.products?.length ? (
        <div className="space-y-3">{data.products.map(p => <ProductCard key={p._id} product={p} />)}</div>
      ) : (q || category) ? (
        <EmptyState icon={Search} title={t('common:no_results')} />
      ) : (
        <EmptyState icon={Search} title={t('all_products')} description="Search or select a category" />
      )}
    </div>
  );
}