import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useAppSelector } from "../../store/reduxHooks";
import { FaUser, FaEdit, FaEye, FaEyeSlash } from "react-icons/fa";
import "./UserProfile.css";

interface UserDetailsData {
  fullName: string;
  phone: string;
}

interface UserDetailsErrors {
  fullName?: string;
  phone?: string;
}

interface PasswordFormData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface PasswordFormErrors {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

const UserProfile: React.FC = () => {
  const { t } = useTranslation();
  const user = useAppSelector((state) => state.user);
  
  const [userDetailsData, setUserDetailsData] = useState<UserDetailsData>({
    fullName: user?.name || "",
    phone: "" // We'll need to get this from user data
  });
  
  const [userDetailsErrors, setUserDetailsErrors] = useState<UserDetailsErrors>({});
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [isUserDetailsLoading, setIsUserDetailsLoading] = useState(false);
  
  const [passwordData, setPasswordData] = useState<PasswordFormData>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  
  const [passwordErrors, setPasswordErrors] = useState<PasswordFormErrors>({});
  const [isPasswordLoading, setIsPasswordLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateUserDetailsField = (name: string, value: string): string | undefined => {
    switch (name) {
      case "fullName":
        if (!value.trim()) return t("profile.user_details.validation.name_required");
        if (value.trim().length < 2) return t("profile.user_details.validation.name_short");
        return undefined;
      case "phone":
        if (!value.trim()) return t("profile.user_details.validation.phone_required");
        const phoneRegex = /^[0-9+\-\s()]+$/;
        if (!phoneRegex.test(value)) return t("profile.user_details.validation.phone_invalid");
        return undefined;
      default:
        return undefined;
    }
  };

  const validatePasswordField = (name: string, value: string): string | undefined => {
    switch (name) {
      case "currentPassword":
        if (!value) return t("profile.password.validation.current_required");
        return undefined;
      case "newPassword":
        if (!value) return t("profile.password.validation.new_required");
        if (value.length < 6) return t("profile.password.validation.new_short");
        return undefined;
      case "confirmPassword":
        if (!value) return t("profile.password.validation.confirm_required");
        if (value !== passwordData.newPassword) return t("profile.password.validation.confirm_match");
        return undefined;
      default:
        return undefined;
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
    
    if (passwordErrors[name as keyof PasswordFormErrors]) {
      const error = validatePasswordField(name, value);
      setPasswordErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handlePasswordBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const error = validatePasswordField(name, value);
    setPasswordErrors(prev => ({ ...prev, [name]: error }));
  };

  const validatePasswordForm = (): boolean => {
    const newErrors: PasswordFormErrors = {
      currentPassword: validatePasswordField("currentPassword", passwordData.currentPassword),
      newPassword: validatePasswordField("newPassword", passwordData.newPassword),
      confirmPassword: validatePasswordField("confirmPassword", passwordData.confirmPassword),
    };

    Object.keys(newErrors).forEach(
      (key) =>
        newErrors[key as keyof PasswordFormErrors] === undefined &&
        delete newErrors[key as keyof PasswordFormErrors]
    );

    setPasswordErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUserDetailsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserDetailsData(prev => ({ ...prev, [name]: value }));
    
    if (userDetailsErrors[name as keyof UserDetailsErrors]) {
      const error = validateUserDetailsField(name, value);
      setUserDetailsErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleUserDetailsBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const error = validateUserDetailsField(name, value);
    setUserDetailsErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleEditDetails = () => {
    setIsEditingDetails(true);
  };

  const handleCancelEdit = () => {
    setUserDetailsData({
      fullName: user?.name || "",
      phone: "" // Reset to original
    });
    setUserDetailsErrors({});
    setIsEditingDetails(false);
  };

  const handleSaveDetails = async () => {
    const nameError = validateUserDetailsField("fullName", userDetailsData.fullName);
    const phoneError = validateUserDetailsField("phone", userDetailsData.phone);

    if (nameError || phoneError) {
      setUserDetailsErrors({ fullName: nameError, phone: phoneError });
      return;
    }

    setIsUserDetailsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/auth/update-user", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${user?.token}`
        },
        body: JSON.stringify({
          fullName: userDetailsData.fullName.trim(),
          phone: userDetailsData.phone.trim()
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t("profile.user_details.errors.update_failed"));
      }

      toast.success(t("profile.user_details.success.updated"), {
        position: "top-center",
        autoClose: 3000,
        rtl: true,
      });

      setIsEditingDetails(false);
      setUserDetailsErrors({});
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : t("profile.user_details.errors.update_failed"),
        { position: "top-center", autoClose: 3000, rtl: true }
      );
    } finally {
      setIsUserDetailsLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePasswordForm()) return;

    setIsPasswordLoading(true);

    try {
      const response = await fetch("http://localhost:3000/auth/change-password", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${user?.token}`
        },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t("profile.password.errors.change_failed"));
      }

      toast.success(t("profile.password.success.changed"), {
        position: "top-center",
        autoClose: 3000,
        rtl: true,
      });

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
      setPasswordErrors({});
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : t("profile.password.errors.change_failed"),
        { position: "top-center", autoClose: 3000, rtl: true }
      );
    } finally {
      setIsPasswordLoading(false);
    }
  };

  const togglePasswordVisibility = (field: 'current' | 'new' | 'confirm') => {
    switch (field) {
      case 'current':
        setShowCurrentPassword(!showCurrentPassword);
        break;
      case 'new':
        setShowNewPassword(!showNewPassword);
        break;
      case 'confirm':
        setShowConfirmPassword(!showConfirmPassword);
        break;
    }
  };

  return (
    <div className="user-profile-container" dir="rtl">
      <div className="user-profile-card">
        <div className="profile-header">
          <div className="profile-icon"><FaUser /></div>
          <h1 className="profile-title">{t("profile.title")}</h1>
        </div>

        <div className="profile-content">
          <div className="user-info-section">
            <div className="section-header">
              <h2>{t("profile.user_info.title")}</h2>
              {!isEditingDetails && (
                <button className="edit-btn" onClick={handleEditDetails}>
                  <FaEdit className="edit-icon" />
                  {t("profile.user_info.edit")}
                </button>
              )}
            </div>

            {isEditingDetails ? (
              <div className="edit-form">
                <div className="form-group">
                  <label>{t("profile.user_info.name")}:</label>
                  <input
                    type="text"
                    name="fullName"
                    value={userDetailsData.fullName}
                    onChange={handleUserDetailsChange}
                    onBlur={handleUserDetailsBlur}
                    className="form-input"
                    disabled={isUserDetailsLoading}
                  />
                  {userDetailsErrors.fullName && (
                    <div className="error-msg">{userDetailsErrors.fullName}</div>
                  )}
                </div>

                <div className="form-group">
                  <label>{t("profile.user_info.phone")}:</label>
                  <input
                    type="tel"
                    name="phone"
                    value={userDetailsData.phone}
                    onChange={handleUserDetailsChange}
                    onBlur={handleUserDetailsBlur}
                    className="form-input"
                    placeholder={t("profile.user_info.phone_placeholder")}
                    disabled={isUserDetailsLoading}
                  />
                  {userDetailsErrors.phone && (
                    <div className="error-msg">{userDetailsErrors.phone}</div>
                  )}
                </div>

                <div className="info-item">
                  <label>{t("profile.user_info.email")}:</label>
                  <span className="read-only">{user?.email}</span>
                </div>

                <div className="info-item">
                  <label>{t("profile.user_info.role")}:</label>
                  <span className="read-only">
                    {user?.userType === 1 ? t("profile.user_info.manager") : t("profile.user_info.skipper")}
                  </span>
                </div>

                <div className="edit-actions">
                  <button
                    className="cancel-btn"
                    onClick={handleCancelEdit}
                    disabled={isUserDetailsLoading}
                  >
                    {t("profile.user_info.cancel")}
                  </button>
                  <button
                    className="save-btn"
                    onClick={handleSaveDetails}
                    disabled={isUserDetailsLoading}
                  >
                    {isUserDetailsLoading
                      ? t("profile.user_info.saving")
                      : t("profile.user_info.save")}
                  </button>
                </div>
              </div>
            ) : (
              <div className="info-grid">
                <div className="info-item">
                  <label>{t("profile.user_info.name")}:</label>
                  <span>{user?.name}</span>
                </div>
                <div className="info-item">
                  <label>{t("profile.user_info.phone")}:</label>
                  <span>{userDetailsData.phone || t("profile.user_info.no_phone")}</span>
                </div>
                <div className="info-item">
                  <label>{t("profile.user_info.email")}:</label>
                  <span>{user?.email}</span>
                </div>
                <div className="info-item">
                  <label>{t("profile.user_info.role")}:</label>
                  <span>
                    {user?.userType === 1 ? t("profile.user_info.manager") : t("profile.user_info.skipper")}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="password-section">
            <h2>{t("profile.password.title")}</h2>
            <p className="password-description">
              {t("profile.password.description")}
            </p>

            <form onSubmit={handlePasswordSubmit}>
              <div className="form-group">
                <div className="password-input-container">
                  <input
                    name="currentPassword"
                    type={showCurrentPassword ? "text" : "password"}
                    placeholder={t("profile.password.form.current")}
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    onBlur={handlePasswordBlur}
                    className="form-input"
                    disabled={isPasswordLoading}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => togglePasswordVisibility('current')}
                    disabled={isPasswordLoading}
                  >
                    {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {passwordErrors.currentPassword && (
                  <div className="error-msg">{passwordErrors.currentPassword}</div>
                )}
              </div>

              <div className="form-group">
                <div className="password-input-container">
                  <input
                    name="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    placeholder={t("profile.password.form.new")}
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    onBlur={handlePasswordBlur}
                    className="form-input"
                    disabled={isPasswordLoading}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => togglePasswordVisibility('new')}
                    disabled={isPasswordLoading}
                  >
                    {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {passwordErrors.newPassword && (
                  <div className="error-msg">{passwordErrors.newPassword}</div>
                )}
              </div>

              <div className="form-group">
                <div className="password-input-container">
                  <input
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder={t("profile.password.form.confirm")}
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    onBlur={handlePasswordBlur}
                    className="form-input"
                    disabled={isPasswordLoading}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => togglePasswordVisibility('confirm')}
                    disabled={isPasswordLoading}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {passwordErrors.confirmPassword && (
                  <div className="error-msg">{passwordErrors.confirmPassword}</div>
                )}
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="change-password-btn"
                  disabled={
                    isPasswordLoading ||
                    !passwordData.currentPassword ||
                    !passwordData.newPassword ||
                    !passwordData.confirmPassword
                  }
                >
                  {isPasswordLoading
                    ? t("profile.password.form.changing")
                    : t("profile.password.form.change")}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;