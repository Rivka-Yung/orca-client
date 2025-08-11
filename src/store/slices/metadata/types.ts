interface MetadataMaps {
    activity_prices: { [key: string]: number };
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

export interface Activity {
    id: number;
    name: string;
    description?: string;
    price: number;
    maxCapacity: number;
    requiresEscort: boolean;
}

export interface PopulationType {
    id: number;
    name: string;
    description: string;
}

export interface Boat {
    id: number;
    name: string;
    capacity: number;
    gate: string;
    active: boolean;
}

export interface Permission {
    id: number;
    name: string;
    description: string;
}

export interface Role {
    role_id: number;
    name: string;
    description: string;
}

export interface RawData {
    activities: Activity[];
    populationTypes: PopulationType[];
    permissions: Permission[];
    boats: Boat[];
    roles: Role[];
}

export interface MetadataPayload {
    data: RawData;
    metadata: MetadataMaps;
    computed: ComputedData;
}

export interface MetadataState {
    data: RawData;
    metadata: MetadataMaps;
    computed: ComputedData;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

export interface Metadata {
    activities: Activity[];
    populationTypes: PopulationType[];
    boats: Boat[];
    permissions: Permission[];
    roles: Role[];
}
