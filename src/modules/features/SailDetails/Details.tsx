import React from 'react';
import { useTranslation } from 'react-i18next';
import { SailDetails as SailDetailsType } from './types';
import './Details.css';

interface DetailsProps {
  sailDetails: SailDetailsType;
}

const Details: React.FC<DetailsProps> = ({ sailDetails }) => {
  const { t } = useTranslation();

  const formatValue = (
    value: any,
    type: 'text' | 'number' | 'boolean' | 'time' | 'date' = 'text'
  ): string => {
    if (value === null || value === undefined || value === '') {
      if (type === 'number') {
        return '0';
      }
      return '-';
    }

    switch (type) {
      case 'date':
        try {
          const date = new Date(value);
          if (isNaN(date.getTime())) return '-';
          const day = date.getDate().toString().padStart(2, '0');
          const month = (date.getMonth() + 1).toString().padStart(2, '0');
          const year = date.getFullYear();
          return `${day}/${month}/${year}`;
        } catch (error) {
          return '-';
        }

      case 'boolean':
        return value ? t('sailDetails.values.yes', 'כן') : t('sailDetails.values.no', 'לא');

      case 'number':
        const number = Number(value);
        return isNaN(number) ? '0' : Math.floor(number).toString();

      case 'time':
        if (typeof value !== 'string' || !value.includes(':')) return '-';
        return value.substring(0, 5);

      default:
        return String(value);
    }
  };
  
  return (
    <div className="details-page-wrapper">
      <h1 className="sail-number-header">
        {t('sailDetails.sailNumberHeader', { id: formatValue(sailDetails.sail_id) })}
      </h1>

      <div className="sail-details-container">
        <div className="sail-details-header">
          <div className="info-icon">ℹ</div>
          <h2 className="sail-details-title">{t('sailDetails.generalDetailsTitle')}</h2>
        </div>

        <div className="sail-details-grid">
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.sailId')}</span>
              <span className="detail-value">{formatValue(sailDetails.sail_id, 'number')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.date')}</span>
              <span className="detail-value">{formatValue(sailDetails.date, 'date')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.plannedStartTime')}</span>
              <span className="detail-value">{formatValue(sailDetails.planned_start_time, 'time')}</span>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.numPeopleActivity')}</span>
              <span className="detail-value">{formatValue(sailDetails.capacity_activity, 'number')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.numPeopleSail')}</span>
              <span className="detail-value">{formatValue(sailDetails.capacity_sail, 'number')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.boatName')}</span>
              <span className="detail-value">{formatValue(sailDetails.boat, 'text')}</span>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.activityDescription')}</span>
              <span className="detail-value">{formatValue(sailDetails.boat_activity, 'text')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.populationType')}</span>
              <span className="detail-value">{formatValue(sailDetails.population_type, 'text')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.isPrivateGroup')}</span>
              <span className="detail-value">{formatValue(sailDetails.is_private_group, 'boolean')}</span>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.requiresEscort')}</span>
              <span className="detail-value">{formatValue(sailDetails.requires_orca_escort_2, 'boolean')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.actualStartTime')}</span>
              <span className="detail-value">{formatValue(sailDetails.actual_start_time, 'time')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.endTime')}</span>
              <span className="detail-value">{formatValue(sailDetails.end_time, 'time')}</span>
            </div>
          </div>

          <div className="detail-row notes-row">
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.notes')}</span>
              <span className="detail-value">{formatValue(sailDetails.notes, 'text')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;