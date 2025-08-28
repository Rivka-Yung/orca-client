// src/modules/features/NewOrder/components/Step3_Summary.tsx

import React from 'react';
import { useTranslation } from 'react-i18next';
import './Step3_Summary.css';


import { useAppDispatch, useAppSelector } from '../../../../store/reduxHooks';
import { goToStep } from '../../../../store/slices/newOrder/stepperSlice';
import { selectOrder } from '../../../../store/slices/newOrder/orderSlice';

const Step3_Summary: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();


  const { cruiseSelection, customerDetails, paymentDetails } = useAppSelector(selectOrder);

  const handleEditClick = (step: number) => {
    dispatch(goToStep(step));
  };

  // פונקציות עזר לתרגום enums
  const getActivityTypeLabel = (value: string) => {
    const key = `enums.activityTypes.${value}`;
    return t(key, { defaultValue: value });
  };

  const getPaymentMethodLabel = (value: string) => {
    const key = `enums.paymentMethods.${value}`;
    return t(key, { defaultValue: value });
  };

  if (!cruiseSelection || !customerDetails || !paymentDetails) {
    return <div>{t('common.loading')}...</div>;
  }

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
            <span className="detail-value">{getActivityTypeLabel(cruiseSelection.activityType)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.date')}</span>
            <span className="detail-value">{new Date(cruiseSelection.date).toLocaleDateString('he-IL')}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.time')}</span>
            <span className="detail-value">{cruiseSelection.time}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.participants')}</span>
            <span className="detail-value">{cruiseSelection.participantsActivity}</span>
          </div>
        </div>
      </div>

      {/* סקשן 2: פרטי הלקוח */}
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
          {customerDetails.isPhoneOrder && (
            <div className="detail-item full-width">
              <span className="detail-label">{t('step3_summary.labels.isPhoneOrder')}</span>
              <span className="detail-value">{t('common.yes')}</span>
            </div>
          )}
          {customerDetails.notes && (
            <div className="detail-item full-width">
              <span className="detail-label">{t('step3_summary.labels.notes')}</span>
              <span className="detail-value notes-value">{customerDetails.notes}</span>
            </div>
          )}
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
            <span className="detail-value">{getPaymentMethodLabel(paymentDetails.method)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.amountToPay')}</span>
            <span className="detail-value price-value">₪{paymentDetails.finalAmount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3_Summary;