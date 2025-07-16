import React from 'react';
import './ButtonDetail.css';
import { useTranslation } from 'react-i18next';

interface SailActionBarProps {
    // onAddClick: () => void;
    // onUpdateClick: () => void;
    // onSettingsClick: () => void;
    isAddDisabled?: boolean;
    isUpdateDisabled?: boolean;
    isSettingsDisabled?: boolean;
}

const SailActionBar: React.FC<SailActionBarProps> = ({
    
}) => {
    const { t } = useTranslation();

    return (
        <div className="sail-action-bar">
            {/* כפתור חזרה לרשימה */}
            <button
                className="action-button secondary-action"
            >
                {t('sailActionBar.backToList')}
            </button>

            {/* כפתור עריכה */}
            <button
                className="action-button secondary-action"

            >
                {t('sailActionBar.editSail')}
            </button>

            {/* כפתור הוספת הזמנה */}
            <button
                className="action-button primary-action"
            >
                {t('sailActionBar.addOrder')}
            </button>
        </div>
    );
};

export default SailActionBar;