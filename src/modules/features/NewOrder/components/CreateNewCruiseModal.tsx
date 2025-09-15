// src/modules/features/NewOrder/components/CreateNewCruiseModal.tsx

import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Dropdown from '@components/ui/Dropdown';
import { IFormInputStep1, NewCruiseDetails } from '../types';
import { useAppSelector, useAppDispatch } from '../../../../store/reduxHooks';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: NewCruiseDetails) => void;
    initialData: IFormInputStep1; 
}

interface IFormInputModal {
    isPrivateGroup: boolean;
    requiresOrcaEscort: boolean;
    boatId: string;

}

const CreateNewCruiseModal: React.FC<Props> = ({ isOpen, onClose, onSubmit, initialData }) => {
    const { register, handleSubmit } = useForm<IFormInputModal>({
        defaultValues: {
            isPrivateGroup: false,
            requiresOrcaEscort: false,
        }
    });

    const { t } = useTranslation();
    const { computed: computedMetadata } = useAppSelector((state) => state.metadata);
    const { data: rawMetadata } = useAppSelector((state) => state.metadata);

    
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

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>{t('createNewCruiseModal.title')}</h3>
                <p>{t('createNewCruiseModal.description', { date: initialData.date, time: initialData.time })}</p>
                <form onSubmit={handleSubmit(handleFormSubmit)}>
                    <div className="form-grid">
                        
                        <Dropdown
                            label={t('createNewCruiseModal.boatSelection')}
                            options={availableBoatsForActivity}
                            isRequired={true}
                            {...register("boatId", { required: t('common.fieldIsRequired') })}
                        />

                        <label>
                            <input type="checkbox" {...register("isPrivateGroup")} />
                            {t('createNewCruiseModal.isPrivateGroup')}
                        </label>
                        <label>
                            <input type="checkbox" {...register("requiresOrcaEscort")} />
                            {t('createNewCruiseModal.requiresOrcaEscort')}
                        </label>
                    </div>
                    <div className="modal-actions">
                        <Button type="button" variant="secondary" onClick={onClose}>{t('buttons.cancel')}</Button>
                        <Button type="submit" variant="primary">{t('buttons.createCruise')}</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateNewCruiseModal;