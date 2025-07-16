import React from 'react';
import { useTranslation } from 'react-i18next';
import { HiOutlineEye } from 'react-icons/hi2';
import './Capacity.css';

interface CapacitySummaryCardProps {
  maxCapacity: number;
  occupancySail: number; // תפוסה מהשייט
  occupancyActivity: number; // תפוסה מהפעילות
}

const CapacitySummaryCard: React.FC<CapacitySummaryCardProps> = ({
  maxCapacity,
  occupancySail,
  occupancyActivity,
}) => {
  const { t } = useTranslation();

  const validatedMaxCapacity = Math.max(0, Math.floor(maxCapacity || 0));

  const validatedOccupancySail = Math.max(0, Math.floor(occupancySail || 0));
  const validatedOccupancyActivity = Math.max(0, Math.floor(occupancyActivity || 0));
  const totalCurrentOccupancy = validatedOccupancySail + validatedOccupancyActivity;

  const availableSpots = Math.max(0, validatedMaxCapacity - totalCurrentOccupancy);

  const occupancyPercentage = validatedMaxCapacity > 0
    ? Math.min(100, (totalCurrentOccupancy / validatedMaxCapacity) * 100)
    : 0;

  return (
    <div className="capacity-summary-card">
      <div className="card-header">
        <div className="card-title-group">
          <HiOutlineEye className="eye-icon" />
          <h2 className="card-title">{t('capacitySummary.cardTitle')}</h2>
        </div>
      </div>

      <div className="metrics-container">
        {/* מדד: קיבולת מירבית */}
        <div className="metric-item">
          <div className="metric-label">{t('capacitySummary.maxCapacity')}</div>
          <div className="metric-value dark-blue">{validatedMaxCapacity}</div>
        </div>

        {/* מדד: תפוסה נוכחית */}
        <div className="metric-item">
          <div className="metric-label">{t('capacitySummary.currentOccupancy')}</div>
          <div className="metric-value blue">{totalCurrentOccupancy}</div>
        </div>

        {/* מדד: מקומות פנויים */}
        <div className="metric-item">
          <div className="metric-label">{t('capacitySummary.availableSpots')}</div>
          <div className="metric-value green">{availableSpots}</div>
          <div className="metric-subtitle">
            {`${validatedOccupancySail} ${t('capacitySummary.sail', 'שיט')} ${validatedOccupancyActivity} ${t('capacitySummary.activity', 'פעילות')}`}
          </div>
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