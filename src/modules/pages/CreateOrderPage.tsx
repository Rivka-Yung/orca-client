// src/modules/pages/CreateOrderPage.tsx

import React, { useRef, useEffect, useState } from 'react';
import './CreateOrderPage.css';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import OrderSuccessModal from '@modules/features/NewOrder/components/OrderSuccessModal';
import { useAppSelector, useAppDispatch } from '../../store/reduxHooks';
import {
    selectCurrentStep,
    selectIsStepComplete,
    goToNextStep,
    goToPreviousStep,
    resetStepper,
} from '../../store/slices/newOrder/stepperSlice';
import { submitOrder, selectOrderStatus, clearOrder, } from '../../store/slices/newOrder/orderSlice';

import NewOrderStepper from '../features/NewOrder/components/NewOrderStepper';
import Button from '@components/ui/Button';
import Step1_ActivitySelection from '@modules/features/NewOrder/components/Step1_ActivitySelection';
import Step2_CustomerDetails from '@modules/features/NewOrder/components/Step2_CustomerDetails';
import Step3_Summary from '@modules/features/NewOrder/components/Step3_Summary';

const CreateOrderPage: React.FC = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();

    const currentStep = useAppSelector(selectCurrentStep);
    const isStepComplete = useAppSelector(selectIsStepComplete);
    const orderStatus = useAppSelector(selectOrderStatus);

    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const navigate = useNavigate();
    // <<< הוסף useEffect שמקשיב לסטטוס ההזמנה >>>
    useEffect(() => {
        if (orderStatus === 'succeeded') {
            setIsSuccessModalOpen(true); // פתח את המודאל כשההזמנה מצליחה
        }
    }, [orderStatus]);

    // const step2Ref = useRef<Step2Ref>(null);

    const handleBack = () => {
        dispatch(goToPreviousStep());
    };

    const handleNext = () => {

        if (currentStep === 2 && isStepComplete[2]) {

            // step2Ref.current?.triggerSave();

            dispatch(goToNextStep());
            return;
        }


        if (currentStep === 3) {
            dispatch(submitOrder());
            return;
        }


        if (isStepComplete[currentStep]) {
            dispatch(goToNextStep());
        }
    };

    const handleNewOrder = () => {
        setIsSuccessModalOpen(false);
        dispatch(clearOrder());
        dispatch(resetStepper());
    };

    const handleGoToDashboard = () => {
        setIsSuccessModalOpen(false);
        // נקה את המצב גם כאן למקרה שהמשתמש יחזור עם כפתור "אחורה" בדפדפן
        dispatch(clearOrder());
        dispatch(resetStepper());
        navigate('/dashboard-manager');// שנה לנתיב הנכון של יומן ההפלגות
    };



    return (
        <div className="create-order-page-container">
            <header className="page-header">
                <h1>{t('page.createOrder.title')}</h1>
            </header>

            <main className="page-content">
                <NewOrderStepper currentStep={currentStep} />
                {currentStep === 1 && <Step1_ActivitySelection />}
                {currentStep === 2 && <Step2_CustomerDetails />}
                {currentStep === 3 && <Step3_Summary />}

            </main>

            <footer className="page-footer">
                {currentStep !== 1 && (
                    <Button variant="nav-secondary" shape="pill" onClick={handleBack} disabled={orderStatus === 'loading'}>
                        {t('buttons.back')}
                    </Button>
                )}

                <Button
                    variant="nav-primary"
                    shape="pill"
                    disabled={currentStep !== 3 && !isStepComplete[currentStep] || orderStatus === 'loading'}
                    className='continue-button'
                    onClick={handleNext}
                >
                    {currentStep === 3 ? t('buttons.confirmAndFinish') : t('buttons.continue')}
                </Button>
            </footer>

            <OrderSuccessModal
                isOpen={isSuccessModalOpen}
                onNewOrder={handleNewOrder}
                onGoToDashboard={handleGoToDashboard}
            />
        </div>
    );
};

export default CreateOrderPage;