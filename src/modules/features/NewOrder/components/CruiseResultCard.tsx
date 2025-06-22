// src/modules/features/NewOrder/components/CruiseResultCard.tsx
import React from 'react';
import './CruiseResultCard.css';

// הגדרת סוגי הסטטוסים האפשריים
type CruiseStatus = 'exact' | 'before' | 'after';

// Props שהקומפוננטה מקבלת
interface CruiseResultCardProps {
  status: CruiseStatus;
  time: string;
  activityType: string;
  cruiseId: number;
  participants: number;
  populationType: string;
  isSelected: boolean;
  onSelect: () => void;
}

const statusMap = {
  exact: { label: 'מתאים בדיוק', className: 'tag-exact' },
  before: { label: 'חצי שעה לפני', className: 'tag-before' },
  after: { label: 'חצי שעה אחרי', className: 'tag-after' },
};

export const CruiseResultCard: React.FC<CruiseResultCardProps> = ({
  status,
  time,
  activityType,
  cruiseId,
  participants,
  populationType,
  isSelected,
  onSelect,
}) => {
  const statusInfo = statusMap[status];
  const cardClasses = `cruise-card ${isSelected ? 'selected' : ''}`;

  return (
    <div className={cardClasses} onClick={onSelect}>
      <div className={`status-tag ${statusInfo.className}`}>
        {statusInfo.label}
      </div>
      <div className="card-content">
        <p className="line-1"><strong>{activityType}</strong> - {time}</p>
        <p className="line-2">שיוט מספר: <strong>{cruiseId}</strong></p>
        <p className="line-3">{`כבר רשומים: ${participants} משתתפים (${populationType})`}</p>
      </div>
    </div>
  );
};