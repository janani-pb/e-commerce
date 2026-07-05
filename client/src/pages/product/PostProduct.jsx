import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCreateProductMutation, useGetCategoriesQuery } from '../../features/api/apiSlice';
import { UNITS } from '../../utils/constants';
import { ImagePlus, Trash2, Send } from 'lucide-react';
import toast from 'react-hot-toast';

export default function PostProduct() {
  const { t, i18n } = useTranslation('product');
  const navigate = useNavigate();
  const [createProduct, { isLoading }] = useCreateProductMutation();
  const { data: categories = [] } = useGetCategoriesQuery();
  const lang = i18n.language;
  const [form, setForm] = useState({
    title: '', description: '', category: '', price: '', priceType: 'fixed',
    unit: 'piece', minimumOrderQty: '1', availableStock: '',
    deliveryOptions: { pickup: true, courier: false, transport: false },
  });
  const [images, setImages] = useState([]);
  const update = (field, value) => setForm({ ...form, [field]: value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      formData.append(k, typeof v === 'object' ? JSON.stringify(v) : v);
    });
    images.forEach(img => formData.append('images', img));
    try {
      await createProduct(formData).unwrap();
      toast.success(t('post_product') + ' ✓');
      navigate('/');
    } catch (err) { toast.error(err?.data?.message || 'Failed'); }
  };

  return (
    <div className="py-4">
      <h1 className="text-xl font-display font-bold mb-4">{t('common:post_arrival')}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">{t('add_images')}</label>
          <div className="flex gap-2 flex-wrap">
            {images.map((img, i) => (
              <div key={i} className="w-20 h-20 rounded-xl overflow-hidden relative bg-gray-100">
                <img src={URL.createObjectURL(img)} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5"><Trash2 size={12} /></button>
              </div>
            ))}
            {images.length < 5 && (
              <label className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-primary">
                <ImagePlus size={24} className="text-gray-400" />
                <input type="file" accept="image/*" multiple className="hidden" onChange={e => setImages([...images, ...Array.from(e.target.files).slice(0, 5 - images.length)])} />
              </label>
            )}
          </div>
        </div>
        <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('add_title')}</label>
          <input required className="input-field" value={form.title} onChange={e => update('title', e.target.value)} /></div>
        <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('common:all_categories')}</label>
          <select required className="input-field" value={form.category} onChange={e => update('category', e.target.value)}>
            <option value="">--</option>
            {categories.map(c => <option key={c._id} value={c.slug}>{c.icon} {c.name?.[lang] || c.name?.en}</option>)}
          </select></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('add_price')}</label>
            <input type="number" className="input-field" value={form.price} onChange={e => update('price', e.target.value)} /></div>
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">Type</label>
            <select className="input-field" value={form.priceType} onChange={e => update('priceType', e.target.value)}>
              <option value="fixed">{t('common:fixed')}</option><option value="negotiable">{t('common:negotiable')}</option><option value="contact">{t('common:contact_for_price')}</option>
            </select></div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('add_unit')}</label>
            <select className="input-field" value={form.unit} onChange={e => update('unit', e.target.value)}>
              {UNITS.map(u => <option key={u.value} value={u.value}>{u.label[lang] || u.label.en}</option>)}
            </select></div>
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('add_moq')}</label>
            <input type="number" min="1" className="input-field" value={form.minimumOrderQty} onChange={e => update('minimumOrderQty', e.target.value)} /></div>
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('add_stock')}</label>
            <input type="number" className="input-field" value={form.availableStock} onChange={e => update('availableStock', e.target.value)} /></div>
        </div>
        <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('add_description')}</label>
          <textarea className="input-field h-24 resize-none" value={form.description} onChange={e => update('description', e.target.value)} /></div>
        <button type="submit" disabled={isLoading} className="btn-primary w-full flex items-center justify-center gap-2">
          <Send size={18} /> {isLoading ? '...' : t('post_product')}
        </button>
      </form>
    </div>
  );
}