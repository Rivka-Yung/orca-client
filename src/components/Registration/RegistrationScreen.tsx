import React, { useEffect, useState } from "react";
import "./Registration.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

interface RegistrationFormData {
  name: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
  roleId: number | null;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  roleId?: string;
}

interface Role {
  role_id: number;
  name: string;
  notes: string | null;
}

const Registration: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegistrationFormData>({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    roleId: null,
  });

  const [roles, setRoles] = useState<Role[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<number | null>(null);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await fetch("http://localhost:3000/metadata");
        const data = await response.json();
        console.log("Data from server:", data);

        if (data.roles && Array.isArray(data.roles)) {
          setRoles(data.roles);

          // קביעת ברירת מחדל לתפקיד סקיפר
          const skipperRole = data.roles.find(
            (role: Role) => role.name === "סקיפר"
          );
          console.log("Skipper role found:", skipperRole);

          if (skipperRole) {
            setSelectedRole(skipperRole.role_id);
            setFormData((prev) => ({ ...prev, roleId: skipperRole.role_id }));
          }
        }
      } catch (error) {
        console.error("שגיאה בשליפת תפקידים:", error);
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

    fetchRoles();
  }, []);

  const validateField = (
    name: string,
    value: string | number | null
  ): string | undefined => {
    switch (name) {
      case "name":
        if (!value) return "שם מלא הוא שדה חובה";
        if (typeof value === "string" && value.length < 2) return "שם קצר מדי";
        return undefined;
      case "phone":
        if (typeof value === "string" && !/^05\d{8}$/.test(value.trim()))
          return "טלפון לא תקין";
        return undefined;
      case "email":
        if (
          typeof value === "string" &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        )
          return "אימייל לא תקין";
        return undefined;
      case "password":
        if (!value) return "סיסמה היא חובה";
        if (typeof value === "string") {
          if (value.length < 6) return "סיסמה קצרה מדי";
          if (!/(?=.*[a-zA-Zא-ת])(?=.*\d)/.test(value))
            return "הסיסמה צריכה לכלול אות ומספר";
        }
        return undefined;
      case "confirmPassword":
        if (value !== formData.password) return "הסיסמה אינה תואמת";
        return undefined;
      case "roleId":
        if (value === null) return "יש לבחור תפקיד";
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

  const handleRoleSelect = (roleId: number) => {
    console.log("Selecting role:", roleId); // נוסיף לוג
    setSelectedRole(roleId);
    setFormData((prev) => ({ ...prev, roleId }));
    setErrors((prev) => ({ ...prev, roleId: undefined }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      name: validateField("name", formData.name),
      phone: validateField("phone", formData.phone),
      email: validateField("email", formData.email),
      password: validateField("password", formData.password),
      confirmPassword: validateField(
        "confirmPassword",
        formData.confirmPassword
      ),
      roleId: validateField("roleId", formData.roleId),
    };

    Object.keys(newErrors).forEach(
      (key) =>
        newErrors[key as keyof FormErrors] === undefined &&
        delete newErrors[key as keyof FormErrors]
    );

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLoginClick = () => {
    navigate("/login");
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
      roleId: formData.roleId,
    };

    try {
      const response = await fetch("http://localhost:3000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "שגיאה כללית");
      }

      toast.success("ההרשמה הצליחה!", {
        position: "top-center",
        hideProgressBar: false,
        autoClose: 3000,
        rtl: true,
        closeOnClick: true,
        pauseOnFocusLoss: true,
        draggable: true,
        pauseOnHover: true,
      });
    } catch (error) {
      console.error(error);
      toast.error(error instanceof Error ? error.message : "אירעה שגיאה", {
        position: "top-center",
        hideProgressBar: false,
        autoClose: 3000,
        rtl: true,
        closeOnClick: true,
        pauseOnFocusLoss: true,
        draggable: true,
        pauseOnHover: true,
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
            name="name"
            placeholder="שם מלא"
            value={formData.name}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className="form-input"
          />
          {errors.name && <div className="error-msg">{errors.name}</div>}

          <input
            name="phone"
            placeholder="טלפון נייד"
            value={formData.phone}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className="form-input"
          />
          {errors.phone && <div className="error-msg">{errors.phone}</div>}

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

          <input
            name="confirmPassword"
            type="password"
            placeholder="אימות סיסמה"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className="form-input"
          />
          {errors.confirmPassword && (
            <div className="error-msg">{errors.confirmPassword}</div>
          )}

          <div className="role-buttons-container">
            {roles.map((role) => (
              <button
                type="button"
                key={role.role_id}
                className={`role-button ${
                  selectedRole === role.role_id ? "active" : ""
                }`}
                onClick={() => handleRoleSelect(role.role_id)}
              >
                {role.name}
              </button>
            ))}
          </div>
          {errors.roleId && <div className="error-msg">{errors.roleId}</div>}

          <div className="submit-section">
            {isLoading ? (
              <div className="loading-spinner">טוען...</div>
            ) : (
              <button
                type="submit"
                className="submit-btn"
                disabled={
                  !formData.name ||
                  !formData.confirmPassword ||
                  !formData.email ||
                  !formData.password ||
                  !formData.phone ||
                  !formData.roleId
                }
              >
                הרשמה
              </button>
            )}
          </div>
          <div className="login-link-container">
            <span>כבר יש לך חשבון? </span>
            <button
              onClick={handleLoginClick}
              className="login-link"
              type="button"
            >
              להתחברות
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
