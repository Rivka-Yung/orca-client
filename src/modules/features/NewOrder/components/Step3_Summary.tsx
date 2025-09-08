import React from 'react';
import { useTranslation } from 'react-i18next';
import './Step3_Summary.css';

import { useAppDispatch, useAppSelector } from '../../../../store/reduxHooks';
import { goToStep } from '../../../../store/slices/newOrder/stepperSlice';
import { selectOrder, selectStep1Data } from '../../../../store/slices/newOrder/orderSlice';
import { selectMetadata } from '../../../../store/slices/metadata/metadataSlice';

const Step3_Summary: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const { cruiseSelection, customerDetails, paymentDetails } = useAppSelector(selectOrder);
  const { searchQuery } = useAppSelector(selectStep1Data);
  const { data: rawData } = useAppSelector(selectMetadata);

  const handleEditClick = (step: number) => {
    dispatch(goToStep(step));
  };

  const getPaymentMethodLabel = (value: string) => {
    const key = `enums.paymentMethods.${value}`;
    return t(key, { defaultValue: value });
  };

  if (!cruiseSelection || !customerDetails || !paymentDetails || !searchQuery || !rawData) {
    return <div>{t('common.loading')}...</div>;
  }


  let displayDate: string;
  let displayTime: string;

  if (cruiseSelection.selectionType === 'EXISTING_CRUISE') {
    displayDate = cruiseSelection.date;
    displayTime = cruiseSelection.time;
  } else { // 'NEW_CRUISE'
    displayDate = cruiseSelection.details.sailDate;
    displayTime = cruiseSelection.details.plannedStartTime;
  }

  const activityId = parseInt(searchQuery.activity_id, 10);
  const activity = rawData.activities.find(act => act.id === activityId);
  const activityName = activity ? activity.name : t('common.unknown');

  const participantsActivity = searchQuery.num_people_activity;
  const participantsBoat = searchQuery.num_people_sail || 0;
  const paymentMethodId = paymentDetails.payment_type_id;
  const paymentMethod = rawData.paymentTypes.find(pm => pm.id === paymentMethodId);
  const paymentMethodName = paymentMethod ? paymentMethod.name : t('common.unknown')

  return (
    <div className="summary-container">
      {/* סקשן 1: סיכום הפעילות */}
      <div className="summary-section">
        <div className="section-header">
          <h3 className="section-title">{t('step3_summary.activitySummaryTitle')}</h3>
          <button className="edit-button" onClick={() => handleEditClick(1)}>{t('buttons.edit')}</button>
        </div>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.activityType')}</span>
            <span className="detail-value">{activityName}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.date')}</span>
            <span className="detail-value">{new Date(displayDate).toLocaleDateString('he-IL')}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.time')}</span>
            <span className="detail-value">{displayTime}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.participantsActivity')}</span>
            <span className="detail-value">{participantsActivity}</span>
          </div>
          {participantsBoat > 0 && (
            <div className="detail-item">
              <span className="detail-label">{t('step3_summary.labels.participantsBoat')}</span>
              <span className="detail-value">{participantsBoat}</span>
            </div>
          )}
        </div>
      </div>

      {/* סקשן 2: פרטי הלקוח  */}
      <div className="summary-section">
        <div className="section-header">
          <h3 className="section-title">{t('step3_summary.customerDetailsTitle')}</h3>
          <button className="edit-button" onClick={() => handleEditClick(2)}>{t('buttons.edit')}</button>
        </div>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.customerName')}</span>
            <span className="detail-value">{customerDetails.name}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.phone')}</span>
            <span className="detail-value">{customerDetails.phone}</span>
          </div>
        </div>
      </div>

      {/* סקשן 3: סיכום התשלום */}
      <div className="summary-section">
        <div className="section-header">
          <h3 className="section-title">{t('step3_summary.paymentTitle')}</h3>
          <button className="edit-button" onClick={() => handleEditClick(2)}>{t('buttons.edit')}</button>
        </div>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.paymentMethod')}</span>
            <span className="detail-value">{paymentMethodName}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.amountToPay')}</span>
            <span className="detail-value price-value">₪{paymentDetails.final_price}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3_Summary;