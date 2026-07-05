import { useTranslation } from 'react-i18next';

export default function SavedSuppliers() {
  const { t } = useTranslation();
  return (
    <div className="py-4">
      <h1 className="text-xl font-display font-bold mb-4">Saved Suppliers</h1>
      <p className="text-gray-500">This page is under development.</p>
    </div>
  );
}
