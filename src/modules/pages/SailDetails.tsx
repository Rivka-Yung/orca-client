import React from 'react';
import SailDetailsComponent from '@modules/features/SailDetails/Details';
import OrderTable from '@modules/features/SailDetails/OrderTable';
import CapacitySummaryCard from '@modules/features/SailDetails/Capacity';
import ButtonDetail from '@modules/features/SailDetails/ButtonDetail';
import './SailDetails.css';
import Button from '@components/ui/Button';

const SailDetails: React.FC = () => {
  const totalSailPassengers = 6;
  const totalActivityPassengers = 3;
  const boatMaxCapacity = 15;

  return (
    <div className='sail-details-contain'>
      <SailDetailsComponent />
      <OrderTable />
      
      <CapacitySummaryCard
        maxCapacity={boatMaxCapacity}
        occupancySail={totalSailPassengers}
        occupancyActivity={totalActivityPassengers}
      />
      <ButtonDetail
        // onAddClick={() => console.log('Add clicked')}
        // onUpdateClick={() => console.log('Update clicked')}
        // onSettingsClick={() => console.log('Settings clicked')}
        isAddDisabled={false}
        isUpdateDisabled={false}
        isSettingsDisabled={false}
        >

        </ButtonDetail>
    </div>
  );
};

export default SailDetails;