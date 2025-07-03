import React from 'react';
import LanguageSwitcher from '@components/ui/LanguageSwitcher';
import DashboardGrid from '@modules/pages/DashboardGrid';

const App: React.FC = () => {
  return (
    <>
      <LanguageSwitcher />
      <DashboardGrid />
    </>
  );
};

export default App;

