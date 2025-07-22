// src/modules/features/NewOrder/components/Step1_ActivitySelection.tsx 

import React, { useEffect, useState, useMemo } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import Input from '@components/ui/Input';
import Dropdown from '@components/ui/Dropdown';
import Button from '@components/ui/Button';
import './Step1_ActivitySelection.css';
import CruiseResultCard from './CruiseResultCard';
import { CruiseData, IFormInputStep1, CheckAvailabilityParams, AvailableSailResponse } from '../types';
import { useAppSelector } from '../../../../hooks/reduxHooks';
import { RootState } from '../../../../store/store';
import bookingService from '../../../../services/newOrder.service';

// const mockSearchResults = {
//     exactMatch: { cruiseId: 1042, activityType: 'בננות', time: '13:30', participants: 5, populationType: 'משפחות', status: 'exact' as const },
//     halfHourBefore: [{ cruiseId: 1039, activityType: 'בננות', time: '13:00', participants: 3, populationType: 'משפחות', status: 'before' as const }],
//     halfHourAfter: [{ cruiseId: 1045, activityType: 'קיאקים', time: '14:00', participants: 4, populationType: 'קבוצות', status: 'after' as const }],
// };

interface Step1Props {
    onSelectionChange: (isSelectionMade: boolean) => void;
}

const Step1_ActivitySelection: React.FC<Step1Props> = ({ onSelectionChange }) => {
    const { t } = useTranslation();

    // const populationTypes = useMemo(() => [
    //     { value: 'families', label: t('enums.populationTypes.families') },
    //     { value: 'women_only', label: t('enums.populationTypes.women_only') },
    //     { value: 'groups', label: t('enums.populationTypes.groups') },
    // ], [t]);

    // const activityTypes = useMemo(() => [
    //     { value: 'bananas', label: t('enums.activityTypes.bananas') },
    //     { value: 'tubes', label: t('enums.activityTypes.tubes') },
    //     { value: 'kayaks', label: t('enums.activityTypes.kayaks') },
    // ], [t]);

    const metadata = useAppSelector((state: RootState) => state.metadata.data);

    const populationTypesOptions = useMemo(() => {
        // ודאי שהנתונים קיימים לפני שאת מנסה למפות אותם
        if (!metadata.populationTypes) return [];
        return metadata.populationTypes.map(pt => ({
            value: pt.id.toString(), // ה-value יהיה ה-ID המספרי
            label: pt.name,          // ה-label יהיה השם לתצוגה
        }));
    }, [metadata.populationTypes]);

    const activityTypesOptions = useMemo(() => {
        if (!metadata.activities) return [];
        return metadata.activities.map(act => ({
            value: act.id.toString(),
            label: act.name,
        }));
    }, [metadata.activities])

    const { register, handleSubmit, formState: { errors } } = useForm<IFormInputStep1>({
        // defaultValues: { date: new Date().toISOString().split('T')[0] }
        defaultValues: {
            date: ''
        },
        mode: 'onTouched'
    });

    const [searchResults, setSearchResults] = useState<AvailableSailResponse | null>(null);
    const [selectedCruiseId, setSelectedCruiseId] = useState<number | null>(null);
    const [message, setMessage] = useState<string>(t('step1_activitySelection.placeholderMessage'));

    useEffect(() => {
        setMessage(t('step1_activitySelection.placeholderMessage'));
    }, [t]);

    // const onSubmit: SubmitHandler<IFormInputStep1> = (data) => {
    //     console.log('Searching for cruises with data:', data);
    //     setTimeout(() => {
    //         setSearchResults(mockSearchResults);
    //         if (mockSearchResults?.exactMatch) {
    //             setSelectedCruiseId(mockSearchResults.exactMatch.cruiseId);
    //         }
    //     }, 500);
    // };




    const [isLoading, setIsLoading] = useState<boolean>(false);


    const onSubmit: SubmitHandler<IFormInputStep1> = async (data) => {
        // setIsLoading(true);
        setSearchResults(null);
        setSelectedCruiseId(null);

        const params: CheckAvailabilityParams = {
            date: data.date,
            time: data.time,
            population_type_id: parseInt(data.population_type_id, 10),
            activity_id: parseInt(data.activity_id, 10),
            num_people_activity: Number(data.num_people_activity),
            num_people_sail: data.num_people_sail ? Number(data.num_people_sail) : 0
        };

        console.log('Submitting to the REAL server with params:', params);

        try {

            const results: AvailableSailResponse = await bookingService.checkAvailability(params);

            console.log('Received from server:', results);
            setSearchResults(results);

            if (results.exactMatch) {
                setSelectedCruiseId(results.exactMatch.cruiseId);
            }

        } catch (error) {
            console.error("Failed to check availability:", error);

            setMessage("An error occurred while searching. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };


    useEffect(() => {
        onSelectionChange(selectedCruiseId !== null);
    }, [selectedCruiseId, onSelectionChange]);


    const exactMatch = searchResults?.exactMatch;
    const beforeCruises = searchResults?.halfHourBefore || [];
    const afterCruises = searchResults?.halfHourAfter || [];


    console.log("Rendering with:", {
        hasSearchResults: !!searchResults,
        exactMatch,
        beforeCruises,
        afterCruises
    });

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
                        />

                    </div>
                    <div className="action-button-container">
                        <Button type="submit" variant="primary" shape="default"> {isLoading ? t('buttons.loading') : t('buttons.checkAvailability')}</Button>
                    </div>
                </form>
            </div>
            <div className="cruise-results-container">

                <h3 className="results-title">{t('step1_activitySelection.resultsTitle')}</h3>
                {!searchResults || !searchResults?.exactMatch ?(
                    <div className="results-placeholder">
                        <span className="warning-circle">!</span>
                        {message}
                    </div>
                ) : (
                    // <div className="cards-grid">
                    //     {exactMatch && <CruiseResultCard {...exactMatch} isSelected={selectedCruiseId === exactMatch.cruiseId} onSelect={() => setSelectedCruiseId(exactMatch.cruiseId)} />}
                    //     {beforeCruises.map(cruise => <CruiseResultCard key={cruise.cruiseId} {...cruise} isSelected={selectedCruiseId === cruise.cruiseId} onSelect={() => setSelectedCruiseId(cruise.cruiseId)} />)}
                    //     {afterCruises.map(cruise => <CruiseResultCard key={cruise.cruiseId} {...cruise} isSelected={selectedCruiseId === cruise.cruiseId} onSelect={() => setSelectedCruiseId(cruise.cruiseId)} />)}
                    // </div>
                    <div className="cards-grid">
                        {exactMatch && (
                            <CruiseResultCard
                                // props שקיימים בשני המקומות
                                cruiseId={exactMatch.cruiseId}
                                time={exactMatch.time}
                                activityType={exactMatch.activityType}
                                populationType={exactMatch.populationType}
                                // props שצריך לחשב או להוסיף
                                status="exact"
                                participants={exactMatch.num_people_activity + exactMatch.num_people_sail}
                                // props של ה-UI
                                isSelected={selectedCruiseId === exactMatch.cruiseId}
                                onSelect={() => setSelectedCruiseId(exactMatch.cruiseId)}
                            />
                        )}

                        {beforeCruises.map(cruise => (
                            <CruiseResultCard
                                key={cruise.cruiseId}
                                // props שקיימים בשני המקומות
                                cruiseId={cruise.cruiseId}
                                time={cruise.time}
                                activityType={cruise.activityType}
                                populationType={cruise.populationType}
                                // props שצריך לחשב או להוסיף
                                status="before"
                                participants={cruise.num_people_activity + cruise.num_people_sail}
                                // props של ה-UI
                                isSelected={selectedCruiseId === cruise.cruiseId}
                                onSelect={() => setSelectedCruiseId(cruise.cruiseId)}
                            />
                        ))}

                        {afterCruises.map(cruise => (
                            <CruiseResultCard
                                key={cruise.cruiseId}
                                // props שקיימים בשני המקומות
                                cruiseId={cruise.cruiseId}
                                time={cruise.time}
                                activityType={cruise.activityType}
                                populationType={cruise.populationType}
                                // props שצריך לחשב או להוסיף
                                status="after"
                                participants={cruise.num_people_activity + cruise.num_people_sail}
                                // props של ה-UI
                                isSelected={selectedCruiseId === cruise.cruiseId}
                                onSelect={() => setSelectedCruiseId(cruise.cruiseId)}
                            />
                        ))}
                    </div>

                )}
                {searchResults && (
                    <div className="open-new-cruise-container">
                        <Button variant="nav-secondary">{t('buttons.openNewCruise')}</Button>
                    </div>
                )}
            </div>
        </div>
    );
};
export default Step1_ActivitySelection;