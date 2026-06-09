// src/components/admin/stats/StatsCards.tsx
'use client';

interface StatsCard {
  label: string;
  value: number | string;
  color?: string;
  prefix?: string;
}

interface StatsCardsProps {
  cards: StatsCard[];
}

export default function StatsCards({ cards }: StatsCardsProps) {
  const getColorClass = (color?: string) => {
    switch (color) {
      case 'success': return 'text-success-600';
      case 'error': return 'text-error-600';
      case 'warning': return 'text-yellow-600';
      case 'primary': return 'text-primary-600';
      default: return 'text-gray-800';
    }
  };

  const formatValue = (card: StatsCard) => {
    if (card.prefix) {
      return card.prefix + card.value.toLocaleString('en-US');
    }
    return card.value;
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {cards.map((card, index) => (
        <div key={index} className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-500">{card.label}</p>
          <p className={`text-2xl font-bold ${getColorClass(card.color)}`}>
            {formatValue(card)}
          </p>
        </div>
      ))}
    </div>
  );
}