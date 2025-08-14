import React from 'react';
import { useTranslation } from 'react-i18next';
import { HiOutlineEye } from 'react-icons/hi';
import { SailDetails as SailDetailsType } from './types';
import './Capacity.css';

interface DetailsProps {
  sailDetails: SailDetailsType;
}

const CapacitySummaryCard: React.FC<DetailsProps> = ({sailDetails}) => {
  const { t } = useTranslation();

  const occupancyPercentage = sailDetails.max_capacity > 0
    ? Math.min(100, (sailDetails.currently_occupied / sailDetails.max_capacity) * 100)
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
        <div className="metric-item">
          <div className="metric-label">{t('capacitySummary.maxCapacity')}</div>
          <div className="metric-value dark-blue">{sailDetails.max_capacity}</div>
        </div>

        <div className="metric-item">
          <div className="metric-label">{t('capacitySummary.currentOccupancy')}</div>
          <div className="metric-value blue">{sailDetails.currently_occupied}</div>
        </div>

        <div className="metric-item">
          <div className="metric-label">{t('capacitySummary.availableSpots')}</div>
          <div className="metric-value green">{sailDetails.available_places}</div>
          <div className="metric-subtitle">
            {`${sailDetails.capacity_sail} ${t('capacitySummary.sail')} ${sailDetails.capacity_activity} ${t('capacitySummary.activity')}`}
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
