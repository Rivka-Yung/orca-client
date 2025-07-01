// src/components/ui/Dropdown.tsx 
import React from 'react';
import { useTranslation } from 'react-i18next'; 
import './FormControls.css';

interface DropdownProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string | number; label: string }[];
  error?: string;
}

const Dropdown: React.FC<DropdownProps> = ({ label, name, options, error, ...rest }) => {
 
  const { t } = useTranslation();

  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <select id={name} name={name} {...rest}>
       
        <option value="">{t('dropdown.selectPlaceholder')}</option>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};

export default Dropdown;