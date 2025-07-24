// src/modules/features/NewOrder/components/Step3_Summary.tsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import './Step3_Summary.css';
import { CruiseSelectionData, CustomerData, PaymentData } from '../types';
import { useAppDispatch } from '../../../../store/reduxHooks';
import { goToStep } from '../../../../store/slices/newOrder/stepperSlice';

interface Step3SummaryProps {
  cruiseData: CruiseSelectionData;
  customerData: CustomerData;
  paymentData: PaymentData;

}

const Step3_Summary: React.FC<Step3SummaryProps> = ({
  cruiseData,
  customerData,
  paymentData,

}) => {
  const { t } = useTranslation();

  const dispatch = useAppDispatch(); 

  const handleEditClick = (step: number) => {
    dispatch(goToStep(step));
  };

  const getActivityTypeLabel = (value: string) => {
    const key = `enums.activityTypes.${value}`;
    return t(key, value);
  };

  const getPaymentMethodLabel = (value: string) => {
    const key = `enums.paymentMethods.${value}`;
    return t(key, value);
  };

  return (
    <div className="summary-container">
      <div className="summary-section">
        <div className="section-header">
          <h3 className="section-title">{t('step3_summary.activitySummaryTitle')}</h3>
          <button className="edit-button" onClick={() => handleEditClick(1)}>{t('buttons.edit')}</button>
        </div>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.activityType')}</span>
            <span className="detail-value">{getActivityTypeLabel(cruiseData.activityType)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.date')}</span>
            <span className="detail-value">{new Date(cruiseData.date).toLocaleDateString('he-IL')}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.time')}</span>
            <span className="detail-value">{cruiseData.time}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.participants')}</span>
            <span className="detail-value">{cruiseData.participantsActivity}</span>
          </div>
        </div>
      </div>
      <div className="summary-section">
        <div className="section-header">
          <h3 className="section-title">{t('step3_summary.customerDetailsTitle')}</h3>
          <button className="edit-button" onClick={() => handleEditClick(2)}>{t('buttons.edit')}</button>
        </div>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.customerName')}</span>
            <span className="detail-value">{customerData.name}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.phone')}</span>
            <span className="detail-value">{customerData.phone}</span>
          </div>
          {customerData.isPhoneOrder && (
            <div className="detail-item full-width">
              <span className="detail-label">{t('step3_summary.labels.isPhoneOrder')}</span>
              <span className="detail-value">{t('common.yes')}</span>
            </div>
          )}
          {customerData.notes && (
            <div className="detail-item full-width">
              <span className="detail-label">{t('step3_summary.labels.notes')}</span>
              <span className="detail-value notes-value">{customerData.notes}</span>
            </div>
          )}
        </div>
      </div>
      <div className="summary-section">
        <div className="section-header">
          <h3 className="section-title">{t('step3_summary.paymentTitle')}</h3>
          <button className="edit-button" onClick={() => handleEditClick(3)}>{t('buttons.edit')}</button>
        </div>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.paymentMethod')}</span>
            <span className="detail-value">{getPaymentMethodLabel(paymentData.method)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('step3_summary.labels.amountToPay')}</span>
            <span className="detail-value price-value">₪{paymentData.finalAmount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Step3_Summary;