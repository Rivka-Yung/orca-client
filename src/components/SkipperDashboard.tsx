import React from 'react';
import './SkipperDashboard.css';
import BoatCard from './BoatCard';
import NoSailCard from './NoSailCard';


const SkipperDashboard = () => {
  return (
    <div className="skipper-dashboard">
      <h1 className="dashboard-title">Skipper Dashboard</h1>
      {/* <BoatCard boatName="טיל כחול" gateNumber={1} isAtSea={false} requiresEscort={true} />
      <BoatCard boatName="ספינת נגה" gateNumber={2} isAtSea={true} requiresEscort={false} /> */}
      <BoatCard
  boatName="טיל כחול"
  gateNumber={1}
  isAtSea={false}
  requiresEscort={true}
  departureTime="10:30"
  activityType="בננות"
  peopleInActivity={8}
  peopleInSail={3}
  customerType="נוער"
  reservations={[
    { name: "משפחת כהן", sailers: 3, activities: 4 },
    { name: "תומר לוי", sailers: 0, activities: 2 },
  ]}
  nextSail={{
    departureTime: "11:00",
    activityType: "גלישת רוח",
    requiresEscort: true,
    peopleCount: 5,
  }}
/>
<BoatCard
boatName="טיל כחול"
  gateNumber={1}
  isAtSea={false}
  requiresEscort={false}
  departureTime="10:30"
  activityType="בננות"
  peopleInActivity={8}
  peopleInSail={3}
  customerType="נוער"
  reservations={[
    { name: "משפחת כהן", sailers: 3, activities: 4 },
    { name: "תומר לוי", sailers: 0, activities: 2 },
  ]}
/>

<NoSailCard boatName="ספינת גלי" gateNumber={5} />


</div>
  );
};

export default SkipperDashboard;
