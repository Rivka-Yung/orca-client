import React, { useState } from 'react';
import './Registration.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// טיפוסי נתונים
interface RegistrationFormData {
  name: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'מנהל' | 'סקיפר';
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  role?: string;
}

// פונקציות ולידציה נפרדות
const validateName = (name: string): string | undefined => {
  if (!name.trim()) return 'שם מלא הוא שדה חובה';
  if (name.trim().length < 2) return 'שם מלא חייב להכיל לפחות 2 תווים';
  return undefined;
};

const validatePhone = (phone: string): string | undefined => {
  if (!phone.trim()) return 'טלפון נייד הוא שדה חובה';
  if (!/^05\d{8}$/.test(phone.replace(/[-\s]/g, '')))
    return 'טלפון נייד חייב להיות בפורמט ישראלי תקין (05xxxxxxxx)';
  return undefined;
};

const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) return 'אימייל הוא שדה חובה';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return 'פורמט אימייל לא תקין';
  return undefined;
};

const validatePassword = (password: string): string | undefined => {
  if (!password) return 'סיסמה היא שדה חובה';
  if (password.length < 6) return 'סיסמה חייבת להכיל לפחות 6 תווים';
  if (!/(?=.*[a-zA-Zא-ת])(?=.*\d)/.test(password))
    return 'סיסמה חייבת להכיל לפחות אות אחת ומספר אחד';
  return undefined;
};

const validateConfirmPassword = (
  password: string,
  confirmPassword: string
): string | undefined => {
  if (!confirmPassword) return 'אימות סיסמה הוא שדה חובה';
  if (password !== confirmPassword) return 'הסיסמה אינה תואמת';
  return undefined;
};

const validateRole = (role: string): string | undefined => {
  if (!role) return 'יש לבחור תפקיד (מנהל או סקיפר)';
  return undefined;
};

// קומפוננטת ההרשמה
const Registration: React.FC = () => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'סקיפר'
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  // פונקציית עזר לוולידציה של שדה בודד
  const validateField = (name: string, value: string) => {
    let error: string | undefined;
    switch (name) {
      case 'name':
        error = validateName(value);
        break;
      case 'phone':
        error = validatePhone(value);
        break;
      case 'email':
        error = validateEmail(value);
        break;
      case 'password':
        error = validatePassword(value);
        // בדיקת אימות סיסמה כשהסיסמה משתנה
        if (formData.confirmPassword) {
          const confirmError = validateConfirmPassword(value, formData.confirmPassword);
          setErrors(prev => ({ ...prev, confirmPassword: confirmError }));
        }
        break;
      case 'confirmPassword':
        error = validateConfirmPassword(formData.password, value);
        break;
    }
    return error;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleRoleSelect = (role: 'מנהל' | 'סקיפר') => {
    setFormData(prev => ({ ...prev, role }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      name: validateName(formData.name),
      phone: validatePhone(formData.phone),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(formData.password, formData.confirmPassword),
      role: validateRole(formData.role)
    };

    // הסרת שדות ללא שגיאה
    Object.keys(newErrors).forEach(
      key => newErrors[key as keyof FormErrors] === undefined && delete newErrors[key as keyof FormErrors]
    );

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
      const userData = {
  email: formData.email,
  password: formData.password,
  fullName: formData.name,
  phoneNumber: formData.phone,
  roleId: 'מנהל' === formData.role ? 1 : 2 
}
    try {
      // קריאת API
      console.log('נתונים נשלחים:', JSON.stringify(formData));
    const response = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },

      body: JSON.stringify(userData), 
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'שגיאה בהרשמה');
    }

    const data = await response.json();
    console.log('תשובה מהשרת:', data);
    
    toast.success('ההרשמה הצליחה!', {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      rtl: true
    });

  } catch (error) {
    console.error('שגיאה בהרשמה:', error);
    toast.error(error instanceof Error ? error.message : 'אירעה שגיאה בהרשמה, נסה שוב.', {
      position: "top-center",
      rtl: true
    });
  } finally {
    setIsLoading(false);
  }
  };

  return (
    <div className="registration-container">
      <ToastContainer />
      <div className="registration-card">
        <div className="logo-circle">⛵</div>
        <h1 className="registration-title">הרשמה למערכת השיט</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            onBlur={handleBlur}
            placeholder="הכנס שם מלא"
            className="form-input"
          />
          {errors.name && <div className="error-msg">{errors.name}</div>}

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            onBlur={handleBlur}
            placeholder="הכנס מספר טלפון"
            className="form-input"
          />
          {errors.phone && <div className="error-msg">{errors.phone}</div>}

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            onBlur={handleBlur}
            placeholder="הכנס כתובת מייל"
            className="form-input"
          />
          {errors.email && <div className="error-msg">{errors.email}</div>}

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            onBlur={handleBlur}
            placeholder="הכנס סיסמה"
            className="form-input"
          />
          {errors.password && <div className="error-msg">{errors.password}</div>}

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            onBlur={handleBlur}
            placeholder="אמת סיסמה"
            className="form-input"
          />
          {errors.confirmPassword && (
            <div className="error-msg">{errors.confirmPassword}</div>
          )}

          <div className="role-buttons-container">
            <button
              type="button"
              className={`role-button ${formData.role === 'מנהל' ? 'active' : ''}`}
              onClick={() => handleRoleSelect('מנהל')}
            >
              מנהל
            </button>
            <button
              type="button"
              className={`role-button ${formData.role === 'סקיפר' ? 'active' : ''}`}
              onClick={() => handleRoleSelect('סקיפר')}
            >
              סקיפר
            </button>
          </div>

          <div className="submit-section">
            {isLoading ? (
              <div className="loading-spinner">טוען...</div>
            ) : (
              <button type="submit" className="submit-btn">
                הרשמה
              </button>
            )}
          </div>

          <div className="register-link-container">
            <span>כבר יש לך חשבון? </span>
            <a href="/login" className="register-link">
              להתחברות
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;