// src/modules/features/NewOrder/components/NewOrderStepper.tsx

import React from 'react';
import './NewOrderStepper.css';

const steps = ['בחירת פעילות', 'פרטים נוספים', 'סיכום', 'אישור'];

interface NewOrderStepperProps {
    currentStep: number; // 1, 2, 3, or 4
}

const NewOrderStepper: React.FC<NewOrderStepperProps> = ({ currentStep }) => {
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
                                {stepNumber}
                            </div>
                            <div className={`step-label ${isActive ? 'active' : ''}`}>{label}</div>
                        </div>
                        {stepNumber < steps.length && <div className="step-connector"></div>}
                    </React.Fragment>
                );
            })}
        </div>
    );
};
export default NewOrderStepper;