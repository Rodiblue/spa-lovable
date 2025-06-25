import React from 'react';
import styles from './main.module.scss';

interface IMainPageProps {
}

export const MainPage: React.FC<IMainPageProps> = (props) => {

    return (
        <div className={styles['main-page']}>
            <span>Main Page Content Area</span>
        </div>
    );
};