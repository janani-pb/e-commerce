import { useTranslation } from 'react-i18next';
import { Check, Clock, Truck, Package, X } from 'lucide-react';

const steps = [
  { key: 'pending', icon: Clock },
  { key: 'confirmed', icon: Check },
  { key: 'dispatched', icon: Truck },
  { key: 'delivered', icon: Package },
];

export default function OrderStatusStepper({ status }) {
  const { t } = useTranslation('order');

  if (status === 'cancelled' || status === 'rejected') {
    return (
      <div className="flex items-center gap-2 text-red-500 font-medium">
        <X size={20} />
        <span>{t(status)}</span>
      </div>
    );
  }

  const currentIdx = steps.findIndex(s => s.key === status);

  return (
    <div className="flex items-center w-full">
      {steps.map((step, i) => {
        const Icon = step.icon;
        const isCompleted = i <= currentIdx;
        const isLast = i === steps.length - 1;
        return (
          <div key={step.key} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                isCompleted ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                <Icon size={16} />
              </div>
              <span className={`text-[10px] mt-1 ${isCompleted ? 'text-primary font-medium' : 'text-gray-400'}`}>
                {t(step.key)}
              </span>
            </div>
            {!isLast && (
              <div className={`flex-1 h-0.5 mx-1 ${i < currentIdx ? 'bg-primary' : 'bg-gray-200'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
