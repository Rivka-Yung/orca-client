// src/modules/pages/CreateOrderPage.tsx 

import React, { useState } from 'react';
import NewOrderStepper from '../features/NewOrder/components/NewOrderStepper';
import './CreateOrderPage.css';
import Button from '@components/ui/Button';
import Step1_ActivitySelection from '@modules/features/NewOrder/components/Step1_ActivitySelection';


const CreateOrderPage: React.FC = () => {
    const [currentStep, setCurrentStep] = useState<number>(1);

    return (
        <div className="create-order-page-container">
            <header className="page-header">
                <h1>יצירת הזמנה חדשה</h1>
            </header>
            <main className="page-content">
                <NewOrderStepper currentStep={currentStep} />

                {currentStep === 1 && <Step1_ActivitySelection />}
                {currentStep === 2 && <div>תוכן שלב 2: פרטים נוספים</div>}
                {currentStep === 3 && <div>תוכן שלב 3: סיכום</div>}
                {currentStep === 4 && <div>תוכן שלב 4: אישור</div>}
            </main>

            <footer className="page-footer">
                {/* כרגע אין לוגיקה לחזרה, אז נסתיר אותו או נהפוך ללא פעיל */}
                <Button variant="secondary" disabled>חזור</Button>

                <Button variant="primary" disabled>המשך</Button>
            </footer>
        </div>


    );
};

export default CreateOrderPage;
