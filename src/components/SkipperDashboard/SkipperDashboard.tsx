import React from 'react';
import './SkipperDashboard.css';
import BoatCard from './BoatCard';
import NoSailCard from './NoSailCard';
import languageData from '../../../public/locales/language.json';

type SkipperDashboardProps = {
  language?: 'he' | 'en'|'ar';
};

const SkipperDashboard: React.FC<SkipperDashboardProps> = ({ language = 'he' }) => {
  const translations = languageData[language].SkipperDashboard;
  return (
    <div className="skipper-dashboard">
      {/* <h1 className="dashboard-title">Skipper Dashboard</h1> */}
      <BoatCard
        boatName={translations.tilCachol}
        gateNumber={1}
        isAtSea={false}
        requiresEscort={true}
        departureTime="10:30"
        activityType={translations.bananot}
        peopleInActivity={8}
        peopleInSail={3}
        customerType={translations.youth}
        reservations={[
          { name: translations.nameClient, sailers: 3, activities: 4 },
          { name: translations.nameClient, sailers: 0, activities: 2 },
        ]}
        nextSail={{
          departureTime: "11:00",
          activityType: translations.glishatRuach,
          requiresEscort: true,
          peopleCount: 5,
        }}
        language={language}

      />
      <BoatCard
        boatName={translations.tilCachol}
        gateNumber={1}
        isAtSea={false}
        requiresEscort={false}
        departureTime="10:30"
        activityType={translations.bananot}
        peopleInActivity={8}
        peopleInSail={3}
        customerType={translations.youth}
        reservations={[
          { name:translations.nameClient, sailers: 3, activities: 4 },
          { name: translations.nameClient, sailers: 0, activities: 2 },
        ]}
        language={language} />

      <NoSailCard boatName={translations.SfinatGali} gateNumber={5} language={language}/>


    </div>
  );
};

export default SkipperDashboard;
