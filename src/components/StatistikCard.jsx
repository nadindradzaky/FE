import React from 'react';

const StatistikCard = ({ title, value, icon: Icon, color, gradient }) => (
  <div className={`p-6 rounded-2xl glass transition-all duration-300 group`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <h3 className="text-3xl font-bold mt-1 text-gray-800">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${gradient} text-white group-hover:scale-110 transition-transform`}>
        <Icon size={24} />
      </div>
    </div>
  </div>
);

export default StatistikCard;
