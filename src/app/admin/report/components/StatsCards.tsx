'use client';

import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import { StatsCardData } from '@/src/types/admin/report/report';

interface StatsCardsProps {
  cards: StatsCardData[];
  formatCurrency: (amount: number) => string;
}

export default function StatsCards({ cards, formatCurrency }: StatsCardsProps) {
  const formatValue = (card: StatsCardData) => {
    if (card.prefix === '$') {
      return formatCurrency(Number(card.value));
    }
    return Number(card.value).toLocaleString('fa-IR');
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" dir="rtl">

      {cards.map((card) => (
        <div
          key={card.id}
          className="bg-white rounded-xl shadow-sm p-5"
        >
          <div className="flex items-center justify-between">

            {/* Text */}
            <div>
              <p className="text-sm text-gray-500">
                {card.title}
              </p>

              <p className="text-2xl font-bold text-gray-800">
                {formatValue(card)}
              </p>
            </div>

            {/* Icon */}
            <div
              className={`w-10 h-10 ${card.bgColor} rounded-lg flex items-center justify-center`}
            >
              <card.icon className={`w-5 h-5 ${card.iconColor}`} />
            </div>
          </div>

          {/* Change */}
          {card.change !== undefined && (
            <div className="mt-3 flex items-center gap-1 text-sm">

              {card.change > 0 ? (
                <FiTrendingUp className="text-success-500" />
              ) : (
                <FiTrendingDown className="text-error-500" />
              )}

              <span
                className={
                  card.change > 0
                    ? 'text-success-600'
                    : 'text-error-600'
                }
              >
                {Math.abs(card.change).toLocaleString('fa-IR')}٪
              </span>

              <span className="text-gray-400">
                نسبت به دوره قبل
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}