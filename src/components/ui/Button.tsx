// src/components/ui/Button.tsx
import React from 'react';
import './Button.css'; // נייבא את קובץ העיצוב שניצור מיד

// הגדרת ה-Props שהקומפוננטה יכולה לקבל
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  // `variant` קובע את סגנון הכפתור: ראשי (כחול מלא) או משני (קו מתאר)
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
    children, 
    variant = 'primary', // ברירת המחדל היא כפתור ראשי
    className,           // מאפשר הוספת קלאסים נוספים מבחוץ
    ...rest              // מעביר את כל שאר ה-props (כמו onClick, disabled)
}) => {
  // בניית מחרוזת הקלאסים: תמיד 'button', ואז 'button-primary' או 'button-secondary'
  const buttonClasses = `button button-${variant} ${className || ''}`;
  
  return (
    <button className={buttonClasses} {...rest}>
      {children}
    </button>
  );
};

export default Button;