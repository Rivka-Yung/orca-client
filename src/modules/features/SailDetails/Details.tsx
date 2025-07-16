import React from 'react';
import { useTranslation } from 'react-i18next';
import './Details.css';

interface SailDetailsProps {
  sailData?: {
    date?: string;
    planned_start_time?: string;
    id?: number;
    departure_location?: string;
    num_additional_family_members?: number;
    num_people_sail?: number;
    population_type_id?: string;
    is_private_group?: boolean;
    activityDescription?: string;
    end_time?: string;
    actual_start_time?: string;
    hasReturn?: boolean;
    notes?: string;
  };
}

const Details: React.FC<SailDetailsProps> = ({ sailData }) => {
  const { t } = useTranslation();

  const defaultData = {
    date: '2025-07-08',
    planned_start_time: '10:00',
    id: 101,
    departure_location: 'טירפון',
    num_additional_family_members: 3,
    num_people_sail: 6,
    population_type_id: 'בנות בלבד',
    is_private_group: false,
    activityDescription: 'בנות',
    end_time: '12:15',
    actual_start_time: '10:15',
    hasReturn: false,
    notes: 'דקות לפני השעה המתוכננת.',
  };

  const data = sailData || defaultData;

  const formatValue = (
    value: any,
    type: 'text' | 'number' | 'boolean' | 'time' | 'date' = 'text'
  ): string => {
    if (value === null || value === undefined || value === '') {
      return type === 'number' ? '0' : t('sailDetails.values.notAvailable', 'לא זמין');
    }

    switch (type) {
      case 'date':
        try {
          const date = new Date(value);
          if (isNaN(date.getTime())) return t('sailDetails.values.notAvailable', 'לא זמין');
          const day = date.getDate().toString().padStart(2, '0');
          const month = (date.getMonth() + 1).toString().padStart(2, '0');
          const year = date.getFullYear();
          return `${day}/${month}/${year}`;
        } catch (error) {
          return t('sailDetails.values.notAvailable', 'לא זמין');
        }
      case 'boolean':
        return value ? t('sailDetails.values.yes', 'כן') : t('sailDetails.values.no', 'לא');
      case 'number':
        const number = Number(value);
        return isNaN(number) ? '0' : Math.floor(number).toString();
      case 'time':
        if (typeof value !== 'string' || !value.includes(':')) return t('sailDetails.values.invalidTime', '-');
        return value.substring(0, 5);
      default:
        return String(value);
    }
  };

  return (
    <div className="details-page-wrapper">
      <h1 className="sail-number-header">
        {t('sailDetails.sailNumberHeader', { id: data.id })}
      </h1>

      <div className="sail-details-container">
        <div className="sail-details-header">
          <div className="info-icon">ℹ</div>
          <h2 className="sail-details-title">{t('sailDetails.generalDetailsTitle')}</h2>
        </div>

        <div className="sail-details-grid">
          {/* שורה 1 */}
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.sailId')}</span>
              <span className="detail-value">{formatValue(data.id)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.date')}</span>
              <span className="detail-value">{formatValue(data.date, 'date')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.plannedStartTime')}</span>
              <span className="detail-value">{formatValue(data.planned_start_time, 'time')}</span>
            </div>
          </div>

          {/* שורה 2 */}
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.numPeopleActivity')}</span>
              <span className="detail-value">{formatValue(data.num_people_sail, 'number')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.numPeopleSail')}</span>
              <span className="detail-value">{formatValue(data.num_additional_family_members, 'number')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.boatName')}</span>
              <span className="detail-value">{formatValue(data.departure_location)}</span>
            </div>
          </div>

          {/* שורה 3 */}
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.activityDescription')}</span>
              <span className="detail-value">{formatValue(data.activityDescription)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.populationType')}</span>
              <span className="detail-value">{formatValue(data.population_type_id)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.isPrivateGroup')}</span>
              <span className="detail-value">{formatValue(data.is_private_group, 'boolean')}</span>
            </div>
          </div>

          {/* שורה 4 */}
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.hasReturn')}</span>
              <span className="detail-value">{formatValue(data.hasReturn, 'boolean')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.actualStartTime')}</span>
              <span className="detail-value">{formatValue(data.actual_start_time, 'time')}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">{t('sailDetails.labels.endTime')}</span>
              <span className="detail-value">{formatValue(data.end_time, 'time')}</span>
            </div>
          </div>

          {/* שורת הערות */}
          {data.notes && (
            <div className="detail-row notes-row">
              <div className="detail-item">
                <span className="detail-label">{t('sailDetails.labels.notes')}</span>
                <span className="detail-value">{formatValue(data.notes)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Details;