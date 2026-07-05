import { useTranslation } from 'react-i18next';
import { useGetCategoriesQuery } from '../../features/api/apiSlice';

export default function CategoryChips({ selected, onSelect }) {
  const { i18n, t } = useTranslation();
  const { data: categories = [] } = useGetCategoriesQuery();
  const lang = i18n.language;

  return (
    <div className="flex gap-2 overflow-x-auto chips-scroll py-2 -mx-4 px-4">
      <button
        onClick={() => onSelect('')}
        className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          !selected ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-200'
        }`}
      >
        {t('all_categories')}
      </button>
      {categories.map((cat) => (
        <button
          key={cat._id}
          onClick={() => onSelect(cat.slug)}
          className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
            selected === cat.slug ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-200'
          }`}
        >
          {cat.icon} {cat.name?.[lang] || cat.name?.en}
        </button>
      ))}
    </div>
  );
}
