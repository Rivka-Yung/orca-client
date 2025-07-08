// src/components/ui/Input.tsx

import React, { forwardRef, InputHTMLAttributes } from 'react';
import './FormControls.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  isRequired?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, name, error, isRequired, ...rest }, ref) => {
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
        <input id={name} name={name} ref={ref} {...rest} />
        {error && <span className="error-message">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;