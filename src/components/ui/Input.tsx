// src/components/ui/Input.tsx
import React from 'react';
import './FormControls.css'; // קובץ CSS משותף לכל פקדי הטופס


interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  
}

const Input: React.FC<InputProps> = ({ label, name, error, ...rest }) => {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} {...rest} />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};
export default Input;