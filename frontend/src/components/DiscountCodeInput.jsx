import React, { useState } from 'react';

const DiscountCodeInput = ({ onApply, loading }) => {
  const [code, setCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.trim()) {
      onApply(code);
      setCode('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3 className="font-semibold text-gray-800 mb-4">Apply Discount Code</h3>
      <div className="flex gap-2">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="Enter discount code"
          className="input flex-1"
          disabled={loading}
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading || !code.trim()}
        >
          {loading ? 'Applying...' : 'Apply'}
        </button>
      </div>
    </form>
  );
};

export default DiscountCodeInput;
