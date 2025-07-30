import React, { useEffect } from 'react';
import LanguageSwitcher from '@components/ui/LanguageSwitcher';
import DashboardGrid from '@modules/pages/DashboardGrid';
import { fetchMetadata } from './store/slices/metadata/metadataSlice';
import { useAppDispatch, useAppSelector } from './store/reduxHooks';


const App: React.FC = () => {

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchMetadata());
  }, [dispatch]);

  return (
    <>
      <LanguageSwitcher />
      <DashboardGrid />
     
    </>
  );
};

export default App;

