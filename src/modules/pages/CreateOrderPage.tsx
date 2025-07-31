// src/modules/pages/CreateOrderPage.tsx

import React, { useRef } from 'react';
import './CreateOrderPage.css';
import { useTranslation } from 'react-i18next';

import { useAppSelector, useAppDispatch } from '../../store/reduxHooks';
import {
    selectCurrentStep,
    selectIsStepComplete,
    goToNextStep,
    goToPreviousStep,
} from '../../store/slices/newOrder/stepperSlice';
import { submitOrder, selectOrderStatus } from '../../store/slices/newOrder/orderSlice';

import NewOrderStepper from '../features/NewOrder/components/NewOrderStepper';
import Button from '@components/ui/Button';
import Step1_ActivitySelection from '@modules/features/NewOrder/components/Step1_ActivitySelection';
import Step2_CustomerDetails, { Step2Ref } from '@modules/features/NewOrder/components/Step2_CustomerDetails';
import Step3_Summary from '@modules/features/NewOrder/components/Step3_Summary';

const CreateOrderPage: React.FC = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();

    const currentStep = useAppSelector(selectCurrentStep);
    const isStepComplete = useAppSelector(selectIsStepComplete);
    const orderStatus = useAppSelector(selectOrderStatus);

    const step2Ref = useRef<Step2Ref>(null);

    const handleBack = () => {
        dispatch(goToPreviousStep());
    };

    const handleNext = () => {
       
        if (currentStep === 2 && isStepComplete[2]) {
           
            step2Ref.current?.triggerSave();
           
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



    return (
        <div className="create-order-page-container">
            <header className="page-header">
                <h1>{t('page.createOrder.title')}</h1>
            </header>

            <main className="page-content">
                <NewOrderStepper currentStep={currentStep} />
                {currentStep === 1 && <Step1_ActivitySelection />}
                {currentStep === 2 && <Step2_CustomerDetails ref={step2Ref} />}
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
                    disabled={currentStep !== 3&&!isStepComplete[currentStep] || orderStatus === 'loading'}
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