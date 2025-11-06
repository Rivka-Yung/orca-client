///jfijdfidjidjgifjgifjgifjgif


// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import SailDetailsComponent from '@modules/features/SailDetails/Details'; 
// import OrderTable from '@modules/features/SailDetails/OrderTable';
// import CapacitySummaryCard from '@modules/features/SailDetails/Capacity';
// import ButtonDetail from '@modules/features/SailDetails/ButtonDetail';

// import { sailDetailsService } from '../../services/sailDetails.service';
// import { type SailDetails } from '@modules/features/SailDetails/types';
// import './SailDetails.css';

// const SailDetails: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const [data, setData] = useState<SailDetails | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const loadData = async () => {

//       if (!id) {
//         setError('Sail ID is required');
//         setIsLoading(false);
//         return;
//       }
//       const numericId = Number(id);
//       if (isNaN(numericId)) {
//         setError('Invalid Sail ID');
//         setIsLoading(false);
//         return;
//       }
//       try {
//         const fetchedData = await sailDetailsService.fetchDetailsData(numericId);

//         setData(fetchedData);
//       } catch (err) {

//         setError('Failed to fetch sail details. Please try again later.');
//         console.error('Error fetching sail details:', err);
//       } finally {

//         setIsLoading(false);
//       }
//     };

//     if (id) {
//       loadData();
//     }
//   }, [id]);

//   if (isLoading) {
//     return <div className="loading">Loading sail details...</div>;
//   }

//   if (error) {
//     return <div className="error">{error}</div>;
//   }

//   if (!data) {
//     return <div className="error">Sail details not found</div>;
//   }

//   const isAddDisabled = data.available_places <= 0;
//   const isUpdateDisabled = false;
//   const isSettingsDisabled = false;

//   return (
//     <div className='sail-details-contain'>
//       <SailDetailsComponent sailDetails={data} />

//       <OrderTable bookings={data.bookings} />

//       <CapacitySummaryCard
//         sailDetails={data}
//       />

//       <ButtonDetail
//         isAddDisabled={isAddDisabled}
//         isUpdateDisabled={isUpdateDisabled}
//         isSettingsDisabled={isSettingsDisabled}
//       />
//     </div>
//   );
  
// };
// export default SailDetails;




import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import SailDetailsComponent from '@modules/features/SailDetails/Details'; 
import OrderTable from '@modules/features/SailDetails/OrderTable';
import CapacitySummaryCard from '@modules/features/SailDetails/Capacity';
import ButtonDetail from '@modules/features/SailDetails/ButtonDetail';

import { sailDetailsService } from '../../services/sailDetails.service';
import { type SailDetailstype } from '@modules/features/SailDetails/types';
import './SailDetails.css';

const SailDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<SailDetailstype | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {

      if (!id) {
        setError('Sail ID is required');
        setIsLoading(false);
        return;
      }
      const numericId = Number(id);
      if (isNaN(numericId)) {
        setError('Invalid Sail ID');
        setIsLoading(false);
        return;
      }
      try {
        const fetchedData = await sailDetailsService.fetchDetailsData(numericId);

        setData(fetchedData);
      } catch (err) {

        setError('Failed to fetch sail details. Please try again later.');
        console.error('Error fetching sail details:', err);
      } finally {

        setIsLoading(false);
      }
    };

    if (id) {
      loadData();
    }
  }, [id]);

  if (isLoading) {
    return <div className="loading">Loading sail details...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!data) {
    return <div className="error">Sail details not found</div>;
  }

  const isAddDisabled = data.available_places <= 0;
  const isUpdateDisabled = false;
  const isSettingsDisabled = false;

  return (
    <div className='sail-details-contain'>
   
      <SailDetailsComponent sailDetails={data} />

      <OrderTable bookings={data.bookings} />

      <CapacitySummaryCard
        sailDetails={data}
      />

      <ButtonDetail
        isAddDisabled={isAddDisabled}
        isUpdateDisabled={isUpdateDisabled}
        isSettingsDisabled={isSettingsDisabled}
      />
    </div>
  );
  
};
export default SailDetails;


