import { ReactNode } from 'react';

interface StyleProviderProps {
  children: ReactNode;
}

export const StyleProvider = ({ children }: StyleProviderProps) => {
  return <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>{children}</div>;
};

export default StyleProvider;
