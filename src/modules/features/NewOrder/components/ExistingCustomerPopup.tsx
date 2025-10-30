import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Input from "@components/ui/Input";
import Button from '@components/ui/Button';
import { ExistingCustomer } from '../types';
import './ExistingCustomerPopup.css';

interface ExistingCustomerPopupProps {
    onClose: () => void;
    onCustomerFound: (customer: ExistingCustomer) => void;
    checkExistingCustomer: (phoneNumber: string) => Promise<ExistingCustomer | null>;
}

const ExistingCustomerPopup: React.FC<ExistingCustomerPopupProps> = ({ onClose, onCustomerFound, checkExistingCustomer }) => {
    const { t } = useTranslation();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    
    // --- הוספת State חדש ---
    const [isFound, setIsFound] = useState(false);
    const [foundCustomerName, setFoundCustomerName] = useState('');

    const handleCheckCustomer = async () => {
        if (!/^\d{10}$/.test(phoneNumber)) {
            setError(t('common.invalidPhoneNumber'));
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const customer = await checkExistingCustomer(phoneNumber);
            if (customer) {
                // --- שינוי הלוגיקה כאן ---
                setFoundCustomerName(customer.name);
                setIsFound(true); // הצג את מסך ההצלחה

                // המתן 1.5 שניות ואז סגור ואכלס את הטופס
                setTimeout(() => {
                    onCustomerFound(customer);
                    onClose();
                }, 1800);

            } else {
                setError(t('step2_customerDetails.feedback.customerNotFound'));
                setIsLoading(false); // הפסק את הטעינה כאן
            }
        } catch (apiError) {
            console.error("API Error checking customer:", apiError);
            setError(t('common.generalError'));
            setIsLoading(false); // הפסק את הטעינה גם כאן
        }
        // לא צריך finally כי אנחנו שולטים ב-isLoading באופן ידני
    };

    return (
        <div className="popup-overlay">
            <div className="popup-content">
                
                {/* --- הוספת תצוגה מותנית --- */}
                {isFound ? (
                    <div className="success-view">
                        <svg className="success-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                            <circle className="success-icon-circle" cx="26" cy="26" r="25" fill="none"/>
                            <path className="success-icon-checkmark" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                        </svg>
                        <h2>{t('step2_customerDetails.feedback.customerFound')}</h2>
                        <p className="success-customer-name">{foundCustomerName}</p>
                    </div>
                ) : (
                    <>
                        <button onClick={onClose} className="popup-close-button" aria-label="Close">
                            &times;
                        </button>
                        <h2>{t('step2_customerDetails.existingCustomer.title')}</h2>
                        <p>{t('step2_customerDetails.existingCustomer.prompt')}</p>
                        <div className="popup-form">
                            <Input
                                label={t('step2_customerDetails.labels.phone')}
                                type="tel"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                placeholder="05..."
                                isRequired={true}
                                disabled={isLoading} // מונע שינוי בזמן טעינה
                            />
                            {error && <div className="error-message">{error}</div>}
                            <Button
                                onClick={handleCheckCustomer}
                                disabled={isLoading}
                                variant="primary"
                                size="medium"
                            >
                                {isLoading ? t('common.loading') : t('step2_customerDetails.existingCustomer.checkButton')}
                            </Button>
                        </div>
                    </>
                )}

            </div>
        </div>
    );
};

export default ExistingCustomerPopup;