// src/services/booking.service.ts

import { httpService } from './httpService';
import { CheckAvailabilityParams,AvailableSailResponse } from '@modules/features/NewOrder/types';

const BOOKING_ENDPOINT = '/bookings';

async function checkAvailability(params: CheckAvailabilityParams): Promise<AvailableSailResponse> {
   
    const fullPath = `${BOOKING_ENDPOINT}/check-availability`;

    const availableSails = await httpService.post<AvailableSailResponse>(fullPath, params);

    return availableSails;
}


const bookingService = {
    checkAvailability,
};

export default bookingService;