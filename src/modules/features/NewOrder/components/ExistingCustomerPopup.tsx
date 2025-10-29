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
                onCustomerFound(customer);
                onClose();
            } else {
                setError(t('step2_customerDetails.feedback.customerNotFound'));
            }
        } catch (apiError) {
            console.error("API Error checking customer:", apiError);
            setError(t('common.generalError'));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="popup-overlay">
            <div className="popup-content">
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
                    // error={error}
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
            </div>
        </div>
    );
};

export default ExistingCustomerPopup;