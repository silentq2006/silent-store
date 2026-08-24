export function generateOrderNumber() {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, '');
  const time = now.toTimeString().slice(0, 8).replace(/:/g, '');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `ORD-${date}-${time}-${random}`;
}

export function generateTicketNumber() {
  const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
  return `TKT-${random}`;
}

export function formatPrice(price, currency = 'EUR') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(price);
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateTime(date) {
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getSubscriptionExpiration(duration) {
  const now = new Date();
  const days = {
    '7_DAYS': 7,
    '30_DAYS': 30,
    '90_DAYS': 90,
    '180_DAYS': 180,
    '365_DAYS': 365,
  };
  
  if (duration === 'LIFETIME') {
    return new Date(now.getTime() + 100 * 365 * 24 * 60 * 60 * 1000); // 100 years
  }
  
  const numDays = days[duration] || 30;
  return new Date(now.getTime() + numDays * 24 * 60 * 60 * 1000);
}

export function getDurationLabel(duration) {
  const labels = {
    '7_DAYS': '7 Days',
    '30_DAYS': '30 Days',
    '90_DAYS': '90 Days',
    '180_DAYS': '180 Days',
    '365_DAYS': '365 Days',
    'LIFETIME': 'Lifetime',
    'CUSTOM': 'Custom',
  };
  return labels[duration] || duration;
}

export function getStatusColor(status) {
  const colors = {
    'PENDING': 'text-yellow-500 bg-yellow-500/10',
    'PAID': 'text-blue-500 bg-blue-500/10',
    'PROCESSING': 'text-purple-500 bg-purple-500/10',
    'COMPLETED': 'text-green-500 bg-green-500/10',
    'CANCELLED': 'text-red-500 bg-red-500/10',
    'REFUNDED': 'text-orange-500 bg-orange-500/10',
    'ACTIVE': 'text-green-500 bg-green-500/10',
    'EXPIRED': 'text-red-500 bg-red-500/10',
    'OPEN': 'text-blue-500 bg-blue-500/10',
    'IN_PROGRESS': 'text-purple-500 bg-purple-500/10',
    'RESOLVED': 'text-green-500 bg-green-500/10',
    'CLOSED': 'text-gray-500 bg-gray-500/10',
  };
  return colors[status] || 'text-gray-500 bg-gray-500/10';
}

export function getBadgeColor(badge) {
  const colors = {
    'DIGITAL': 'bg-primary-500/20 text-primary-400 border-primary-500/30',
    'INSTANT_DELIVERY': 'bg-green-500/20 text-green-400 border-green-500/30',
    'BEST_SELLER': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    'NEW': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    'SUBSCRIPTION': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    'SERVICE': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    'LIMITED': 'bg-red-500/20 text-red-400 border-red-500/30',
    'SALE': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  };
  return colors[badge] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
}

export function getBadgeLabel(badge) {
  const labels = {
    'DIGITAL': 'Digital',
    'INSTANT_DELIVERY': 'Instant Delivery',
    'BEST_SELLER': 'Best Seller',
    'NEW': 'New',
    'SUBSCRIPTION': 'Subscription',
    'SERVICE': 'Service',
    'LIMITED': 'Limited',
    'SALE': 'Sale',
  };
  return labels[badge] || badge;
}

export function getProductTypeLabel(type) {
  const labels = {
    'DIGITAL_DOWNLOAD': 'Digital Download',
    'DIGITAL_KEY': 'Digital Key',
    'SUBSCRIPTION': 'Subscription',
    'SERVICE': 'Service',
    'ACCOUNT': 'Account',
    'SERVER_SERVICE': 'Server Service',
    'MANUAL_DELIVERY': 'Manual Delivery',
  };
  return labels[type] || type;
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');
}
