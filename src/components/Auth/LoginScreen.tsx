import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface LoginFormData {
  email: string;
  password: string;
  userType: number | null;
}

interface FormErrors {
  email?: string;
  password?: string;
  userType?: string;
}

interface UserType {
  role_id: number;
  name: string;
  notes: string | null;
}

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    userType: null,
  });

  const [userTypes, setUserTypes] = useState<UserType[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [selectedUserType, setSelectedUserType] = useState<number | null>(null);

  const fetchUserTypes = async () => {
    try {
      const response = await fetch("http://localhost:3000/metadata");
      const data = await response.json();

      if (data.roles && Array.isArray(data.roles)) {
        setUserTypes(data.roles);

        const defaultType = data.roles[0];
        if (defaultType) {
          setSelectedUserType(defaultType.role_id);
          setFormData((prev) => ({ ...prev, userType: defaultType.role_id }));
        }
      }
    } catch (error) {
      console.error("שגיאה בשליפת סוגי משתמשים:", error);
      toast.error("שגיאה בטעינת נתונים מהשרת", {
        position: "top-center",
        hideProgressBar: false,
        autoClose: 3000,
        rtl: true,
        closeOnClick: true,
        pauseOnFocusLoss: true,
        draggable: true,
        pauseOnHover: true,
      });
    }
  };

  useEffect(() => {
    fetchUserTypes();
  }, []);

  const validateField = (
    name: string,
    value: string | number | null
  ): string | undefined => {
    switch (name) {
      case "email": // שינוי מ-username ל-email
        if (!value) return "אימייל הוא שדה חובה";
        if (
          typeof value === "string" &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        )
          return "כתובת אימייל לא תקינה";
        return undefined;
      case "password":
        if (!value) return "סיסמה היא שדה חובה";
        if (typeof value === "string" && value.length < 6)
          return "סיסמה קצרה מדי";
        return undefined;
      case "userType":
        if (value === null) return "יש לבחור סוג משתמש";
        return undefined;
      default:
        return undefined;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleUserTypeSelect = (typeId: number) => {
    setSelectedUserType(typeId);
    setFormData((prev) => ({ ...prev, userType: typeId }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      email: validateField("email", formData.email),
      password: validateField("password", formData.password),
      userType: validateField("userType", formData.userType),
    };

    Object.keys(newErrors).forEach(
      (key) =>
        newErrors[key as keyof FormErrors] === undefined &&
        delete newErrors[key as keyof FormErrors]
    );

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      console.log("נשלח לשרת: ", formData);
      
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          userType: formData.userType,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "שגיאה בהתחברות");
      }

      localStorage.setItem(
        "user",
        JSON.stringify({
          id: data.userId,
          name: data.name,
          email: data.email,
          type: data.type,
          permissions: data.permissions,
        })
      );

      toast.success("התחברות הצליחה!", {
        position: "top-center",
        hideProgressBar: false,
        autoClose: 3000,
        rtl: true,
        closeOnClick: true,
        pauseOnFocusLoss: true,
        draggable: true,
        pauseOnHover: true,
      });

      // ניווט לדף הבית אחרי התחברות מוצלחת
      setTimeout(() => {
        navigate("/dashboard");
      }, 3000);
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "אירעה שגיאה בהתחברות",
        {
          position: "top-center",
          hideProgressBar: false,
          autoClose: 3000,
          rtl: true,
          closeOnClick: true,
          pauseOnFocusLoss: true,
          draggable: true,
          pauseOnHover: true,
        }
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    toast.info("פונקציית שכחת סיסמה תמומש בקרוב", {
      position: "top-center",
      hideProgressBar: false,
      autoClose: 3000,
      rtl: true,
      closeOnClick: true,
      pauseOnFocusLoss: true,
      draggable: true,
      pauseOnHover: true,
    });
  };

  const handleRegisterClick = () => {
    navigate("/register");
  };

  return (
    <div className="login-container">
      <ToastContainer />
      <div className="login-card">
        <div className="logo-circle">
          <span>⛵</span>
        </div>
        <h1 className="login-title">התחברות למערכת השיט</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              name="email"
              type="email"
              placeholder="כתובת מייל"
              value={formData.email}
              onChange={handleInputChange}
              onBlur={handleBlur}
              className="form-input"
            />
            {errors.email && <div className="error-msg">{errors.email}</div>}
          </div>

          <div className="form-group">
            <input
              name="password"
              type="password"
              placeholder="סיסמה"
              value={formData.password}
              onChange={handleInputChange}
              onBlur={handleBlur}
              className="form-input"
            />
            {errors.password && (
              <div className="error-msg">{errors.password}</div>
            )}
          </div>

          <div className="user-type-container">
            <label className="user-type-label">סוג משתמש:</label>
            <div className="user-type-buttons">
              {userTypes.map((user) => (
                <button
                  type="button"
                  key={user.role_id}
                  className={`user-type-button ${
                    selectedUserType === user.role_id ? "active" : ""
                  }`}
                  onClick={() => handleUserTypeSelect(user.role_id)}
                >
                  {user.name}
                </button>
              ))}
            </div>
            {errors.userType && (
              <div className="error-msg">{errors.userType}</div>
            )}
          </div>

          <div className="submit-section">
            {isLoading ? (
              <div className="loading-spinner">מתחבר...</div>
            ) : (
              <button
                type="submit"
                className="submit-btn"
                disabled={
                  !formData.email || !formData.password || !formData.userType
                }
              >
                התחברות
              </button>
            )}
          </div>

          <div className="additional-links">
            <button
              type="button"
              className="forgot-password-link"
              onClick={handleForgotPassword}
            >
              שכחת סיסמה?
            </button>

            <div className="register-link-container">
              <span>עדיין לא רשום? </span>
              <button
                type="button"
                className="register-link"
                onClick={handleRegisterClick}
              >
                להרשמה
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
