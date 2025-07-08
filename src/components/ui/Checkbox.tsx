// src/components/ui/Checkbox.tsx
import React from 'react';
import './FormControls.css';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, name, ...rest }) => {
    return (
        <label htmlFor={name} className="checkbox-group">
            <input type="checkbox" id={name} name={name} {...rest} />
            <span className="checkbox-label">{label}</span>
        </label>
    );
};
export default Checkbox;