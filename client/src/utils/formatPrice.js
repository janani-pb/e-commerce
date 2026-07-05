export const formatPrice = (price, priceType) => {
  if (priceType === 'contact') return null; // Will show "Contact for Price"
  if (priceType === 'negotiable') {
    return '₹' + Number(price).toLocaleString('en-IN');
  }
  return '₹' + Number(price).toLocaleString('en-IN');
};

export const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  const intervals = [
    { label: 'y', seconds: 31536000 },
    { label: 'mo', seconds: 2592000 },
    { label: 'w', seconds: 604800 },
    { label: 'd', seconds: 86400 },
    { label: 'h', seconds: 3600 },
    { label: 'm', seconds: 60 },
  ];
  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) return count + interval.label;
  }
  return 'now';
};
