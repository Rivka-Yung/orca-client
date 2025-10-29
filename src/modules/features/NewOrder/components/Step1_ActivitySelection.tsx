import React, { useState, useMemo, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import Input from '@components/ui/Input';
import Dropdown from '@components/ui/Dropdown';
import Button from '@components/ui/Button';
import CruiseResultCard from './CruiseResultCard';
import CreateNewCruiseModal from './CreateNewCruiseModal';
import './Step1_ActivitySelection.css';

import { useAppDispatch, useAppSelector } from '../../../../store/reduxHooks';
import { RootState } from '../../../../store/store';
import { setCruiseSelection, setStep1Data } from '../../../../store/slices/newOrder/orderSlice';
import { setStepCompletion } from '../../../../store/slices/newOrder/stepperSlice';
import { selectStep1Data, selectCruiseSelection, invalidateSearchResults, updateParticipants } from '../../../../store/slices/newOrder/orderSlice';
import bookingService from '../../../../services/newOrder.service';
import {
    CruiseData,
    IFormInputStep1,
    CheckAvailabilityParams,
    AvailableSailResponse,
    AvailableSail,
    CruiseSelectionData,
    NewCruiseDetails
} from '../types';

const Step1_ActivitySelection: React.FC = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const metadata = useAppSelector((state: RootState) => state.metadata.data);

    const step1Data = useAppSelector(selectStep1Data);
    const cruiseSelection = useAppSelector(selectCruiseSelection);

    const { register, handleSubmit, formState: { errors, isValid }, getValues, watch, trigger } = useForm<IFormInputStep1>({
        defaultValues: step1Data.searchQuery || { date: '' },
        mode: 'onChange'
    });

    // state מקומי רק לדברים שקשורים ישירות ל-UI של הקומפוננטה הזו
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    // **השינוי כאן:** במקום useState, אנו גוזרים את המשתנים ישירות מה-store.
    const displayableCruises = step1Data.searchResults || [];
    const selectedCruise = useMemo(() => {
        if (cruiseSelection?.selectionType === 'EXISTING_CRUISE' && step1Data.searchResults) {
            return step1Data.searchResults.find(c => c.cruiseId === cruiseSelection.cruiseId) || null;
        }
        return null;
    }, [cruiseSelection, step1Data.searchResults]);

    const availableInActivity = selectedCruise ? selectedCruise.available_activity_seats : Infinity;
    const availableInSailTotal = selectedCruise ? selectedCruise.available_sail_seats : Infinity;


    // אפקט מאוחד אחד שמנהל את כל הלוגיקה
    const watchedFormValues = watch();

    useEffect(() => {

        if (!step1Data.searchQuery) {

            dispatch(setStepCompletion({ step: 1, isComplete: false }));
            return;
        }

        const { date, time, activity_id, population_type_id, num_people_activity, num_people_sail } = watchedFormValues;

        const isSearchDataChanged =
            date !== step1Data.searchQuery.date ||
            time !== step1Data.searchQuery.time ||
            activity_id !== step1Data.searchQuery.activity_id ||
            population_type_id !== step1Data.searchQuery.population_type_id;

        const isParticipantsChanged =
            (Number(num_people_activity) || 0) !== step1Data.searchQuery.num_people_activity ||
            (Number(num_people_sail) || 0) !== step1Data.searchQuery.num_people_sail;

        // if (errors.num_people_activity?.type === 'totalCapacity' || errors.num_people_sail?.type === 'totalCapacity') {
        //     trigger("num_people_activity");
        //     trigger("num_people_sail");
        // }

        // לוגיקה מאוחדת
        if (isSearchDataChanged) {
            dispatch(invalidateSearchResults());
            setMessage(t('step1_activitySelection.searchAgainMessage'));
        }
        else if (isParticipantsChanged && !errors.num_people_activity && !errors.num_people_sail) {
            dispatch(updateParticipants({
                num_people_activity: Number(num_people_activity) || 0,
                num_people_sail: Number(num_people_sail) || 0
            }));
        }

        dispatch(setStepCompletion({ step: 1, isComplete: !!cruiseSelection && isValid }));

    }, [watchedFormValues, step1Data, cruiseSelection, isValid, errors, dispatch, t]);

    

    

    const numPeopleActivity = watch("num_people_activity");
    const numPeopleSail = watch("num_people_sail");
    
  
    useEffect(() => {
       
        trigger("num_people_activity");
        trigger("num_people_sail");

    }, [numPeopleActivity, numPeopleSail, selectedCruise, trigger]);

    const populationTypesOptions = useMemo(() => {
        if (!metadata.populationTypes) return [];
        return metadata.populationTypes.map(pt => ({ value: pt.id.toString(), label: pt.name }));
    }, [metadata.populationTypes]);

    const activityTypesOptions = useMemo(() => {
        if (!metadata.activities) return [];
        return metadata.activities.map(act => ({ value: act.id.toString(), label: act.name }));
    }, [metadata.activities]);


    const handleSelectCruise = (cruise: CruiseData) => {
        const selectionData: CruiseSelectionData = {
            selectionType: 'EXISTING_CRUISE',
            cruiseId: cruise.cruiseId,
            time: cruise.time,
            date: getValues("date"),
        };
        dispatch(setCruiseSelection(selectionData));
    };

    const handleOpenNewCruiseModal = () => {
        setIsModalOpen(true);
    };


    const handleCreateNewCruise = (data: NewCruiseDetails) => {
      
        dispatch(invalidateSearchResults());

       
        const selectionData: CruiseSelectionData = {
            selectionType: 'NEW_CRUISE',
            details: data,
        };
        dispatch(setCruiseSelection(selectionData));

      
        setMessage(t('step1_activitySelection.newCruiseSelected', { date: data.sailDate, time: data.plannedStartTime }));
    };
    // בדיקת זמינות לפי הפרמטרים מהטופס
    // const onSubmit: SubmitHandler<IFormInputStep1> = async (data) => {
    //     setIsLoading(true);

    //     dispatch(invalidateSearchResults());
    //     dispatch(setStepCompletion({ step: 1, isComplete: false }));
    //     dispatch(setCruiseSelection(null));

    //     const params: CheckAvailabilityParams = {
    //         date: data.date,
    //         time: data.time,
    //         population_type_id: parseInt(data.population_type_id, 10),
    //         activity_id: parseInt(data.activity_id, 10),
    //         num_people_activity: Number(data.num_people_activity),
    //         num_people_sail: data.num_people_sail ? Number(data.num_people_sail) : 0
    //     };

    //     try {
    //         const results: AvailableSailResponse = await bookingService.checkAvailability(params);
    //         const transformedCruises: CruiseData[] = [];

    //         if (results.exactMatch) {
    //             transformedCruises.push({
    //                 ...results.exactMatch,
    //                 status: 'exact',
    //                 participants: results.exactMatch.num_people_activity + results.exactMatch.num_people_sail,
    //             });
    //         }
    //         results.halfHourBefore?.forEach(cruise => {
    //             transformedCruises.push({
    //                 ...cruise,
    //                 status: 'before',
    //                 participants: cruise.num_people_activity + cruise.num_people_sail,
    //             });
    //         });
    //         results.halfHourAfter?.forEach(cruise => {
    //             transformedCruises.push({
    //                 ...cruise,
    //                 status: 'after',
    //                 participants: cruise.num_people_activity + cruise.num_people_sail,
    //             });
    //         });

    //         dispatch(setStep1Data({ searchQuery: data, searchResults: transformedCruises }));

    //         // setDisplayableCruises(transformedCruises);
    //         if (transformedCruises.length === 0) {
    //             setMessage(t('step1_activitySelection.noResultsMessage'));
    //         } else {
    //             setMessage('');
    //         }

    //     } catch (error) {
    //         console.error("Failed to check availability:", error);
    //         setMessage(t('common.searchError'));
    //     } finally {
    //         setIsLoading(false);
    //     }
    // };
    const onSubmit: SubmitHandler<IFormInputStep1> = async (data) => {
        setIsLoading(true);
        dispatch(invalidateSearchResults());

        const params: CheckAvailabilityParams = {
            date: data.date,
            time: data.time,
            population_type_id: parseInt(data.population_type_id, 10),
            activity_id: parseInt(data.activity_id, 10),
            num_people_activity: Number(data.num_people_activity) || 0,
            num_people_sail: Number(data.num_people_sail) || 0
        };

        // try {
        //     const results = await bookingService.checkAvailability(params);

        //     // **התיקון כאן:** אנחנו כבר לא צריכים "לשנות" את התוצאות.
        //     // השרת מחזיר לנו את הנתונים במבנה שאנחנו צריכים.
        //     // אנחנו רק צריכים לאחד את שלושת המערכים (exact, before, after) למערך אחד.

        //     const allCruises = [];
        //     if (results.exactMatch) {
        //         allCruises.push({ ...results.exactMatch, status: 'exact' });
        //     }
        //     results.halfHourBefore?.forEach(cruise => {
        //         allCruises.push({ ...cruise, status: 'before' });
        //     });
        //     results.halfHourAfter?.forEach(cruise => {
        //         allCruises.push({ ...cruise, status: 'after' });
        //     });

        //     // עכשיו ה-searchResults ב-Redux יכיל את כל השדות הנכונים מהשרת
        //     dispatch(setStep1Data({ searchQuery: data, searchResults: allCruises }));
        try {
            const results = await bookingService.checkAvailability(params);

            // פונקציית עזר שהופכת את תגובת ה-API לנתוני UI
            const transformCruise = (cruise: AvailableSail, status: 'exact' | 'before' | 'after'): CruiseData => ({
                ...cruise,
                status,
                // חישוב 'participants' מהנתונים הנכונים
                participants: cruise.current_activity_occupancy + cruise.current_sail_occupancy
            });

            const allCruises: CruiseData[] = [];
            if (results.exactMatch) {
                allCruises.push(transformCruise(results.exactMatch, 'exact'));
            }
            results.halfHourBefore?.forEach(cruise => {
                allCruises.push(transformCruise(cruise, 'before'));
            });
            results.halfHourAfter?.forEach(cruise => {
                allCruises.push(transformCruise(cruise, 'after'));
            });

            dispatch(setStep1Data({ searchQuery: data, searchResults: allCruises }));

            if (allCruises.length === 0) {
                setMessage(t('step1_activitySelection.noResultsMessage'));
            } else {
                setMessage('');
            }

        } catch (error) {
            console.error("Failed to check availability:", error);
            setMessage(t('common.searchError'));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="step-container">
            <div className='form'>
                <h3>{t('step1_activitySelection.title')}</h3>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-grid">
                        <Input
                            label={t('step1_activitySelection.labels.date')}
                            type="date"
                            isRequired={true}
                            {...register("date", { required: t('common.fieldIsRequired') })}
                            error={errors.date?.message}
                        />
                        <Input
                            label={t('step1_activitySelection.labels.time')}
                            type="time"
                            isRequired={true}
                            {...register("time", { required: t('common.fieldIsRequired') })}
                            error={errors.time?.message}
                        />
                        <Dropdown
                            label={t('step1_activitySelection.labels.populationType')}
                            options={populationTypesOptions}
                            isRequired={true}
                            {...register("population_type_id", { required: t('common.fieldIsRequired') })}
                            error={errors.population_type_id?.message}
                        />
                        <Dropdown
                            label={t('step1_activitySelection.labels.activityType')}
                            options={activityTypesOptions}
                            isRequired={true}
                            {...register("activity_id", { required: t('common.fieldIsRequired') })}
                            error={errors.activity_id?.message}
                        />

                        <Input
                            label={t('step1_activitySelection.labels.participantsActivity')}
                            type="number"
                            isRequired={true}
                            {...register("num_people_activity", {
                                required: t('common.fieldIsRequired'),
                                valueAsNumber: true, // המרה אוטומטית למספר
                                min: { value: 0, message: t('common.valueMustBeAtLeast', { value: 0 }) }, // שונה ל-0 כדי לאפשר חיפוש בלי משתתפים
                                max: {
                                    value: availableInActivity,
                                    message: t('step1_activitySelection.errors.tooManyParticipantsActivity', { count: availableInActivity })
                                },
                                validate: {
                                    // כלל שבודק שהסכום הכולל לא חורג מקיבולת הסירה
                                    totalCapacity: (value) => {
                                        const totalPeople = (value || 0) + (getValues("num_people_sail") || 0);
                                        return totalPeople <= availableInSailTotal || t('step1_activitySelection.errors.totalExceedsBoatCapacity', { count: availableInSailTotal });
                                    }
                                }
                            })}
                            error={errors.num_people_activity?.message}
                        />
                        <Input
                            label={t('step1_activitySelection.labels.participantsBoat')}
                            type="number"
                            {...register("num_people_sail", {
                                valueAsNumber: true,
                                min: { value: 0, message: t('common.valueMustBeAtLeast', { value: 0 }) },
                                validate: {
                                    // אותו כלל בדיוק, כדי שהשגיאה תופיע גם כאן אם צריך
                                    totalCapacity: (value) => {
                                        const totalPeople = (getValues("num_people_activity") || 0) + (value || 0);
                                        return totalPeople <= availableInSailTotal || t('step1_activitySelection.errors.totalExceedsBoatCapacity', { count: availableInSailTotal });
                                    }
                                }
                            })}
                            error={errors.num_people_sail?.message}
                        />


                    </div>
                    <div className="action-button-container">
                        <Button type="submit" variant="primary" shape="default" disabled={isLoading}>
                            {isLoading ? t('buttons.loading') : t('buttons.checkAvailability')}
                        </Button>
                    </div>
                </form>
            </div>
            <div className="cruise-results-container">
                <h3 className="results-title">{t('step1_activitySelection.resultsTitle')}</h3>
                {displayableCruises.length === 0 ? (
                    <div className="results-placeholder">
                        <span className="warning-circle">!</span>
                        {message}
                    </div>
                ) : (
                    <div className="cards-grid">
                        {displayableCruises.map(cruise => (
                            <CruiseResultCard
                                key={cruise.cruiseId}
                                {...cruise}
                                isSelected={selectedCruise?.cruiseId === cruise.cruiseId}
                                onSelect={() => handleSelectCruise(cruise)}
                            />
                        ))}
                    </div>
                )}

                {step1Data.searchQuery && (
                    <div className="open-new-cruise-container">
                        <Button variant="nav-secondary" onClick={handleOpenNewCruiseModal}>
                            {t('buttons.openNewCruise')}
                        </Button>
                    </div>
                )}
            </div>


            {step1Data.searchQuery && (
                <CreateNewCruiseModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleCreateNewCruise}
                    initialData={step1Data.searchQuery}
                />
            )}
        </div>
    );
};

export default Step1_ActivitySelection;