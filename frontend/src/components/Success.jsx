import React from 'react';

const Success = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4">
      <div className="flex justify-between items-center">
        <span>{message}</span>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-green-700 font-bold text-xl"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default Success;
