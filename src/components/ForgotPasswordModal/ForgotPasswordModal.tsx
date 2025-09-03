import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import "./ForgotPasswordModal.css";

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  email: string;
}

interface FormErrors {
  email?: string;
}

const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<FormData>({ email: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string): string | undefined => {
    if (!email) {
      return t("auth.forgot_password.validation.email_required");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return t("auth.forgot_password.validation.email_invalid");
    }
    return undefined;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setFormData({ email: value });
    
    if (errors.email) {
      const emailError = validateEmail(value);
      setErrors({ email: emailError });
    }
  };

  const handleBlur = () => {
    const emailError = validateEmail(formData.email);
    setErrors({ email: emailError });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const emailError = validateEmail(formData.email);
    if (emailError) {
      setErrors({ email: emailError });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t("auth.forgot_password.errors.default"));
      }

      toast.success(t("auth.forgot_password.success.email_sent"), {
        position: "top-center",
        autoClose: 5000,
        rtl: true,
      });

      setFormData({ email: "" });
      setErrors({});
      onClose();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : t("auth.forgot_password.errors.default"),
        { position: "top-center", autoClose: 3000, rtl: true }
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="forgot-password-backdrop" onClick={handleBackdropClick}>
      <div className="forgot-password-modal" dir="rtl">
        <div className="forgot-password-header">
          <h2>{t("auth.forgot_password.title")}</h2>
          <button
            type="button"
            className="close-button"
            onClick={onClose}
            disabled={isLoading}
          >
            ×
          </button>
        </div>

        <div className="forgot-password-content">
          <p className="forgot-password-description">
            {t("auth.forgot_password.description")}
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="email"
                placeholder={t("auth.forgot_password.form.email_placeholder")}
                value={formData.email}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className="form-input"
                disabled={isLoading}
              />
              {errors.email && <div className="error-msg">{errors.email}</div>}
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={onClose}
                disabled={isLoading}
              >
                {t("auth.forgot_password.form.cancel")}
              </button>
              <button
                type="submit"
                className="submit-btn"
                disabled={isLoading || !formData.email}
              >
                {isLoading
                  ? t("auth.forgot_password.form.sending")
                  : t("auth.forgot_password.form.send")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordModal;