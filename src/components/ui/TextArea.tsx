// src/components/ui/TextArea.tsx
import React from 'react';
import './FormControls.css'; // נשתמש באותו קובץ CSS משותף

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const TextArea: React.FC<TextAreaProps> = ({ label, name, error, ...rest }) => {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <textarea id={name} name={name} {...rest} />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};
export default TextArea;