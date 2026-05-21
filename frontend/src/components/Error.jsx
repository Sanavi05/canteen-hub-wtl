import React from 'react';

const Error = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
      <div className="flex justify-between items-center">
        <span>{message}</span>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-red-700 font-bold text-xl"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default Error;
