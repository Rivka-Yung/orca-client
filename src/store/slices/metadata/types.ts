interface MetadataMaps {
    activity_prices: { [key: string]: number };
     boat_passenger_price: number;
    boat_capacity: { [key: string]: number };
    activity_max_capacity: { [key: string]: number };
    population_types: { [key: string]: { name: string; description: string } };
    requires_escort_2: { [key: string]: boolean };
    boat_to_activities: { [key: string]: string[] };
}

interface ComputedData {
    activity_to_boats: { [key: string]: string[] };
    boat_activity_capacity: { [key: string]: number };
}

interface RawData {
    activities: any[];
    populationTypes: any[];
    permissions: any[];
    boats: any[];
    paymentTypes:any[];
    roles: any[];
}

interface MetadataPayload {
    data: RawData;
    metadata: MetadataMaps;
    computed: ComputedData;
}


interface MetadataState {
    data: RawData;
    metadata: MetadataMaps;
    computed: ComputedData;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}
