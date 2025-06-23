import React from 'react';
import './NextSailCard.css';

type NextSail = {
  departureTime: string;
  activityType: string;
  requiresEscort: boolean;
  peopleCount: number;
};

type NextSailCardProps = {
  sail?: NextSail | null;
};

const NextSailCard: React.FC<NextSailCardProps> = ({ sail }) => {
  if (!sail) {
    return <div className="no-next-sail">אין שיוט קרוב לסירה זו</div>;
  }

  return (
    <div className="next-sail-info">
      <div><strong>שעת יציאה:</strong> {sail.departureTime}</div>
      <div><strong>סוג פעילות:</strong> {sail.activityType}</div>
      <div><strong>נדרש מלווה:</strong> {sail.requiresEscort ? 'כן' : 'לא'}</div>
      <div><strong>כמות אנשים:</strong> {sail.peopleCount}</div>
    </div>
  );
};

export default NextSailCard;
