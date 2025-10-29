// src/services/booking.service.ts

import { httpService } from './httpService';
import { ApiError } from './errorLogger';
import {
    CheckAvailabilityParams, AvailableSailResponse, ExistingCustomer, NewCustomerData,
    AddCustomerResponse, FinalOrderPayload, AddOrderResponse
} from '@modules/features/NewOrder/types';

const BOOKING_ENDPOINT = '/booking';

async function checkAvailability(params: CheckAvailabilityParams): Promise<AvailableSailResponse> {
    const fullPath = `${BOOKING_ENDPOINT}/check-availability`;
    const availableSails = await httpService.post<AvailableSailResponse>(fullPath, params);
    return availableSails;
}


async function checkExistingCustomer(phoneNumber: string): Promise<ExistingCustomer | null> {
    const fullPath = `${BOOKING_ENDPOINT}/checkExistingCustomer?phoneNumber=${phoneNumber}`;

    try {
        const customer = await httpService.get<ExistingCustomer>(fullPath);
        return customer;
    } catch (error) {
        const apiError = error as ApiError;

        if (apiError && apiError.status === 404) {
            return null;
        }
        throw apiError;
    }
}


async function addCustomer(customerData: NewCustomerData): Promise<AddCustomerResponse> {
    const fullPath = `${BOOKING_ENDPOINT}/addCustomer`;
    const response = await httpService.post<AddCustomerResponse>(fullPath, customerData);
    return response;
}


async function addNewOrder(orderData: FinalOrderPayload): Promise<AddOrderResponse> {
    const fullPath = `${BOOKING_ENDPOINT}/addOrder`;
    const response = await httpService.post<AddOrderResponse>(fullPath, orderData);
    return response;
}


const bookingService = {
    checkAvailability,
    checkExistingCustomer,
    addCustomer,
    addNewOrder,
};

export default bookingService;