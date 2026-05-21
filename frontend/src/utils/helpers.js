export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(price);
};

export const getStatusColor = (status) => {
  const colors = {
    Active: 'badge-success',
    Used: 'badge-danger',
    Expired: 'badge-warning',
    pending: 'badge-warning',
    confirmed: 'badge-info',
    ready: 'badge-success',
    completed: 'badge-success',
    cancelled: 'badge-danger',
  };
  return colors[status] || 'badge-info';
};

export const getStatusBadge = (status) => {
  const badges = {
    Active: { text: 'Active', color: 'green' },
    Used: { text: 'Used', color: 'red' },
    Expired: { text: 'Expired', color: 'gray' },
    pending: { text: 'Pending', color: 'yellow' },
    confirmed: { text: 'Confirmed', color: 'blue' },
    ready: { text: 'Ready', color: 'green' },
    completed: { text: 'Completed', color: 'green' },
    cancelled: { text: 'Cancelled', color: 'red' },
  };
  return badges[status] || { text: status, color: 'gray' };
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const calculateDiscount = (originalPrice, finalPrice) => {
  return originalPrice - finalPrice;
};

export const calculateDiscountPercentage = (originalPrice, finalPrice) => {
  if (originalPrice === 0) return 0;
  return Math.round(((originalPrice - finalPrice) / originalPrice) * 100);
};
