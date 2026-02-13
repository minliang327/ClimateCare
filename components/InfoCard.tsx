
import React from 'react';

interface InfoCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon?: React.ReactNode;
}

export const InfoCard: React.FC<InfoCardProps> = ({ label, value, unit, icon }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
      <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-500 font-medium">{label}</p>
        <p className="text-2xl font-bold text-slate-800">
          {value}
          {unit && <span className="text-sm ml-1 font-normal text-slate-400">{unit}</span>}
        </p>
      </div>
    </div>
  );
};
