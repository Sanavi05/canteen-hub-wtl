import React from 'react';
import { getStatusColor, getStatusBadge } from '../utils/helpers';

const StatusBadge = ({ status }) => {
  const badge = getStatusBadge(status);
  const colorClasses = {
    green: 'bg-green-100 text-green-800',
    red: 'bg-red-100 text-red-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    blue: 'bg-blue-100 text-blue-800',
    gray: 'bg-gray-100 text-gray-800',
  };

  return (
    <span className={`badge ${colorClasses[badge.color]}`}>
      {badge.text}
    </span>
  );
};

export default StatusBadge;
