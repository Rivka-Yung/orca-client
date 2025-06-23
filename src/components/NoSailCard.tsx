// src/components/NoSailsCard/NoSailsCard.tsx
import React from 'react';
import './NoSailCard.css';

type NoSailCardProps = {
  boatName: string;
  gateNumber: string | number;
};

const NoSailCard: React.FC<NoSailCardProps> = ({ boatName, gateNumber }) => {
  return (
    <div className="no-sails-card">
      <div className="boat-card-header">
        <span className="boat-card-title">
          {boatName} (שער {gateNumber})
        </span>
      </div>
      <div className="no-sails-message">אין שיוטים קרובים לסירה זו</div>
    </div>
  );
};

export default NoSailCard;
