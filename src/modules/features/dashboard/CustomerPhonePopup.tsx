// src/components/popups/CustomerPhonePopup.tsx

import React from 'react';
import { useTranslation } from 'react-i18next';
import Button from '@components/ui/Button'; // שימוש בכפתור הקיים
import './CustomerPhonePopup.css'; // קובץ CSS ייעודי

interface CustomerPhonePopupProps {
    customerName: string;
    customerPhone: string;
    isLoading: boolean;
    error: string | null;
    onClose: () => void;
}

const CustomerPhonePopup: React.FC<CustomerPhonePopupProps> = ({
    customerName,
    customerPhone,
    isLoading,
    error,
    onClose,
}) => {
    const { t } = useTranslation();

    return (
        <div className="popup-overlay" onClick={onClose}>
            <div className="popup-content" onClick={(e) => e.stopPropagation()}>

                <button onClick={onClose} className="popup-close-button" aria-label="Close">
                    &times;
                </button>

                {isLoading && <p>{t('common.loading')}</p>}

                {error && <div className="error-message">{error}</div>}

                {!isLoading && !error && (
                    <>
                        <h2>{customerName}</h2>
                        <p className="phone-number-display">{customerPhone}</p>
                        <div className="popup-actions">
                            <Button
                                variant="primary"
                                size="medium"
                                onClick={() => { window.location.href = `tel:${customerPhone}`; }}
                            >
                                📞 {t('actions.callNow', 'חייג עכשיו')}
                            </Button>
                            {/* <Button
                variant="secondary"
                size="medium"
                onClick={onClose}
              >
                {t('actions.close', 'סגור')}
              </Button> */}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default CustomerPhonePopup;