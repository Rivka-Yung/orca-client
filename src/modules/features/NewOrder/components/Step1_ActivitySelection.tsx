// src/modules/features/NewOrder/components/Step1_ActivitySelection.tsx
import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import Input from '@components/ui/Input';
import Dropdown from '@components/ui/Dropdown';
import Button from '@components/ui/Button';
import './Step1_ActivitySelection.css';

// הגדרת מבנה הנתונים של הטופס
interface IFormInput {
    date: string;
    time: string;
    populationType: string;
    activityType: string;
    participantsActivity: number;
    participantsBoat?: number;
}

// נתוני דמה (Mock Data) עבור הדרופדאונים
const populationTypes = [
    { value: 'families', label: 'משפחות' },
    { value: 'women_only', label: 'נשים בלבד' },
    { value: 'groups', label: 'קבוצות' },
];

const activityTypes = [
    { value: 'bananas', label: 'בננות' },
    { value: 'tubes', label: 'אבובים' },
    { value: 'kayaks', label: 'קיאקים' },
];


const mockSearchResults = {
    exactMatch: {
        cruiseId: 1042, activityType: 'בננות', time: '13:30', participants: 5, populationType: 'משפחות', status: 'exact'
    },
    halfHourBefore: [
        { cruiseId: 1039, activityType: 'בננות', time: '13:00', participants: 3, populationType: 'משפחות', status: 'before' }
    ],
    halfHourAfter: [
        { cruiseId: 1045, activityType: 'קיאקים', time: '14:00', participants: 4, populationType: 'קבוצות', status: 'after' }
    ]
};

const Step1_ActivitySelection = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<IFormInput>();

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        // כאן תהיה הלוגיקה של שליחת הנתונים ל-API
        // כרגע, רק נדפיס לקונסול
        console.log('Searching for cruises with data:', data);
        alert('מחפש שיוטים זמינים... (בדוק קונסול)');
    };

    return (
        <div className="step-container">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="form-grid">
                    {/* שדות הטופס */}
                    <Input
                        label="תאריך"
                        type="date"
                        {...register("date", { required: "שדה חובה" })}
                        error={errors.date?.message}
                    />
                    <Input
                        label="שעה"
                        type="time"
                        {...register("time", { required: "שדה חובה" })}
                        error={errors.time?.message}
                    />
                    <Dropdown
                        label="סוג אוכלוסייה"
                        options={populationTypes}
                        {...register("populationType", { required: "שדה חובה" })}
                        error={errors.populationType?.message}
                    />
                    <Dropdown
                        label="סוג פעילות"
                        options={activityTypes}
                        {...register("activityType", { required: "שדה חובה" })}
                        error={errors.activityType?.message}
                    />
                    <Input
                        label="מספר משתתפים בפעילות"
                        type="number"
                        {...register("participantsActivity", { required: "שדה חובה", min: 1 })}
                        error={errors.participantsActivity?.message}
                    />
                    <Input
                        label="משתתפים בסירה (אופציונלי)"
                        type="number"
                        {...register("participantsBoat", { min: 1 })}
                        error={errors.participantsBoat?.message}
                    />
                </div>

                <div className="action-button-container">
                    <Button type="submit" variant="primary">
                        בדוק שיוטים זמינים
                    </Button>
                </div>
            </form>

            {/* אזור הצגת תוצאות החיפוש */}
            <div className="cruise-results-container">
                <h3 className="results-title">שיוטים זמינים</h3>
                <div className="results-placeholder">
                    לאחר מילוי הפרטים ולחיצה על "בדוק שיוטים זמינים", התוצאות יופיעו כאן.
                </div>
                {/* כאן יופיעו הקארדים של השיוטים בהמשך */}
            </div>
        </div>
    );
};
export default Step1_ActivitySelection;