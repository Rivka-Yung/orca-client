import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FaShip } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { setUser } from "../../store/slices/userSlice";
import { useAppDispatch, useAppSelector } from "../../store/reduxHooks";
import ForgotPasswordModal from "../../components/ForgotPasswordModal/ForgotPasswordModal";

// Define the types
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
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    userType: null,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  console.log('Login component rendered. isLoading is:', isLoading);
  const [selectedUserType, setSelectedUserType] = useState<number | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);

  const user = useAppSelector((state) => state.user);
  useEffect(() => {
    console.log("משתמש ברידקס:", user);
  }, [user]);

  const roles = useAppSelector((state) => state.metadata.data.roles);
  const metadataStatus = useAppSelector((state) => state.metadata.status);
  useEffect(() => {
    console.log("תפקידים ברידקס:", roles);
    if (metadataStatus === "succeeded" && roles.length > 0) {
      const defaultRole = roles[0];
      setSelectedUserType(defaultRole.role_id);
      setFormData((prev) => ({ ...prev, userType: defaultRole.role_id }));
    }
  }, [metadataStatus, roles]);

  const validateField = (
    name: string,
    value: string | number | null
  ): string | undefined => {
    switch (name) {
      case "email":
        if (!value) return t("auth.login.validation.email_required");
        if (
          typeof value === "string" &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        )
          return t("auth.login.validation.email_invalid");
        return undefined;
      case "password":
        if (!value) return t("auth.login.validation.password_required");
        if (typeof value === "string" && value.length < 6)
          return t("auth.login.validation.password_short");
        return undefined;
      case "userType":
        if (value === null)
          return t("auth.login.validation.user_type_required");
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

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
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
    console.log('Setting isLoading to TRUE');
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        // Map server error messages to translation keys
        let errorKey = "auth.login.errors.login"; // default error

        if (data.message === "מייל לא קיים") {
          errorKey = "auth.login.errors.email_not_found";
        } else if (data.message === "הסיסמא שגויה") {
          errorKey = "auth.login.errors.password_incorrect";
        } else if (data.message === "סוג המשתמש לא תואם") {
          errorKey = "auth.login.errors.user_type_mismatch";
        } else if (response.status === 500) {
          errorKey = "auth.login.errors.server_error";
        }

        throw new Error(t(errorKey));
      }

      toast.success(t("auth.login.success.login"), {
        position: "top-center",
        autoClose: 1200,
        rtl: true,
      });

      // שמירה ב-Redux ו-localStorage
      const userData = {
        id: data.user.userId,
        name: data.user.name,
        userType: data.user.type,
        email: data.user.email,
        token: data.token,
      };

      dispatch(setUser(userData));
      localStorage.setItem("user", JSON.stringify(userData));

      setTimeout(() => {
        navigate("/dashboard");
      }, 3000);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : t("auth.login.errors.login"),
        { position: "top-center", autoClose: 3000, rtl: true }
      );
    } finally {
      console.log('Setting isLoading to FALSE');
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setShowForgotPasswordModal(true);
  };

  const handleCloseForgotPasswordModal = () => {
    setShowForgotPasswordModal(false);
  };

  const handleRegisterClick = () => {
    navigate("/register");
  };

  return (
    <div className="login-container" dir="rtl">
      <ToastContainer />
      <div className="login-card">
        <div className="logo-circle">
          ⛵
        </div>
        <h1 className="login-title">{t("auth.login.title")}</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              name="email"
              type="email"
              placeholder={t("auth.login.form.email")}
              value={formData.email}
              onChange={handleInputChange}
              onBlur={handleBlur}
              className="form-input"
            />
            {errors.email && <div className="error-msg">{errors.email}</div>}
          </div>

          <div className="form-group">
            <div className="password-input-container">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder={t("auth.login.form.password")}
                value={formData.password}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className="form-input"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </button>
            </div>
            {errors.password && (
              <div className="error-msg">{errors.password}</div>
            )}
          </div>

          <div className="user-type-container">
            <label className="user-type-label">
              {t("auth.login.form.user_type")}:
            </label>
            <div className="user-type-buttons">
              {metadataStatus === "succeeded" &&
                roles.map((role) => (
                  <button
                    type="button"
                    key={role.role_id}
                    className={`user-type-button ${selectedUserType === role.role_id ? "active" : ""
                      }`}
                    onClick={() => handleUserTypeSelect(role.role_id)}
                  >
                    {role.name}
                  </button>
                ))}
            </div>
            {errors.userType && (
              <div className="error-msg">{errors.userType}</div>
            )}
          </div>

          <div className="submit-section">
            {/* <button
              type="submit"
              className="submit-btn"
              disabled={
                isLoading || !formData.email || !formData.password || !formData.userType
              }
            >
              {isLoading ? (
                <span className="loading-spinner">
                  {t("auth.login.form.loading")}
                </span>
              ) : (
                t("auth.login.form.login")
              )}
            </button> */}

            {/* <button
              type="submit"
              className={`submit-btn ${isLoading ? 'is-loading' : ''}`}
              disabled={
                isLoading || !formData.email || !formData.password || !formData.userType
              }
            >
              <span className="button-text">
                {t("auth.login.form.login")}
              </span>
              <span className="loading-spinner" />
            </button> */}

            <button
              type="submit"
              className={`submit-btn ${isLoading ? 'is-loading' : ''}`}
              disabled={
                isLoading || !formData.email || !formData.password || !formData.userType
              }
            >
              <span className="button-text">
                {t("auth.login.form.login")}
              </span>
              <span className="loading-spinner" />
            </button>
          </div>

          <div className="additional-links">
            <button
              type="button"
              className="forgot-password-link"
              onClick={handleForgotPassword}
            >
              {t("auth.login.form.forgot_password")}
            </button>

            <div className="register-link-container">
              <span>{t("auth.login.form.no_account")} </span>
              <button
                type="button"
                className="register-link"
                onClick={handleRegisterClick}
              >
                {t("auth.login.form.register")}
              </button>
            </div>
          </div>
        </form>
      </div>

      <ForgotPasswordModal
        isOpen={showForgotPasswordModal}
        onClose={handleCloseForgotPasswordModal}
      />
    </div>
  );
};

export default Login;
