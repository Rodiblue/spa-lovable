import React from 'react';
import styles from './createCategoryPopup.module.scss';

interface ICreateCategoryPopupProps {
    setIsCreateCategoryPopupVisible: React.Dispatch<React.SetStateAction<boolean>>;
    decisionPoolCategories: string[];
};

export const CreateCategoryPopup: React.FC<ICreateCategoryPopupProps> = () => {
    return (
        <div className={styles['create-category-popup']}>
            <button>sdkjgkjgskjslk</button>
        </div>
    );
};