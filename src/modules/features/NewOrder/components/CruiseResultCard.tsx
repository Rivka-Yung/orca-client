// src/modules/features/NewOrder/components/CruiseResultCard.tsx (גרסה מוכנה ל-i18n)
import React from 'react';
import { useTranslation } from 'react-i18next';
import './CruiseResultCard.css';
import Button from '@components/ui/Button';
import { AvailableSail } from '../types';

type CruiseStatus = 'exact' | 'before' | 'after';


interface CruiseResultCardProps extends AvailableSail {
  status: CruiseStatus;
  isSelected: boolean;
  onSelect: () => void;
  // participants 
}


const CruiseResultCard: React.FC<CruiseResultCardProps> = ({

  status,
  time,
  activityType,
  cruiseId,
  available_activity_seats,
  available_sail_seats,
  populationType,
  isSelected,
  onSelect,
}) => {


  console.log(`Cruise ID: ${cruiseId}, Available Seats: ${available_activity_seats}, Type: ${typeof available_activity_seats}`);
  const { t } = useTranslation();


  const statusMap = {
    exact: { label: t('cruiseResultCard.statusTags.exact'), className: 'tag-exact' },
    before: { label: t('cruiseResultCard.statusTags.before'), className: 'tag-before' },
    after: { label: t('cruiseResultCard.statusTags.after'), className: 'tag-after' },
  };


  const getActivityTypeLabel = (value: string) => t(`enums.activityTypes.${value}`, value);
  const getPopulationTypeLabel = (value: string) => t(`enums.populationTypes.${value}`, value);

  const statusInfo = statusMap[status];
  const cardClasses = `cruise-card ${isSelected ? 'selected' : ''}`;

  const effectiveActivitySeats = Math.min(available_activity_seats, available_sail_seats);

  return (
    <div className={cardClasses} onClick={onSelect}>
      <div className={`status-tag ${statusInfo.className}`}>
        {statusInfo.label}
      </div>

      <div className="card-content">
        {/* <p className="line-1">{getActivityTypeLabel(activityType)} | {time}</p>
        <p className="line-2">{t('cruiseResultCard.labels.cruiseNumber')} <strong>{cruiseId}</strong></p>
        <p className="line-3">
          {t('cruiseResultCard.labels.participantsInfo', { count: participants })} | {getPopulationTypeLabel(populationType)}
        </p> */}
        <p className="line-2">{t('cruiseResultCard.labels.cruiseNumber')} <strong>#{cruiseId}</strong></p>
        <p className="line-1">{getActivityTypeLabel(activityType)} | {getPopulationTypeLabel(populationType)} | {time}</p>

        {/* <p className="line-3">
          <strong>{getPopulationTypeLabel(populationType)}</strong>
        </p> */}

        <p className="line-available-seats">
          <strong>מקומות פנויים בפעילות: {effectiveActivitySeats}</strong>
        </p>
        <p className="line-available-seats-detail">
          סהכ מקומות פנויים בסירה: {available_sail_seats}
        </p>




        <Button type="button" variant="primary" shape="default" size="small" onClick={onSelect}>
          {t('cruiseResultCard.buttons.selectThisCruise')}
        </Button>
      </div>

    </div>
  );
};

export default CruiseResultCard;