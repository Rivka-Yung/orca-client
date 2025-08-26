// src/modules/features/NewOrder/components/Step2_CustomerDetails.tsx

import React, { useState, useEffect, useImperativeHandle, forwardRef } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import Input from "@components/ui/Input";
import Button from '@components/ui/Button';
import TextArea from '@components/ui/TextArea';
import Checkbox from '@components/ui/Checkbox';
import Dropdown from '@components/ui/Dropdown';
import './Step2_CustomerDetails.css';

import ExistingCustomerPopup from './ExistingCustomerPopup';

import bookingService from '../../../../services/newOrder.service';
import { ExistingCustomer } from '../types';

import { useAppDispatch, useAppSelector } from '../../../../store/reduxHooks';
import { setStepCompletion } from '../../../../store/slices/newOrder/stepperSlice';
import { setCustomerAndPaymentDetails } from '../../../../store/slices/newOrder/orderSlice';
import { selectCustomerDetails, selectPaymentDetails, selectStep1Data, selectCruiseSelection } from '../../../../store/slices/newOrder/orderSlice';
import { selectMetadata } from '../../../../store/slices/metadata/metadataSlice';
import { IFormInputStep2 } from '../types';


export interface Step2Ref {
    triggerSave: () => void;
}

const Step2_CustomerDetails = forwardRef<Step2Ref, {}>((props, ref) => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();


    const customerDetails = useAppSelector(selectCustomerDetails);
    const paymentDetails = useAppSelector(selectPaymentDetails);
    const step1Data = useAppSelector(selectStep1Data);
    const metadata = useAppSelector(selectMetadata);
    const cruiseSelection = useAppSelector(selectCruiseSelection);

    console.log("metadata in step2:", metadata.activity_prices["טורנדו אקסטרים"]);
    console.log("step1 data in step2:", step1Data.searchQuery?.num_people_activity);


    const {
        register,
        formState: { errors, isValid },
        watch,
        setValue,
        getValues,
    } = useForm<IFormInputStep2>({
        mode: "onChange",
        defaultValues: {
            customer: customerDetails || {},

            payment: paymentDetails || {
                method: '',
                finalAmount: 0,
            }
        }
    });


    useEffect(() => {
        dispatch(setStepCompletion({ step: 2, isComplete: isValid }));
    }, [isValid, dispatch]);


    useImperativeHandle(ref, () => ({
        triggerSave: () => {
            const currentData = getValues();
            dispatch(setCustomerAndPaymentDetails(currentData));
        }
    }));


    const paymentMethods = [
        { value: 'credit_card', label: t('enums.paymentMethods.creditCard') },
        { value: 'cash', label: t('enums.paymentMethods.cash') },
    ];

    const [isCustomerFound, setIsCustomerFound] = useState<boolean | null>(!!customerDetails?.name);
    const [feedbackMessage, setFeedbackMessage] = useState<string>("");
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const handleCustomerFound = (customer: ExistingCustomer) => {
        console.log("Existing customer found:", customer);
        setValue("customer.name", customer.name, { shouldValidate: true });
        setValue("customer.phone", customer.phone_number, { shouldValidate: true });
        setValue("customer.email", customer.email || "", { shouldValidate: true });
        setValue("customer.whatsApp", !!customer.whatsApp, { shouldValidate: true });
        setValue("customer.notes", customer.notes || "", { shouldValidate: true });



        setIsCustomerFound(true);
        setFeedbackMessage(t('step2_customerDetails.feedback.customerFound'));
        setTimeout(() => setFeedbackMessage(""), 4000);
    };


    return (
        <>
            <form className="customer-details-form">
                <div className="form-section">
                    <div className="grid-content-wrapper">
                        <h3 className="section-title">{t('step2_customerDetails.customerDetailsTitle')}</h3>
                        <div className="connect-button-wrapper">
                            <Button
                                type="button"
                                variant="nav-secondary"
                                size="small"
                                shape="default"
                                onClick={() => setIsPopupOpen(true)}
                            >
                                {t('step2_customerDetails.existingCustomer.connectButton')}
                            </Button>
                        </div>


                        <div className="customer-name-field">
                            <Input
                                label={t('step2_customerDetails.labels.customerName')}
                                type="text"
                                disabled={isCustomerFound === true}
                                isRequired={true}
                                {...register("customer.name", { required: t('common.fieldIsRequired') })}
                                error={errors.customer?.name?.message}
                            />
                        </div>
                        

                        <div className="phone-field-wrapper">
                            <Input
                                label={t('step2_customerDetails.labels.phone')}
                                type="tel"
                                isRequired={true}
                                {...register("customer.phone", { required: t('common.fieldIsRequired'), pattern: { value: /^\d{10}$/, message: t('common.invalidPhoneNumber') } })}
                                error={errors.customer?.phone?.message}
                            />
                            {/* {feedbackMessage && <div className={`feedback-message ${isCustomerFound ? 'found' : 'not-found'}`}>{feedbackMessage}</div>} */}
                        </div>




                        <div className="email-field">
                            <Input
                                label={t('step2_customerDetails.labels.email')}
                                type="email"
                                {...register("customer.email")}
                                error={errors.customer?.email?.message}
                            />
                        </div>

                        <div className="whatsApp-checkbox">
                            <Checkbox label={t('step2_customerDetails.labels.receiveWhatsApp')} {...register("customer.whatsApp")} />
                        </div>

                        <div className="phone-checkbox">
                            <Checkbox label={t('step2_customerDetails.labels.isPhoneOrder')} {...register("customer.isPhoneOrder")} />
                        </div>

                        <div className="notes-field">
                            <TextArea
                                label={t('step2_customerDetails.labels.notes')}
                                placeholder={t('step2_customerDetails.placeholders.orderNotes')}
                                rows={5}
                                {...register("customer.notes")}
                            />
                        </div>
                    </div>
                </div>
                <div className='form-section-2'>
                    <h3 className="section-title">{t('step2_customerDetails.paymentTitle')}</h3>
                    {/* זמני */}
                    <p className="total-amount-text">{t('step2_customerDetails.totalAmount')}:  {step1Data?.searchQuery?.num_people_activity && step1Data?.searchQuery?.num_people_sail && cruiseSelection?.activityType
                        ? step1Data.searchQuery.num_people_activity * metadata.activity_prices[cruiseSelection.activityType] + (step1Data?.searchQuery?.num_people_sail * metadata.activity_prices[`${t('step2_customerDetails.columnBoat')}`])
                        : 0}  ₪</p>


                    <div className="payment-fields-container">


                        <div className="input-with-currency-wrapper">
                            <Input
                                label={t('step2_customerDetails.labels.finalAmount')}
                                type="number"
                                isRequired={true}
                                {...register("payment.finalAmount", {
                                    required: t('common.fieldIsRequired'),
                                    valueAsNumber: true,
                                    min: { value: 0, message: t('common.valueMustBeAtLeast', { value: 0 }) }
                                })}
                                error={errors.payment?.finalAmount?.message}
                            />
                            <span className="currency-symbol">₪</span>
                        </div>

                        <Dropdown
                            label="סוג תשלום"
                            options={paymentMethods}
                            isRequired={true}
                            {...register("payment.method", { required: t('common.fieldIsRequired') })}
                            error={errors.payment?.method?.message}
                        />
                    </div>
                </div>
            </form>

            {isPopupOpen && (
                <ExistingCustomerPopup
                    onClose={() => setIsPopupOpen(false)}
                    onCustomerFound={handleCustomerFound}
                    checkExistingCustomer={bookingService.checkExistingCustomer}
                />
            )}
        </>
    );
});

export default Step2_CustomerDetails;