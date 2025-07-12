import React from 'react';
import './SkipperDashboard.css';
import BoatCard from './BoatCard';
import NoSailCard from './NoSailCard';
import {useTranslation} from 'react-i18next';

type SkipperDashboardProps = {
  language?: 'he' | 'en'|'ar';
};

const SkipperDashboard: React.FC<SkipperDashboardProps> = ({ language = 'he' }) => {
  const {t} = useTranslation();
  return (
    <div className="skipper-dashboard">
      <BoatCard
        boatName={t('SkipperDashboard.tilCachol')}
        gateNumber={1}
        isAtSea={false}
        requiresEscort={true}
        departureTime="10:30"
        activityType={t('SkipperDashboard.bananot')}
        peopleInActivity={8}
        peopleInSail={3}
        customerType={t('SkipperDashboard.youth')}
        reservations={[
          { name: t('SkipperDashboard.nameClient'), sailers: 3, activities: 4 },
          { name: t('SkipperDashboard.nameClient'), sailers: 0, activities: 2 },
        ]}
        nextSail={{
          departureTime: "11:00",
          activityType: t('SkipperDashboard.glishatRuach'),
          requiresEscort: true,
          peopleCount: 5,
        }}
        language={language}

      />
      <BoatCard
        boatName={t('SkipperDashboard.tilCachol')}
        gateNumber={1}
        isAtSea={false}
        requiresEscort={false}
        departureTime="10:30"
        activityType={t('SkipperDashboard.bananot')}
        peopleInActivity={8}
        peopleInSail={3}
        customerType={t('SkipperDashboard.youth')}
        reservations={[
          { name:t('SkipperDashboard.nameClient'), sailers: 3, activities: 4 },
          { name: t('SkipperDashboard.nameClient'), sailers: 0, activities: 2 },
        ]}
        language={language} />

      <NoSailCard boatName={t('SkipperDashboard.SfinatGali')} gateNumber={5} language={language}/>


    </div>
  );
};

export default SkipperDashboard;
