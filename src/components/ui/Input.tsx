// // src/components/ui/Input.tsx

// import React, { forwardRef, InputHTMLAttributes } from 'react';
// import './FormControls.css';

// interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
//   label: string;
//   error?: string;
//   isRequired?: boolean;
// }

// const Input = forwardRef<HTMLInputElement, InputProps>(
//   ({ label, name, error, isRequired, ...rest }, ref) => {
//     // --- START CHANGED BLOCK ---
//     const containerClasses = ['form-group'];
//     if (error) {
//       containerClasses.push('has-error');
//     }
//     // --- END CHANGED BLOCK ---

//     return (
//       // --- CHANGED LINE ---
//       <div className={containerClasses.join(' ')}>
//         <label htmlFor={name}>
//           {label}
//           {isRequired && <span className="required-asterisk"> *</span>}
//         </label>
//         <input id={name} name={name} ref={ref} {...rest} />
//         {error && <span className="error-message">{error}</span>}
//       </div>
//     );
//   }
// );

// Input.displayName = 'Input';

// export default Input;

import React, { forwardRef, InputHTMLAttributes } from 'react';
import './FormControls.css';

// <<< שינוי 1: ייבוא רכיבים מ-MUI >>>
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  isRequired?: boolean;
  tooltipText?: string; // <<< שינוי 2: הוספת Prop חדש לטקסט של ה-Tooltip
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, name, error, isRequired, tooltipText, ...rest }, ref) => {
    const containerClasses = ['form-group'];
    if (error) {
      containerClasses.push('has-error');
    }

    return (
      <div className={containerClasses.join(' ')}>
        <label htmlFor={name} style={{ display: 'flex', alignItems: 'center' }}>
          {label}
          {isRequired && <span className="required-asterisk"> *</span>}

          {/* <<< שינוי 3: הצגה מותנית של האייקון וה-Tooltip >>> */}
          {tooltipText && (
            <Tooltip title={tooltipText} placement="top" arrow>
              {/* IconButton הופך את האייקון לנגיש וקל לשליטה */}
              <IconButton
                size="small"
                style={{ marginLeft: '4px', padding: '2px', cursor: 'help' }}
                aria-label="info" // לטובת נגישות
              >
                <InfoOutlinedIcon
                  fontSize="inherit"
                  style={{ color: '#666' }} // צבע אפור עדין
                />
              </IconButton>
            </Tooltip>
          )}
        </label>

        <input id={name} name={name} ref={ref} {...rest} />
        {error && <span className="error-message">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;