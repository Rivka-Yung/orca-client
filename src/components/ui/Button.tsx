// src/components/ui/Button.tsx
import React from 'react';
import './Button.css'; 


type ButtonVariant = 'primary' | 'secondary' | 'nav-primary' | 'nav-secondary';
type ButtonShape = 'default' | 'pill';
type ButtonSize = 'medium' | 'small';
// הגדרת ה-Props שהקומפוננטה יכולה לקבל
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  // `variant` קובע את סגנון הכפתור: ראשי (כחול מלא) או משני (קו מתאר)
  variant?: ButtonVariant;
  shape?: ButtonShape;
  size?: ButtonSize;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary', // ברירת המחדל היא כפתור ראשי
  shape = 'default',
  size = 'medium',
  className,           // מאפשר הוספת קלאסים נוספים מבחוץ
  ...rest              // מעביר את כל שאר ה-props (כמו onClick, disabled)
}) => {
  // בניית מחרוזת הקלאסים: תמיד 'button', ואז 'button-primary' או 'button-secondary'
  const buttonClasses = `button shape-${shape} variant-${variant} size-${size} ${className || ''}`;


  return (
    <button className={buttonClasses} {...rest}>
      {children}
    </button>
  );
};

export default Button;