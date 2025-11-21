import React from 'react';

const SummaryCard = ({ title, value, subtitle, isTotal }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
      <h3 className={`text-sm font-medium mb-3 ${isTotal ? 'text-blue-600' : 'text-gray-500'}`}>
        {title}
      </h3>
      <p className={`text-3xl font-bold mb-2 ${isTotal ? 'text-blue-700' : 'text-gray-900'}`}>
        {value}
      </p>
      <span className={`text-xs ${isTotal ? 'text-blue-500' : 'text-gray-400'}`}>
        {subtitle}
      </span>
    </div>
  );
};

export default SummaryCard;