// src/modules/features/NewOrder/components/Step1_ActivitySelection.tsx 

import React, { useEffect, useState, useMemo } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import Input from '@components/ui/Input';
import Dropdown from '@components/ui/Dropdown';
import Button from '@components/ui/Button';
import './Step1_ActivitySelection.css';
import CruiseResultCard from './CruiseResultCard';
import { CruiseData, IFormInputStep1 } from '../types';

const mockSearchResults = {
    exactMatch: { cruiseId: 1042, activityType: 'בננות', time: '13:30', participants: 5, populationType: 'משפחות', status: 'exact' as const },
    halfHourBefore: [{ cruiseId: 1039, activityType: 'בננות', time: '13:00', participants: 3, populationType: 'משפחות', status: 'before' as const }],
    halfHourAfter: [{ cruiseId: 1045, activityType: 'קיאקים', time: '14:00', participants: 4, populationType: 'קבוצות', status: 'after' as const }],
};

interface Step1Props {
    onSelectionChange: (isSelectionMade: boolean) => void;
}

const Step1_ActivitySelection: React.FC<Step1Props> = ({ onSelectionChange }) => {
    const { t } = useTranslation();

    const populationTypes = useMemo(() => [
        { value: 'families', label: t('enums.populationTypes.families') },
        { value: 'women_only', label: t('enums.populationTypes.women_only') },
        { value: 'groups', label: t('enums.populationTypes.groups') },
    ], [t]);

    const activityTypes = useMemo(() => [
        { value: 'bananas', label: t('enums.activityTypes.bananas') },
        { value: 'tubes', label: t('enums.activityTypes.tubes') },
        { value: 'kayaks', label: t('enums.activityTypes.kayaks') },
    ], [t]);

    const { register, handleSubmit, formState: { errors } } = useForm<IFormInputStep1>({
        // defaultValues: { date: new Date().toISOString().split('T')[0] }
        defaultValues: {
            date: ''
        },
        mode: 'onTouched'
    });

    const [searchResults, setSearchResults] = useState<typeof mockSearchResults | null>(null);
    const [selectedCruiseId, setSelectedCruiseId] = useState<number | null>(null);
    const [message, setMessage] = useState<string>(t('step1_activitySelection.placeholderMessage'));

    useEffect(() => {
        setMessage(t('step1_activitySelection.placeholderMessage'));
    }, [t]);

    const onSubmit: SubmitHandler<IFormInputStep1> = (data) => {
        console.log('Searching for cruises with data:', data);
        setTimeout(() => {
            setSearchResults(mockSearchResults);
            if (mockSearchResults?.exactMatch) {
                setSelectedCruiseId(mockSearchResults.exactMatch.cruiseId);
            }
        }, 500);
    };

    useEffect(() => {
        onSelectionChange(selectedCruiseId !== null);
    }, [selectedCruiseId, onSelectionChange]);

    const exactMatch = searchResults?.exactMatch;
    const beforeCruises = searchResults?.halfHourBefore || [];
    const afterCruises = searchResults?.halfHourAfter || [];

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
                            options={populationTypes}
                            isRequired={true}
                            {...register("populationType", { required: t('common.fieldIsRequired') })}
                            error={errors.populationType?.message}
                        />
                        <Dropdown
                            label={t('step1_activitySelection.labels.activityType')}
                            options={activityTypes}
                            isRequired={true}
                            {...register("activityType", { required: t('common.fieldIsRequired') })}
                            error={errors.activityType?.message}
                        />
                        <Input
                            label={t('step1_activitySelection.labels.participantsActivity')}
                            type="number"
                            isRequired={true}
                            {...register("participantsActivity", {
                                required: t('common.fieldIsRequired'),
                                min: { value: 1, message: t('common.valueMustBeAtLeast', { value: 1 }) }
                            })}
                            error={errors.participantsActivity?.message}
                        />

                        <Input
                            label={t('step1_activitySelection.labels.participantsBoat')}
                            type="number"
                            {...register("participantsBoat", {
                                min: { value: 1, message: t('common.valueMustBeAtLeast', { value: 1 }) }
                            })}
                            error={errors.participantsBoat?.message}
                        />

                    </div>
                    <div className="action-button-container">
                        <Button type="submit" variant="primary" shape="default">{t('buttons.checkAvailability')}</Button>
                    </div>
                </form>
            </div>
            <div className="cruise-results-container">

                <h3 className="results-title">{t('step1_activitySelection.resultsTitle')}</h3>
                {!searchResults ? (
                    <div className="results-placeholder">
                        <span className="warning-circle">!</span>
                        {message}
                    </div>
                ) : (
                    <div className="cards-grid">
                        {exactMatch && <CruiseResultCard {...exactMatch} isSelected={selectedCruiseId === exactMatch.cruiseId} onSelect={() => setSelectedCruiseId(exactMatch.cruiseId)} />}
                        {beforeCruises.map(cruise => <CruiseResultCard key={cruise.cruiseId} {...cruise} isSelected={selectedCruiseId === cruise.cruiseId} onSelect={() => setSelectedCruiseId(cruise.cruiseId)} />)}
                        {afterCruises.map(cruise => <CruiseResultCard key={cruise.cruiseId} {...cruise} isSelected={selectedCruiseId === cruise.cruiseId} onSelect={() => setSelectedCruiseId(cruise.cruiseId)} />)}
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