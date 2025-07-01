// src/modules/features/NewOrder/components/NewOrderStepper.tsx (עם i18next)

import React from 'react';
import { useTranslation } from 'react-i18next'; 
import './NewOrderStepper.css';

interface NewOrderStepperProps {
    currentStep: number;
}

const NewOrderStepper: React.FC<NewOrderStepperProps> = ({ currentStep }) => {
    const { t } = useTranslation(); 

  
    const steps = [
        t('newOrderStepper.step1_activity'),
        t('newOrderStepper.step2_details'),
        t('newOrderStepper.step3_summary'),
    ];

    return (
        <div className="stepper-container">
            {steps.map((label, index) => {
                const stepNumber = index + 1;
                const isActive = stepNumber === currentStep;
                const isCompleted = stepNumber < currentStep;

             
                return (
                    <React.Fragment key={label}>
                        <div className="step-item">
                            <div
                                className={`step-circle ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                            >
                                {isCompleted ? '✔' : stepNumber}
                            </div>
                            <div className={`step-label ${isActive ? 'active' : ''}`}>{label}</div>
                        </div>
                        {stepNumber < steps.length && <div className={`step-connector ${isCompleted ? 'completed' : ''}`}></div>}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

export default NewOrderStepper;