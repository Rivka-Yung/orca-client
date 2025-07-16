import React from 'react';
import { useTranslation } from 'react-i18next'; // ייבוא Hook לתרגום
import './Capacity.css';

interface CapacitySummaryCardProps {
  maxCapacity: number;
  currentOccupancy: number;
}

const CapacitySummaryCard: React.FC<CapacitySummaryCardProps> = ({
  maxCapacity,
  currentOccupancy,
}) => {
  // אתחול Hook התרגום
  const { t } = useTranslation();

  // חישובים דינמיים
  const availableSpots = Math.max(0, maxCapacity - currentOccupancy);
  const occupancyPercentage = maxCapacity > 0 ? (currentOccupancy / maxCapacity) * 100 : 0;

  return (
    <div className="capacity-summary-card">
      <div className="card-header">
        {/* שימוש במפתח התרגום לכותרת */}
        <h2 className="card-title">{t('capacitySummary.cardTitle')}</h2>
        <span className="eye-icon">👁️</span>
      </div>
      
      {/* 
        במצב RTL, הסדר הוויזואלי הפוך מסדר הקוד.
        לכן, "קיבולת" שמופיע כאן ראשון - יוצג בצד ימין.
      */}
      <div className="metrics-container">
        {/* מדד: קיבולת מירבית (ימני ביותר) */}
        <div className="metric-item">
          <div className="metric-label">{t('capacitySummary.maxCapacity')}</div>
          <div className="metric-value dark-blue">{maxCapacity}</div>
        </div>
        
        {/* מדד: תפוסה נוכחית (אמצעי) */}
        <div className="metric-item">
          <div className="metric-label">{t('capacitySummary.currentOccupancy')}</div>
          <div className="metric-value blue">{currentOccupancy}</div>
        </div>

        {/* מדד: מקומות פנויים (שמאלי ביותר) */}
        <div className="metric-item">
          <div className="metric-label">{t('capacitySummary.availableSpots')}</div>
          <div className="metric-value green">{availableSpots}</div>
          {/* הטקסט "4 שיט 2 פעילות" מוטמע ישירות כפי שמופיע בתמונה */}
          <div className="metric-subtitle">4 שיט 2 פעילות</div>
        </div>
      </div>
      
      <div className="progress-container">
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${occupancyPercentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default CapacitySummaryCard;