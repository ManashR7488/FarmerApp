import React from 'react';
import { AlertTriangle, Info, Sprout } from 'lucide-react';

const alerts = [
  {
    id: 1,
    type: 'warning', // red/orange
    title: 'Heavy Rain Alert',
    message: 'Heavy rainfall expected in next 24h. Protect seedlings.',
    icon: AlertTriangle,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-100'
  },
  {
    id: 2,
    type: 'info', // blue
    title: 'Pest Warning',
    message: 'Reports of aphids in nearby districts. Check your crops.',
    icon: Sprout,
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-100'
  },
  {
    id: 3,
    type: 'general', 
    title: 'Market Update',
    message: 'Tomato prices up by 15% in local mandi.',
    icon: Info,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100'
  }
];

const AlertsSection = ({ onAlertClick }) => {
  return (
    <div className="px-4 pb-24">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">Alerts & Updates</h3>
        <span className="text-xs text-farmer-green font-medium bg-green-100 px-2 py-1 rounded-full">3 New</span>
      </div>
      
      <div className="space-y-3">
        {alerts.map((alert) => (
          <div 
            key={alert.id} 
            onClick={() => onAlertClick && onAlertClick(alert)}
            className={`p-4 rounded-xl border ${alert.bg} ${alert.border} flex items-start gap-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow active:scale-[0.99]`}
          >
            <div className={`p-2 rounded-full bg-white/60 ${alert.color}`}>
              <alert.icon size={20} />
            </div>
            <div>
              <h4 className={`font-semibold text-sm ${alert.color} mb-1`}>{alert.title}</h4>
              <p className="text-xs text-gray-600 leading-relaxed">{alert.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertsSection;
