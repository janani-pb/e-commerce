import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetShopQuery, useGetShopProductsQuery } from '../../features/api/apiSlice';
import ProductCard from '../../components/common/ProductCard';
import RatingStars from '../../components/common/RatingStars';
import VerifiedBadge from '../../components/common/VerifiedBadge';
import { MapPin, Store, Package } from 'lucide-react';

export default function ShopProfile() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const { data: shop, isLoading } = useGetShopQuery(slug);
  const { data: productsData } = useGetShopProductsQuery({ shopId: shop?._id }, { skip: !shop });

  if (isLoading) return <div className="animate-pulse py-4 space-y-4"><div className="h-32 bg-gray-200 rounded-2xl" /></div>;
  if (!shop) return <div className="py-16 text-center text-gray-400">Shop not found</div>;

  return (
    <div className="py-4 space-y-4">
      <div className="card p-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center">
            <Store size={28} className="text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-display font-bold">{shop.shopName}</h1>
              {shop.isVerified && <VerifiedBadge size={18} />}
            </div>
            <RatingStars rating={shop.averageRating || 0} count={shop.totalReviews} size={14} />
            {shop.address?.city && <p className="text-sm text-gray-500 flex items-center gap-1 mt-1"><MapPin size={12} />{shop.address.city}, {shop.address.state}</p>}
          </div>
        </div>
        {shop.shopDescription && <p className="text-sm text-gray-600 mt-3">{shop.shopDescription}</p>}
      </div>
      <h3 className="font-display font-semibold flex items-center gap-2"><Package size={16} /> Products ({productsData?.total || 0})</h3>
      <div className="space-y-3">
        {productsData?.products?.map(p => <ProductCard key={p._id} product={{ ...p, seller: shop }} />)}
        {!productsData?.products?.length && <p className="text-center text-gray-400 py-8">No products yet</p>}
      </div>
    </div>
  );
}