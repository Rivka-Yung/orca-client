import React from 'react';
import NextSailCard from './NextSailCard';
import './BoatCard.css'; // אם תצטרך סטייל נפרד

type NextSail = {
  departureTime: string;
  activityType: string;
  requiresEscort: boolean;
  peopleCount: number;
};

type NextSailToggleProps = {
  show: boolean;
  onToggle: () => void;
  nextSail?: NextSail | null;
};

const NextSailToggle: React.FC<NextSailToggleProps> = ({ show, onToggle, nextSail }) => {
  return (
    <div className="toggle-next-sail-wrapper">
      <button className="toggle-next-sail-btn" onClick={onToggle}>
        {show ? 'סגור שיוט הבא' : 'לצפייה בשיוט הבא'}
      </button>

      {show && <NextSailCard sail={nextSail} />}
    </div>
  );
};

export default NextSailToggle;
