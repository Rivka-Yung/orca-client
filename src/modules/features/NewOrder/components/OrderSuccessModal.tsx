import React from 'react';
import { useTranslation } from 'react-i18next';
import Button from '@components/ui/Button';
import './OrderSuccessModal.css'; // ניצור את קובץ ה-CSS ensef

interface OrderSuccessModalProps {
  isOpen: boolean;
  onNewOrder: () => void;
  onGoToDashboard: () => void;
}

const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ isOpen, onNewOrder, onGoToDashboard }) => {
  const { t } = useTranslation();

  if (!isOpen) {
    return null;
  }

  return (
    <div className="success-modal-overlay">
      <div className="success-modal-content">
        <div className="success-view">
          <svg className="success-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
            <circle className="success-icon-circle" cx="26" cy="26" r="25" fill="none" />
            <path className="success-icon-checkmark" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
          </svg>
          <h2>{t('orderSuccessModal.title', 'ההזמנה בוצעה בהצלחה!')}</h2>
          <p>{t('orderSuccessModal.message', 'פרטי ההזמנה נשמרו במערכת. ניתן לצפות בה ביומן ההפלגות.')}</p>
        </div>
        <div className="success-modal-actions">
          <Button variant="nav-secondary" onClick={onGoToDashboard}>
            {t('buttons.goToDashboard', 'חזרה ליומן')}
          </Button>
          <Button variant="nav-primary" onClick={onNewOrder}>
            {t('buttons.newOrder', 'צור הזמנה חדשה')}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessModal;