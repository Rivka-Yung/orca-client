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
import {
    setCruiseSelection,
    setStep1Data,
    selectStep1Data,
    selectCruiseSelection,
    invalidateSearchResults,
    setVirtualCruise,
    selectVirtualCruise,
    updateParticipants,
} from '../../../../store/slices/newOrder/orderSlice';
import { setStepCompletion } from '../../../../store/slices/newOrder/stepperSlice';
import bookingService from '../../../../services/newOrder.service';
import {
    CruiseData,
    IFormInputStep1,
    CheckAvailabilityParams,
    AvailableSail,
    CruiseSelectionData,
    NewCruiseDetails
} from '../types';

const Step1_ActivitySelection: React.FC = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const { data: metadata, metadata: metadataMaps } = useAppSelector((state: RootState) => state.metadata);
    const step1Data = useAppSelector(selectStep1Data);
    const cruiseSelection = useAppSelector(selectCruiseSelection);
    const virtualCruiseData = useAppSelector(selectVirtualCruise);

    const { register, handleSubmit, formState: { errors, isValid }, getValues, watch, trigger, reset } = useForm<IFormInputStep1>({
        mode: 'onChange',
        defaultValues: step1Data.searchQuery || undefined
    });

    useEffect(() => {
        if (step1Data.searchQuery) {
            reset(step1Data.searchQuery);
        }
    }, [step1Data.searchQuery, reset]);

    useEffect(() => {
        return () => {
            if (step1Data.searchQuery) {
                const formState = getValues();
                const { num_people_activity, num_people_sail } = formState;
                dispatch(updateParticipants({
                    num_people_activity: Number(num_people_activity) || 0,
                    num_people_sail: Number(num_people_sail) || 0
                }));
            }
        };
    }, [dispatch, getValues, step1Data.searchQuery]);

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const displayableCruises = useMemo(() => {
        const searchResults = step1Data.searchResults || [];
        if (virtualCruiseData) {
            return [virtualCruiseData.displayData, ...searchResults.filter(c => c.cruiseId !== -1)];
        }
        return searchResults;
    }, [virtualCruiseData, step1Data.searchResults]);

    const selectedCruise = useMemo(() => {
        if (cruiseSelection?.selectionType === 'NEW_CRUISE' && virtualCruiseData) {
            return virtualCruiseData.displayData;
        }
        if (cruiseSelection?.selectionType === 'EXISTING_CRUISE' && displayableCruises) {
            return displayableCruises.find(c => c.cruiseId === cruiseSelection.cruiseId) || null;
        }
        return null;
    }, [cruiseSelection, virtualCruiseData, displayableCruises]);

    const availableInActivity = selectedCruise ? selectedCruise.available_activity_seats : Infinity;
    const availableInSailTotal = selectedCruise ? selectedCruise.available_sail_seats : Infinity;

    useEffect(() => {
        dispatch(setStepCompletion({ step: 1, isComplete: !!cruiseSelection && isValid }));
    }, [cruiseSelection, isValid, dispatch]);

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            const searchFields = ['date', 'time', 'activity_id', 'population_type_id'];
            if (name && searchFields.includes(name) && step1Data.searchQuery) {
                const isSearchDataChanged =
                    value.date !== step1Data.searchQuery.date ||
                    value.time !== step1Data.searchQuery.time ||
                    value.activity_id !== step1Data.searchQuery.activity_id ||
                    value.population_type_id !== step1Data.searchQuery.population_type_id;

                if (isSearchDataChanged) {
                    dispatch(invalidateSearchResults());
                    setMessage(t('step1_activitySelection.searchAgainMessage'));
                }
            }
            if (name === 'num_people_activity' || name === 'num_people_sail') {
                trigger("num_people_activity");
                trigger("num_people_sail");
            }
        });
        return () => subscription.unsubscribe();
    }, [watch, step1Data.searchQuery, dispatch, t, trigger]);

    const populationTypesOptions = useMemo(() => metadata.populationTypes.map(pt => ({ value: String(pt.id), label: pt.name })), [metadata.populationTypes]);
    const activityTypesOptions = useMemo(() => metadata.activities.map(act => ({ value: String(act.id), label: act.name })), [metadata.activities]);

    const handleSelectCruise = (cruise: CruiseData) => {
        if (cruise.status === 'new' && virtualCruiseData) {
            dispatch(setCruiseSelection({ selectionType: 'NEW_CRUISE', details: virtualCruiseData.details }));
        } else {
            dispatch(setCruiseSelection({
                selectionType: 'EXISTING_CRUISE',
                cruiseId: cruise.cruiseId,
                time: cruise.time,
                date: getValues("date"),
            }));
        }
    };

    const handleOpenModal = () => setIsModalOpen(true);

    const handleCreateOrUpdateCruise = (data: NewCruiseDetails) => {
        setMessage('');
        const selectedBoat = metadata.boats.find(b => b.id === data.boatId);
        const selectedActivity = metadata.activities.find(a => a.id === data.activityId);
        const selectedPopulation = metadata.populationTypes.find(p => p.id === data.populationTypeId);

        if (!selectedBoat || !selectedActivity || !selectedPopulation) {
            console.error("Could not find metadata for new cruise details");
            setMessage(t('common.searchError'));
            return;
        }

        const boatCapacity = metadataMaps.boat_capacity[selectedBoat.name] || 0;

        const activityMaxCapacity = metadataMaps.activity_max_capacity[selectedActivity.name] || boatCapacity;

        const displayData: CruiseData = {
            cruiseId: -1,
            time: data.plannedStartTime,
            activityType: selectedActivity.name,
            populationType: selectedPopulation.name,
            available_sail_seats: boatCapacity - (data.requiresOrcaEscort ? 1 : 0),
            available_activity_seats: Math.min(boatCapacity, activityMaxCapacity),
            current_sail_occupancy: 0,
            current_activity_occupancy: 0,
            status: 'new',
            participants: 0,
        };

        dispatch(setVirtualCruise({ details: data, displayData }));
        dispatch(setCruiseSelection({ selectionType: 'NEW_CRUISE', details: data }));
    };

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

        try {
            const results = await bookingService.checkAvailability(params);
            const transformCruise = (cruise: AvailableSail, status: 'exact' | 'before' | 'after'): CruiseData => ({
                ...cruise,
                status,
                participants: cruise.current_activity_occupancy + cruise.current_sail_occupancy
            });

            const allCruises: CruiseData[] = [
                ...(results.exactMatch?.map(c => transformCruise(c, 'exact')) || []),
                ...(results.halfHourBefore?.map(c => transformCruise(c, 'before')) || []),
                ...(results.halfHourAfter?.map(c => transformCruise(c, 'after')) || [])
            ];

            dispatch(setStep1Data({ searchQuery: data, searchResults: allCruises }));
            setMessage(allCruises.length === 0 ? t('step1_activitySelection.noResultsMessage') : '');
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
                        <Input label={t('step1_activitySelection.labels.date')} type="date" isRequired={true} {...register("date", { required: t('common.fieldIsRequired') })} error={errors.date?.message} />
                        <Input label={t('step1_activitySelection.labels.time')} type="time" isRequired={true} {...register("time", { required: t('common.fieldIsRequired') })} error={errors.time?.message} />
                        <Dropdown label={t('step1_activitySelection.labels.populationType')} options={populationTypesOptions} isRequired={true} {...register("population_type_id", { required: t('common.fieldIsRequired') })} error={errors.population_type_id?.message} />
                        <Dropdown label={t('step1_activitySelection.labels.activityType')} options={activityTypesOptions} isRequired={true} {...register("activity_id", { required: t('common.fieldIsRequired') })} error={errors.activity_id?.message} />
                        <Input label={t('step1_activitySelection.labels.participantsActivity')} type="number" isRequired={true} {...register("num_people_activity", { required: t('common.fieldIsRequired'), valueAsNumber: true, min: { value: 1, message: t('common.valueMustBeAtLeast', { value: 1 }) }, max: { value: availableInActivity, message: t('step1_activitySelection.errors.tooManyParticipantsActivity', { count: availableInActivity }) }, validate: { totalCapacity: value => ((value || 0) + (getValues("num_people_sail") || 0)) <= availableInSailTotal || t('step1_activitySelection.errors.totalExceedsBoatCapacity', { count: availableInSailTotal }) } })} error={errors.num_people_activity?.message} />
                        <Input label={t('step1_activitySelection.labels.participantsBoat')} type="number" {...register("num_people_sail", { valueAsNumber: true, min: { value: 0, message: t('common.valueMustBeAtLeast', { value: 0 }) }, validate: { totalCapacity: value => ((getValues("num_people_activity") || 0) + (value || 0)) <= availableInSailTotal || t('step1_activitySelection.errors.totalExceedsBoatCapacity', { count: availableInSailTotal }) } })} error={errors.num_people_sail?.message} />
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
                {displayableCruises.length === 0 && !isLoading ? (
                    <div className="results-placeholder"><span className="warning-circle">!</span>{message}</div>
                ) : (
                    <div className="cards-grid">
                        {displayableCruises.map(cruise => (
                            <CruiseResultCard
                                key={cruise.cruiseId === -1 ? 'new-cruise' : cruise.cruiseId}
                                {...cruise}
                                isSelected={
                                    (cruiseSelection?.selectionType === 'EXISTING_CRUISE' && cruiseSelection.cruiseId === cruise.cruiseId) ||
                                    (cruiseSelection?.selectionType === 'NEW_CRUISE' && cruise.status === 'new')
                                }
                                onSelect={() => handleSelectCruise(cruise)}
                                onEdit={handleOpenModal}
                            />
                        ))}
                    </div>
                )}
                {step1Data.searchQuery && !virtualCruiseData && (
                    <div className="open-new-cruise-container">
                        <Button variant="nav-secondary" onClick={handleOpenModal}>
                            {t('buttons.openNewCruise')}
                        </Button>
                    </div>
                )}
            </div>
            {step1Data.searchQuery && (
                <CreateNewCruiseModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleCreateOrUpdateCruise}
                    initialData={step1Data.searchQuery}
                    editData={cruiseSelection?.selectionType === 'NEW_CRUISE' ? cruiseSelection.details : null}
                />
            )}
        </div>
    );
};

export default Step1_ActivitySelection;