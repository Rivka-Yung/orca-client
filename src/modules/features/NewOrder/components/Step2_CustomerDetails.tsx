import React, { useState, useEffect, useMemo, useRef } from 'react'; // הוספנו useRef
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useDebounce } from 'use-debounce';

import Input from "@components/ui/Input";
import Button from '@components/ui/Button';
import TextArea from '@components/ui/TextArea';
import Checkbox from '@components/ui/Checkbox';
import Dropdown from '@components/ui/Dropdown';
import './Step2_CustomerDetails.css';

import ExistingCustomerPopup from './ExistingCustomerPopup';

import bookingService from '../../../../services/newOrder.service';
import { ExistingCustomer, IFormInputStep2 } from '../types';

import { useAppDispatch, useAppSelector } from '../../../../store/reduxHooks';
import { setStepCompletion } from '../../../../store/slices/newOrder/stepperSlice';
import { setCustomerAndPaymentDetails } from '../../../../store/slices/newOrder/orderSlice';
import { selectCustomerDetails, selectPaymentDetails, selectStep1Data } from '../../../../store/slices/newOrder/orderSlice';
import { selectMetadata } from '../../../../store/slices/metadata/metadataSlice';

const Step2_CustomerDetails: React.FC = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();

    const customerDetails = useAppSelector(selectCustomerDetails);
    const paymentDetails = useAppSelector(selectPaymentDetails);
    const { searchQuery } = useAppSelector(selectStep1Data);
    const { data: rawData, metadata: processedMetadata } = useAppSelector(selectMetadata);

    const {
        register,
        formState: { errors, isValid },
        setValue,
        watch,
        reset,
    } = useForm<IFormInputStep2>({
        mode: "onChange",
        defaultValues: {
            customer: { ...(customerDetails || {}) },
            payment: { ...(paymentDetails || { payment_type_id: 0, final_price: 0 }) }
        }
    });

    useEffect(() => {
        reset({
            customer: { ...(customerDetails || {}) },
            payment: { ...(paymentDetails || { payment_type_id: 0, final_price: 0 }) }
        });
    }, [customerDetails, paymentDetails, reset]);

    const totalAmount = useMemo(() => {
        if (!searchQuery || !rawData?.activities || !processedMetadata?.activity_prices) return 0;
        const activity = rawData.activities.find(act => act.id === parseInt(searchQuery.activity_id, 10));
        if (!activity) return 0;
        const activityPrice = processedMetadata.activity_prices[activity.name] || 0;
        const boatPrice = processedMetadata.boat_passenger_price || 0;
        const activityTotal = (searchQuery.num_people_activity || 0) * activityPrice;
        const boatTotal = (searchQuery.num_people_sail || 0) * boatPrice;
        return activityTotal + boatTotal;
    }, [searchQuery, rawData, processedMetadata]);

    useEffect(() => {
        dispatch(setStepCompletion({ step: 2, isComplete: isValid }));
    }, [isValid, dispatch]);

    // --- לוגיקת השמירה האוטומטית (Debounce) - הגרסה המתוקנת ---
    const formValues = watch();
    const [debouncedFormValues] = useDebounce(formValues, 500);
    const isInitialMount = useRef(true); // Ref שיעזור לנו לזהות את הריצה הראשונה

    useEffect(() => {
        // אם זו הריצה הראשונה של האפקט, אנחנו מתעלמים ממנה ורק מעדכנים את ה-ref
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        // בכל ריצה אחרת (שנובעת מהקלדה של משתמש או מ-setValue), נשמור את הנתונים
        dispatch(setCustomerAndPaymentDetails(debouncedFormValues));

    }, [debouncedFormValues, dispatch]);
    // -----------------------------------------------------------

    const paymentMethods = useMemo(() => {
        if (!rawData?.paymentTypes) return [];
        return rawData.paymentTypes.map(pm => ({ value: String(pm.id), label: pm.name }));
    }, [rawData]);

    const [isCustomerFound, setIsCustomerFound] = useState<boolean | null>(!!customerDetails?.name);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const handleCustomerFound = (customer: ExistingCustomer) => {
        // setValue מעדכן את הטופס, וזה יפעיל את ה-watch -> debounce -> useEffect של השמירה
        setValue("customer.name", customer.name, { shouldValidate: true });
        setValue("customer.phone", customer.phone_number, { shouldValidate: true });
        setValue("customer.email", customer.email || "", { shouldValidate: true });
        setValue("customer.whatsApp", !!customer.whatsApp, { shouldValidate: true });
        setValue("customer.notes", customer.notes || "", { shouldValidate: true });
        setIsCustomerFound(true);
    };

    const handleDisconnectCustomer = () => {
        setIsCustomerFound(false);
        // נאפס את כל שדות הלקוח כדי לאפשר הזנה חדשה
        setValue("customer.name", "", { shouldValidate: true });
        setValue("customer.phone", "", { shouldValidate: true });
        setValue("customer.email", "", { shouldValidate: true });
        setValue("customer.whatsApp", false, { shouldValidate: true });
        setValue("customer.notes", "", { shouldValidate: true });
    };

    return (
        <>
            <form className="customer-details-form">
                <div className="form-section">
                    <div className="grid-content-wrapper">
                        <h3 className="section-title">{t('step2_customerDetails.customerDetailsTitle')}</h3>
                        <div className="connect-button-wrapper">
                            {isCustomerFound ? (
                                <Button
                                    type="button"
                                    variant="nav-secondary"
                                    size="small"
                                    shape="default"
                                    onClick={handleDisconnectCustomer}
                                >
                                    {t('step2_customerDetails.existingCustomer.disconnectButton', 'התנתק מלקוח')}
                                </Button>
                            ) : (
                                <Button
                                    type="button"
                                    variant="nav-secondary"
                                    size="small"
                                    shape="default"
                                    onClick={() => setIsPopupOpen(true)}
                                >
                                    {t('step2_customerDetails.existingCustomer.connectButton', 'התחבר ללקוח קיים')}
                                </Button>
                            )}
                        </div>
                        <div className="customer-name-field">
                            <Input
                                label={t('step2_customerDetails.labels.customerName')}
                                type="text"
                                disabled={isCustomerFound === true}
                                isRequired={true}
                                {...register("customer.name", {
                                    required: t('common.fieldIsRequired'),
                                    minLength: { value: 2, message: t('common.nameTooShort', { min: 2 }) }
                                })}
                                error={errors.customer?.name?.message}
                                tooltipText={t('tooltips.customerName', 'נדרש שם מלא (לפחות 2 תווים)')}
                            />
                        </div>
                        <div className="phone-field-wrapper">
                            <Input
                                label={t('step2_customerDetails.labels.phone')}
                                type="tel"
                                isRequired={true}
                                {...register("customer.phone", {
                                    required: t('common.fieldIsRequired'),
                                    pattern: {
                                        value: /^(?:\+972|0)(?:[23489]|5[0-9]|7[2-9])[0-9]{7}$/,
                                        message: t('common.invalidPhoneNumber')
                                    }
                                })}
                                error={errors.customer?.phone?.message}
                                tooltipText={t('tooltips.phoneNumber', 'מספר טלפון ישראלי תקין (לדוגמה: 0501234567)')}
                            />
                        </div>
                        <div className="email-field">
                            <Input
                                label={t('step2_customerDetails.labels.email')}
                                type="email"
                                {...register("customer.email", {
                                    validate: value => !value || /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value) || t('common.invalidEmailFormat')
                                })}
                                error={errors.customer?.email?.message}
                                tooltipText={t('tooltips.emailFormat', 'כתובת אימייל בפורמט תקין (אופציונלי)')}
                            />
                        </div>
                        <div className="whatsApp-checkbox">
                            <Checkbox label={t('step2_customerDetails.labels.receiveWhatsApp')} {...register("customer.whatsApp")} />
                        </div>
                        <div className="phone-checkbox">
                            <Checkbox label={t('step2_customerDetails.labels.isPhoneOrder')} {...register("customer.isPhoneOrder")} />
                        </div>
                        <div className="notes-field">
                            <TextArea label={t('step2_customerDetails.labels.notes')} placeholder={t('step2_customerDetails.placeholders.orderNotes')} rows={5} {...register("customer.notes")} />
                        </div>
                    </div>
                </div>
                <div className='form-section-2'>
                    <h3 className="section-title">{t('step2_customerDetails.paymentTitle')}</h3>
                    <p className="total-amount-text">{t('step2_customerDetails.totalAmount')}: {totalAmount} ₪</p>
                    <div className="payment-fields-container">
                        <div className="input-with-currency-wrapper">
                            <Input
                                label={t('step2_customerDetails.labels.finalAmount')}
                                type="number"
                                isRequired={true}
                                {...register("payment.final_price", {
                                    required: t('common.fieldIsRequired'),
                                    valueAsNumber: true,
                                    min: { value: 0.01, message: t('common.valueMustBePositive') }
                                })}
                                error={errors.payment?.final_price?.message}
                                tooltipText={t('tooltips.finalPrice', 'הסכום הסופי לחיוב. חייב להיות גדול מאפס.')}
                            />
                            <span className="currency-symbol">₪</span>
                        </div>
                        {/* אין צורך ב-Tooltip ל-Dropdown בדרך כלל, כי האפשרויות ברורות */}
                        <Dropdown
                            label={t('step2_customerDetails.labels.paymentType', 'סוג תשלום')}
                            options={paymentMethods}
                            isRequired={true}
                            {...register("payment.payment_type_id", {
                                required: t('common.fieldIsRequired'),
                                valueAsNumber: true,
                                validate: value => value > 0 || t('common.fieldIsRequired')
                            })}
                            error={errors.payment?.payment_type_id?.message}
                        />
                    </div>
                </div>
            </form>

            {isPopupOpen && (
                <ExistingCustomerPopup onClose={() => setIsPopupOpen(false)} onCustomerFound={handleCustomerFound} checkExistingCustomer={bookingService.checkExistingCustomer} />
            )}
        </>
    );
};

export default Step2_CustomerDetails;