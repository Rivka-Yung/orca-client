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
import { selectStep1Data, selectCruiseSelection } from '../../../../store/slices/newOrder/orderSlice';
import bookingService from '../../../../services/newOrder.service';
import {
    CruiseData,
    IFormInputStep1,
    CheckAvailabilityParams,
    AvailableSailResponse,
    CruiseSelectionData,
    NewCruiseDetails
} from '../types';

const Step1_ActivitySelection: React.FC = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const metadata = useAppSelector((state: RootState) => state.metadata.data);

    const step1Data = useAppSelector(selectStep1Data);
    const cruiseSelection = useAppSelector(selectCruiseSelection);

    
    const { register, handleSubmit, formState: { errors }, getValues, watch, trigger } = useForm<IFormInputStep1>({
        defaultValues: step1Data.searchQuery || { date: '' },
        mode: 'onChange'
    });

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');
    const [displayableCruises, setDisplayableCruises] = useState<CruiseData[]>([]);
    const [selectedCruise, setSelectedCruise] = useState<CruiseData | null>(null);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const numPeopleActivity = watch("num_people_activity");
    const numPeopleSail = watch("num_people_sail");

    useEffect(() => {
       
        trigger("num_people_activity");
        trigger("num_people_sail");
    }, [numPeopleActivity, numPeopleSail, selectedCruise, trigger]);

    const availableInActivity = selectedCruise ? selectedCruise.available_activity_seats : Infinity;
    const availableInSailTotal = selectedCruise ? selectedCruise.available_sail_seats : Infinity;

    useEffect(() => {

        if (step1Data.searchResults) {
            setDisplayableCruises(step1Data.searchResults);
        }

        if (cruiseSelection) {
            if (cruiseSelection.selectionType === 'EXISTING_CRUISE' && step1Data.searchResults) {
                const previouslySelected = step1Data.searchResults.find(
                    c => c.cruiseId === cruiseSelection.cruiseId
                );
                if (previouslySelected) {
                    setSelectedCruise(previouslySelected);
                }
            } else if (cruiseSelection.selectionType === 'NEW_CRUISE') {
                setMessage(t('step1_activitySelection.newCruiseSelected', {
                    date: cruiseSelection.details.sailDate,
                    time: cruiseSelection.details.plannedStartTime
                }));
            }
        } else if (!step1Data.searchResults) {
            setMessage(t('step1_activitySelection.placeholderMessage'));
        }
    }, []);

    const populationTypesOptions = useMemo(() => {
        if (!metadata.populationTypes) return [];
        return metadata.populationTypes.map(pt => ({ value: pt.id.toString(), label: pt.name }));
    }, [metadata.populationTypes]);

    const activityTypesOptions = useMemo(() => {
        if (!metadata.activities) return [];
        return metadata.activities.map(act => ({ value: act.id.toString(), label: act.name }));
    }, [metadata.activities]);

    const handleSelectCruise = (cruise: CruiseData) => {
        setSelectedCruise(cruise);
        dispatch(setStepCompletion({ step: 1, isComplete: true }));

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
        const selectionData: CruiseSelectionData = {
            selectionType: 'NEW_CRUISE',
            details: data,
        };
        dispatch(setCruiseSelection(selectionData));
        dispatch(setStepCompletion({ step: 1, isComplete: true }));
        setDisplayableCruises([]);
        setSelectedCruise(null);
        setMessage(t('step1_activitySelection.newCruiseSelected', { date: data.sailDate, time: data.plannedStartTime }));
    };

    const onSubmit: SubmitHandler<IFormInputStep1> = async (data) => {
        setIsLoading(true);
        setDisplayableCruises([]);
        setSelectedCruise(null);
        dispatch(setStepCompletion({ step: 1, isComplete: false }));
        dispatch(setCruiseSelection(null));

        const params: CheckAvailabilityParams = {
            date: data.date,
            time: data.time,
            population_type_id: parseInt(data.population_type_id, 10),
            activity_id: parseInt(data.activity_id, 10),
            num_people_activity: Number(data.num_people_activity),
            num_people_sail: data.num_people_sail ? Number(data.num_people_sail) : 0
        };

        try {
            const results: AvailableSailResponse = await bookingService.checkAvailability(params);
            const transformedCruises: CruiseData[] = [];

            if (results.exactMatch) {
                transformedCruises.push({
                    ...results.exactMatch,
                    status: 'exact',
                    participants: results.exactMatch.num_people_activity + results.exactMatch.num_people_sail,
                });
            }
            results.halfHourBefore?.forEach(cruise => {
                transformedCruises.push({
                    ...cruise,
                    status: 'before',
                    participants: cruise.num_people_activity + cruise.num_people_sail,
                });
            });
            results.halfHourAfter?.forEach(cruise => {
                transformedCruises.push({
                    ...cruise,
                    status: 'after',
                    participants: cruise.num_people_activity + cruise.num_people_sail,
                });
            });

            dispatch(setStep1Data({ searchQuery: data, searchResults: transformedCruises }));

            setDisplayableCruises(transformedCruises);
            if (transformedCruises.length === 0) {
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
                        {/* <Input
                            label={t('step1_activitySelection.labels.participantsActivity')}
                            type="number"
                            isRequired={true}
                            {...register("num_people_activity", {
                                required: t('common.fieldIsRequired'),
                                min: { value: 1, message: t('common.valueMustBeAtLeast', { value: 1 }) }
                            })}
                            error={errors.num_people_activity?.message}
                        />
                        <Input
                            label={t('step1_activitySelection.labels.participantsBoat')}
                            type="number"
                            {...register("num_people_sail", {
                                min: { value: 1, message: t('common.valueMustBeAtLeast', { value: 1 }) }
                            })}
                            error={errors.num_people_sail?.message}
                        /> */}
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