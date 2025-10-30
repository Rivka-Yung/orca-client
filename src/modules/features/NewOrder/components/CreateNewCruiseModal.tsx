// import React from 'react';
// import { useForm, SubmitHandler } from 'react-hook-form';
// import { useTranslation } from 'react-i18next';
// import Button from '@components/ui/Button';
// import Dropdown from '@components/ui/Dropdown';
// import { IFormInputStep1, NewCruiseDetails } from '../types';
// import { useAppSelector } from '../../../../store/reduxHooks';

// // <<< שינוי 1: לייבא את קובץ ה-CSS החדש
// import './CreateNewCruiseModal.css';

// interface Props {
//     isOpen: boolean;
//     onClose: () => void;
//     onSubmit: (data: NewCruiseDetails) => void;
//     initialData: IFormInputStep1;
// }

// interface IFormInputModal {
//     isPrivateGroup: boolean;
//     requiresOrcaEscort: boolean;
//     boatId: string;
// }

// const CreateNewCruiseModal: React.FC<Props> = ({ isOpen, onClose, onSubmit, initialData }) => {
//     const { register, handleSubmit } = useForm<IFormInputModal>({
//         defaultValues: {
//             isPrivateGroup: false,
//             requiresOrcaEscort: false,
//         }
//     });

//     const { t } = useTranslation();
//     const { computed: computedMetadata } = useAppSelector((state) => state.metadata);
//     const { data: rawMetadata } = useAppSelector((state) => state.metadata);


//     const availableBoatsForActivity = React.useMemo(() => {
//         if (!computedMetadata?.activity_to_boats || !rawMetadata?.activities || !rawMetadata?.boats) {
//             return [];
//         }

//         const selectedActivity = rawMetadata.activities.find(
//             act => act.id === parseInt(initialData.activity_id, 10)
//         );

//         if (!selectedActivity) return [];

//         const boatNames = computedMetadata.activity_to_boats[selectedActivity.name] || [];

//         return rawMetadata.boats
//             .filter(boat => boatNames.includes(boat.name))
//             .map(boat => ({
//                 value: boat.id.toString(),
//                 label: boat.name,
//             }));
//     }, [computedMetadata, rawMetadata, initialData.activity_id]);

//     if (!isOpen) {
//         return null;
//     }


//     const handleFormSubmit: SubmitHandler<IFormInputModal> = (modalData) => {

//         const newCruiseData: NewCruiseDetails = {
//             sailDate: initialData.date,
//             plannedStartTime: initialData.time,
//             populationTypeId: parseInt(initialData.population_type_id, 10),
//             activityId: parseInt(initialData.activity_id, 10),
//             boatId: parseInt(modalData.boatId, 10),
//             isPrivateGroup: modalData.isPrivateGroup,
//             requiresOrcaEscort: modalData.requiresOrcaEscort
//         };
//         onSubmit(newCruiseData);
//         onClose();
//     };

//     return (
//         <div className="modal-overlay" onClick={onClose}>
//             {/* הוספת e.stopPropagation() מונעת סגירה של המודאל בלחיצה על התוכן שלו */}
//             <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//                 {/* <<< שינוי 2: הוספת כפתור הסגירה (X) */}
//                 <button onClick={onClose} className="modal-close-button">&times;</button>

//                 <h3>{t('createNewCruiseModal.title')}</h3>
//                 <p>{t('createNewCruiseModal.description', { date: initialData.date, time: initialData.time })}</p>

//                 <form onSubmit={handleSubmit(handleFormSubmit)}>
//                     <div className="form-grid">

//                         <Dropdown
//                             label={t('createNewCruiseModal.boatSelection')}
//                             options={availableBoatsForActivity}
//                             isRequired={true}
//                             {...register("boatId", { required: t('common.fieldIsRequired') })}
//                         />

//                         {/* <<< שינוי 3: שיפור מבנה ה-HTML של הצ'קבוקסים להתאמה לעיצוב */}
//                         <label className="checkbox-label">
//                             <input type="checkbox" {...register("isPrivateGroup")} />
//                             <span>{t('createNewCruiseModal.isPrivateGroup')}</span>
//                         </label>
//                         <label className="checkbox-label">
//                             <input type="checkbox" {...register("requiresOrcaEscort")} />
//                             <span>{t('createNewCruiseModal.requiresOrcaEscort')}</span>
//                         </label>

//                     </div>
//                     <div className="modal-actions">
//                         {/* <<< שינוי 4: הסרת כפתור הביטול */}
//                         {/* <Button type="button" variant="secondary" onClick={onClose}>{t('buttons.cancel')}</Button> */}
//                         <Button type="submit" variant="primary">{t('buttons.createCruise')}</Button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default CreateNewCruiseModal;

import React, { useEffect } from 'react'; // <<< שינוי 1: הוספת useEffect
import { useForm, SubmitHandler } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import Button from '@components/ui/Button';
import Dropdown from '@components/ui/Dropdown';
import { IFormInputStep1, NewCruiseDetails } from '../types';
import { useAppSelector } from '../../../../store/reduxHooks';

import './CreateNewCruiseModal.css';

// <<< שינוי 2: הרחבת ה-Props עם נתוני עריכה
interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: NewCruiseDetails) => void;
    initialData: IFormInputStep1;
    editData?: NewCruiseDetails | null; // Prop אופציונלי לנתוני עריכה
}

interface IFormInputModal {
    isPrivateGroup: boolean;
    requiresOrcaEscort: boolean;
    boatId: string;
}

const CreateNewCruiseModal: React.FC<Props> = ({ isOpen, onClose, onSubmit, initialData, editData }) => {
    // <<< שינוי 3: קבלת reset מ-useForm
    const { register, handleSubmit, reset } = useForm<IFormInputModal>();

    const { t } = useTranslation();
    const { computed: computedMetadata } = useAppSelector((state) => state.metadata);
    const { data: rawMetadata } = useAppSelector((state) => state.metadata);

    // <<< שינוי 4: useEffect לאיפוס הטופס עם הנתונים הנכונים בכל פתיחה
    useEffect(() => {
        if (isOpen) {
            reset({
                isPrivateGroup: editData?.isPrivateGroup || false,
                requiresOrcaEscort: editData?.requiresOrcaEscort || false,
                // ה-Dropdown מצפה לערך מסוג string
                boatId: editData ? String(editData.boatId) : '',
            });
        }
    }, [isOpen, editData, reset]);


    const availableBoatsForActivity = React.useMemo(() => {
        if (!computedMetadata?.activity_to_boats || !rawMetadata?.activities || !rawMetadata?.boats) {
            return [];
        }
        const selectedActivity = rawMetadata.activities.find(
            act => act.id === parseInt(initialData.activity_id, 10)
        );
        if (!selectedActivity) return [];
        const boatNames = computedMetadata.activity_to_boats[selectedActivity.name] || [];
        return rawMetadata.boats
            .filter(boat => boatNames.includes(boat.name))
            .map(boat => ({
                value: boat.id.toString(),
                label: boat.name,
            }));
    }, [computedMetadata, rawMetadata, initialData.activity_id]);

    if (!isOpen) {
        return null;
    }

    const handleFormSubmit: SubmitHandler<IFormInputModal> = (modalData) => {
        const newCruiseData: NewCruiseDetails = {
            sailDate: initialData.date,
            plannedStartTime: initialData.time,
            populationTypeId: parseInt(initialData.population_type_id, 10),
            activityId: parseInt(initialData.activity_id, 10),
            boatId: parseInt(modalData.boatId, 10),
            isPrivateGroup: modalData.isPrivateGroup,
            requiresOrcaEscort: modalData.requiresOrcaEscort
        };
        onSubmit(newCruiseData);
        onClose();
    };

    // <<< שינוי 5: משתנה עזר לבדיקת מצב עריכה
    const isEditMode = !!editData;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="modal-close-button">&times;</button>

                {/* <<< שינוי 6: כותרת דינמית */}
                <h3>{isEditMode ? t('createNewCruiseModal.editTitle', 'עריכת שיוט חדש') : t('createNewCruiseModal.title', 'יצירת שיוט חדש')}</h3>
                <p>{t('createNewCruiseModal.description', { date: initialData.date, time: initialData.time })}</p>

                <form onSubmit={handleSubmit(handleFormSubmit)}>
                    <div className="form-grid">
                        <Dropdown
                            label={t('createNewCruiseModal.boatSelection')}
                            options={availableBoatsForActivity}
                            isRequired={true}
                            {...register("boatId", { required: t('common.fieldIsRequired') })}
                        />
                        <label className="checkbox-label">
                            <input type="checkbox" {...register("isPrivateGroup")} />
                            <span>{t('createNewCruiseModal.isPrivateGroup')}</span>
                        </label>
                        <label className="checkbox-label">
                            <input type="checkbox" {...register("requiresOrcaEscort")} />
                            <span>{t('createNewCruiseModal.requiresOrcaEscort')}</span>
                        </label>
                    </div>
                    <div className="modal-actions">
                        {/* <<< שינוי 7: טקסט כפתור דינמי */}
                        <Button type="submit" variant="primary">
                            {isEditMode ? t('buttons.saveChanges', 'שמור שינויים') : t('buttons.createCruise', 'צור שיוט')}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateNewCruiseModal;