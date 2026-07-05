export const API_URL = import.meta.env.VITE_API_URL || '';

export const UNITS = [
  { value: 'piece', label: { en: 'Piece', ta: 'பீஸ்', hi: 'पीस' } },
  { value: 'kg', label: { en: 'Kg', ta: 'கிலோ', hi: 'किलो' } },
  { value: 'dozen', label: { en: 'Dozen', ta: 'டஜன்', hi: 'दर्जन' } },
  { value: 'box', label: { en: 'Box', ta: 'பெட்டி', hi: 'बॉक्स' } },
  { value: 'meter', label: { en: 'Meter', ta: 'மீட்டர்', hi: 'मीटर' } },
  { value: 'liter', label: { en: 'Liter', ta: 'லிட்டர்', hi: 'लीटर' } },
  { value: 'quintal', label: { en: 'Quintal', ta: 'குவிண்டால்', hi: 'क्विंटल' } },
  { value: 'ton', label: { en: 'Ton', ta: 'டன்', hi: 'टन' } },
  { value: 'set', label: { en: 'Set', ta: 'செட்', hi: 'सेट' } },
  { value: 'pair', label: { en: 'Pair', ta: 'ஜோடி', hi: 'जोड़ी' } },
];

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

export const ORDER_STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  dispatched: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-gray-100 text-gray-800',
  rejected: 'bg-red-100 text-red-800',
};
