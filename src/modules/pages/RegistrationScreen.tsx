import React, { useEffect, useState } from "react";
import "./Registration.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FaShip } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../store/reduxHooks";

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
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState<RegistrationFormData>({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    roleId: null,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<number | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const roles = useAppSelector((state) => state.metadata.data.roles);
  const metadataStatus = useAppSelector((state) => state.metadata.status);
  useEffect(() => {
    console.log("תפקידים ברידקס:", roles);
    if (metadataStatus === "succeeded" && roles.length > 0) {
      const defaultRole = roles[0];
      setSelectedRole(defaultRole.role_id);
      setFormData((prev) => ({ ...prev, userType: defaultRole.role_id }));
    }
  }, [metadataStatus, roles]);

  const validateField = (
    name: string,
    value: string | number | null
  ): string | undefined => {
    switch (name) {
      case "name":
        if (!value) return t("auth.register.errors.name.required");
        if (typeof value === "string" && value.length < 2)
          return t("auth.register.errors.name.short");
        return undefined;
      case "phone":
        if (typeof value === "string" && !/^05\d{8}$/.test(value.trim()))
          return t("auth.register.errors.phone.invalid");
        return undefined;
      case "email":
        if (
          typeof value === "string" &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        )
          return t("auth.register.errors.email.invalid");
        return undefined;
      case "password":
        if (!value) return t("auth.register.errors.password.required");
        if (typeof value === "string") {
          if (value.length < 6) return t("auth.register.errors.password.short");
          if (!/(?=.*[a-zA-Zא-ת])(?=.*\d)/.test(value))
            return t("auth.register.errors.password.complex");
        }
        return undefined;
      case "confirmPassword":
        if (value !== formData.password)
          return t("auth.register.errors.confirmPassword.mismatch");
        return undefined;
      case "roleId":
        if (value === null) return t("auth.register.errors.roleId.required");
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
    setSelectedRole(roleId);
    setFormData((prev) => ({ ...prev, roleId }));
    setErrors((prev) => ({ ...prev, roleId: undefined }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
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
        throw new Error(errorData.message || t("auth.register.errors.generic"));
      }

      toast.success(t("auth.register.success"), {
        position: "top-center",
        autoClose: 3000,
        rtl: true,
      });

      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : t("auth.register.errors.generic"),
        {
          position: "top-center",
          autoClose: 3000,
          rtl: true,
        }
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="registration-container">
      <ToastContainer />
      <div className="registration-card">
        <div className="logo-circle">⛵</div>
        <h1 className="registration-title">{t("auth.register.title")}</h1>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder={t("auth.register.form.name")}
            value={formData.name}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className="form-input"
          />
          {errors.name && <div className="error-msg">{errors.name}</div>}

          <input
            name="phone"
            placeholder={t("auth.register.form.phone")}
            value={formData.phone}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className="form-input"
          />
          {errors.phone && <div className="error-msg">{errors.phone}</div>}

          <input
            name="email"
            type="email"
            placeholder={t("auth.register.form.email")}
            value={formData.email}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className="form-input"
          />
          {errors.email && <div className="error-msg">{errors.email}</div>}

          <div className="password-input-container">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder={t("auth.register.form.password")}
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

          <input
            name="confirmPassword"
            type="password"
            placeholder={t("auth.register.form.confirmPassword")}
            value={formData.confirmPassword}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className="form-input"
          />
          {errors.confirmPassword && (
            <div className="error-msg">{errors.confirmPassword}</div>
          )}

          <div className="role-buttons-container">
            {metadataStatus === "succeeded" &&
              roles.map((role) => (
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
            <button
              type="submit"
              className="submit-btn"
              disabled={
                isLoading ||
                !formData.name ||
                !formData.confirmPassword ||
                !formData.email ||
                !formData.password ||
                !formData.phone ||
                !formData.roleId
              }
            >
              {isLoading ? (
                <span className="loading-spinner">
                  {t("auth.register.loading")}
                </span>
              ) : (
                t("auth.register.form.submit")
              )}
            </button>
          </div>
          <div className="login-link-container">
            <span>{t("auth.register.form.haveAccount")}</span>
            <button
              onClick={handleLoginClick}
              className="login-link"
              type="button"
            >
              {t("auth.register.form.toLogin")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
