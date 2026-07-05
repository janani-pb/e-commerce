import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetProductQuery } from '../../features/api/apiSlice';
import { useAuth } from '../../hooks/useAuth';
import { formatPrice } from '../../utils/formatPrice';
import RatingStars from '../../components/common/RatingStars';
import VerifiedBadge from '../../components/common/VerifiedBadge';
import { MapPin, MessageCircle, ShoppingCart, Eye, Package, Truck, Store } from 'lucide-react';

export default function ProductDetail() {
  const { slug } = useParams();
  const { t } = useTranslation('product');
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: product, isLoading } = useGetProductQuery(slug);

  if (isLoading) return <div className="animate-pulse space-y-4 py-4"><div className="h-64 bg-gray-200 rounded-2xl" /></div>;
  if (!product) return <div className="py-16 text-center text-gray-400">Product not found</div>;

  const seller = product.seller;
  const isOwnProduct = user?._id === seller?._id;

  return (
    <div className="py-4 space-y-4">
      <div className="flex gap-2 overflow-x-auto chips-scroll -mx-4 px-4">
        {product.images?.length ? product.images.map((img, i) => (
          <img key={i} src={img} alt="" className="w-72 h-56 object-cover rounded-2xl flex-shrink-0 bg-gray-100" />
        )) : <div className="w-full h-56 bg-gray-100 rounded-2xl flex items-center justify-center text-5xl">📦</div>}
      </div>
      <div>
        <h1 className="text-xl font-display font-bold">{product.title}</h1>
        <div className="mt-2">
          {product.priceType === 'contact' ? (
            <span className="text-lg text-secondary font-semibold">{t('common:contact_for_price')}</span>
          ) : (
            <span className="text-2xl font-display font-bold text-primary">
              {formatPrice(product.price)} <span className="text-sm font-normal text-gray-400">/ {product.unit}</span>
            </span>
          )}
        </div>
        <div className="flex gap-4 text-sm text-gray-500 mt-2">
          <span>{t('common:moq')}: {product.minimumOrderQty} {product.unit}</span>
          <span className="flex items-center gap-1"><Eye size={14} />{product.views}</span>
        </div>
      </div>
      {product.description && <p className="text-gray-600 text-sm">{product.description}</p>}
      {product.specifications?.length > 0 && (
        <div className="card p-4">
          <h3 className="font-display font-semibold text-sm mb-3">{t('specifications')}</h3>
          {product.specifications.map((s, i) => (
            <div key={i} className="flex justify-between text-sm py-1"><span className="text-gray-500">{s.key}</span><span className="font-medium">{s.value}</span></div>
          ))}
        </div>
      )}
      <Link to={`/shop/${seller?.shopSlug}`} className="card p-4 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center">
          <Store size={24} className="text-primary" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-sm">{seller?.shopName}</span>
            {seller?.isVerified && <VerifiedBadge />}
          </div>
          <RatingStars rating={seller?.averageRating || 0} count={seller?.totalReviews} size={12} />
        </div>
      </Link>
      {!isOwnProduct && (
        <div className="flex gap-3 pb-4">
          <button onClick={() => navigate(`/chat?seller=${seller?._id}`)} className="btn-secondary flex-1 flex items-center justify-center gap-2">
            <MessageCircle size={18} /> {t('common:chat_seller')}
          </button>
          <button onClick={() => navigate(`/place-order/${product._id}`)} className="btn-primary flex-1 flex items-center justify-center gap-2">
            <ShoppingCart size={18} /> {t('common:place_order')}
          </button>
        </div>
      )}
    </div>
  );
}