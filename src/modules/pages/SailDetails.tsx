import React from 'react';
import SailDetailsComponent from '@modules/features/SailDetails/Details';
import OrderTable from '@modules/features/SailDetails/OrderTable';
import CapacitySummaryCard from '@modules/features/SailDetails/Capacity';

import './SailDetails.css'

const SailDetails: React.FC = () => {

    return (
    <div className='sail-details-contain'>

        <SailDetailsComponent />
        <OrderTable />
        <CapacitySummaryCard
            maxCapacity={15}
            currentOccupancy={9}
        />
    </div>

    )
}
export default SailDetails;