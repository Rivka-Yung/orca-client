// updateStatus.ts
import { httpService } from './httpService';

export async function updateStatus(sailId: number, status: 'started' | 'ended') {
    console.log('sailId before sending:', sailId,status);
    return httpService.put(`/api/sails/updateStatus/${sailId}`, { status });
}
