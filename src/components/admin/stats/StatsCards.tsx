// src/components/admin/stats/StatsCards.tsx
'use client';

interface StatCard {
  label: string;
  value: number | string;
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
  icon?: React.ReactNode;
}

interface StatsCardsProps {
  cards: StatCard[];
  columns?: 2 | 3 | 4 | 5;
}

const colorClasses = {
  primary: 'text-primary-600 bg-primary-50',
  success: 'text-success-600 bg-success-50',
  warning: 'text-yellow-600 bg-yellow-50',
  error: 'text-error-600 bg-error-50',
  info: 'text-blue-600 bg-blue-50',
};

const columnsClasses = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5',
};

export default function StatsCards({ cards, columns = 4 }: StatsCardsProps) {
  return (
    <div className={`grid gap-4 ${columnsClasses[columns]}`}>
      {cards.map((card, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">{card.label}</p>
              <p className="text-2xl font-bold text-gray-800">{card.value}</p>
            </div>
            {card.icon && (
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses[card.color || 'primary']}`}>
                {card.icon}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}