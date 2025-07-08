// src/components/ui/Dropdown.tsx

import React, { forwardRef, SelectHTMLAttributes } from 'react';
import { useTranslation } from 'react-i18next';
import './FormControls.css';

interface Option {
  value: string | number;
  label: string;
}

interface DropdownProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: Option[];
  error?: string;
  isRequired?: boolean;
}

const Dropdown = forwardRef<HTMLSelectElement, DropdownProps>(
  ({ label, name, options, error, isRequired, ...rest }, ref) => {
    const { t } = useTranslation();

    // --- START CHANGED BLOCK ---
    const containerClasses = ['form-group'];
    if (error) {
      containerClasses.push('has-error');
    }
    // --- END CHANGED BLOCK ---

    return (
      // --- CHANGED LINE ---
      <div className={containerClasses.join(' ')}>
        <label htmlFor={name}>
          {label}
          {isRequired && <span className="required-asterisk"> *</span>}
        </label>
        <select id={name} name={name} ref={ref} {...rest}>
          <option value="">{t('dropdown.selectPlaceholder')}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <span className="error-message">{error}</span>}
      </div>
    );
  }
);

Dropdown.displayName = 'Dropdown';

export default Dropdown;