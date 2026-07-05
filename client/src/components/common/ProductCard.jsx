import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { MapPin, Eye, Clock } from 'lucide-react';
import { formatPrice, timeAgo } from '../../utils/formatPrice';
import VerifiedBadge from './VerifiedBadge';

export default function ProductCard({ product }) {
  const { t } = useTranslation();
  const seller = product.seller;

  return (
    <Link to={`/product/${product.slug}`} className="card p-3 flex gap-3 active:scale-[0.99] transition-transform">
      <div className="w-28 h-28 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-3xl">📦</div>
        )}
      </div>
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-sm line-clamp-2 leading-tight">{product.title}</h3>
          {product.isNewArrival && (
            <span className="badge-new flex-shrink-0 text-[10px]">{t('new_arrival')}</span>
          )}
        </div>
        <div className="mt-1">
          {product.priceType === 'contact' ? (
            <span className="text-sm text-secondary font-medium">{t('contact_for_price')}</span>
          ) : (
            <span className="text-lg font-display font-bold text-primary">
              {formatPrice(product.price, product.priceType)}
              <span className="text-xs font-normal text-gray-400 ml-1">/{product.unit}</span>
            </span>
          )}
          {product.priceType === 'negotiable' && (
            <span className="text-[10px] ml-1 text-secondary">{t('negotiable')}</span>
          )}
        </div>
        <p className="text-xs text-gray-400 mt-0.5">{t('moq')}: {product.minimumOrderQty} {product.unit}</p>
        <div className="mt-auto flex items-center justify-between pt-1.5">
          <div className="flex items-center gap-1 text-xs text-gray-500 min-w-0">
            {seller?.isVerified && <VerifiedBadge size={12} />}
            <span className="truncate">{seller?.shopName}</span>
            {seller?.address?.city && (
              <>
                <MapPin size={10} className="flex-shrink-0 ml-1" />
                <span className="truncate">{seller.address.city}</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-1 text-[10px] text-gray-400 flex-shrink-0">
            <Clock size={10} />
            {timeAgo(product.createdAt)}
          </div>
        </div>
      </div>
    </Link>
  );
}
