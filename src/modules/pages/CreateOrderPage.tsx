// src/modules/pages/CreateOrderPage.tsx 

import React, { useState } from 'react';
import './CreateOrderPage.css';
import { useTranslation } from 'react-i18next';

// -- Imports for UI Components --
import NewOrderStepper from '../features/NewOrder/components/NewOrderStepper';
import Button from '@components/ui/Button';
import Step1_ActivitySelection from '@modules/features/NewOrder/components/Step1_ActivitySelection';
import Step2_CustomerDetails from '@modules/features/NewOrder/components/Step2_CustomerDetails';
import Step3_Summary from '@modules/features/NewOrder/components/Step3_Summary';

// -- Import Types for Mock Data --
import { CruiseSelectionData, CustomerData, PaymentData } from '../features/NewOrder/types';

const CreateOrderPage: React.FC = () => {
    const { t } = useTranslation(); 

    const [currentStep, setCurrentStep] = useState<number>(1);
    const [isStepComplete, setIsStepComplete] = useState<boolean>(false);
    // נתוני דמה לצורך תצוגת שלב 3
    const mockDataForSummary: {
        cruiseData: CruiseSelectionData;
        customerData: CustomerData;
        paymentData: PaymentData;
    } = {
        cruiseData: { activityType: 'בננות', time: '13:30', date: '2024-08-15', participantsActivity: 5, cruiseId: 1042 },
        customerData: { name: 'דני כהן', phone: '0501234567', isPhoneOrder: true, notes: 'הערה לדוגמה.' },
        paymentData: { method: 'אשראי', finalAmount: 650 },
    };

    
    const handleNext = () => {
        if (isStepComplete && currentStep < 3) {
            setCurrentStep(currentStep + 1);
            setIsStepComplete(false); 
        } else if (currentStep === 3) {
            console.log("Submitting final order...");
            // לוגיקת שליחה ל-API
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
            setIsStepComplete(true); 
        }
    };

    const handleEdit = (step: number) => {
        setCurrentStep(step);
        setIsStepComplete(true);
    };

    return (
        <div className="create-order-page-container">
            <header className="page-header">
              
                <h1>{t('page.createOrder.title')}</h1>
            </header>

            <main className="page-content">
              
                <NewOrderStepper currentStep={currentStep} />

                {currentStep === 1 && (
                    <Step1_ActivitySelection
                        onSelectionChange={setIsStepComplete}
                    />
                )}

                {currentStep === 2 && (
                    <Step2_CustomerDetails
                        onSelectionChange={setIsStepComplete}
                    />
                )}

                {currentStep === 3 && (
                    <Step3_Summary
                        cruiseData={mockDataForSummary.cruiseData}
                        customerData={mockDataForSummary.customerData}
                        paymentData={mockDataForSummary.paymentData}
                        onEdit={handleEdit}
                    />
                )}
            </main>

            <footer className="page-footer">
                {currentStep !== 1 && (
                    <Button variant="nav-secondary" shape="pill" onClick={handleBack}>
                        {t('buttons.back')}
                    </Button>
                )}

                <Button
                    variant="nav-primary"
                    shape="pill"
                    disabled={!isStepComplete}
                    className='continue-button'
                    onClick={handleNext}
                >
                    {currentStep === 3 ? t('buttons.confirmAndFinish') : t('buttons.continue')}
                </Button>
            </footer>
        </div>
    );
};

export default CreateOrderPage;