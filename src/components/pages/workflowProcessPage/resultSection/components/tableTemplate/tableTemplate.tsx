import React from 'react';
import styles from './tableTemplate.module.scss';

interface ITableTemplateProps {
}

export const TableTemplate: React.FC<ITableTemplateProps> = () => {
    return (
        <div className={styles['table-template']}>
            <div className={styles['table-header']}>
                <div className={styles['header-cell']}>Column 1</div>
                <div className={styles['header-cell']}>Column 2</div>
                <div className={styles['header-cell']}>Column 3</div>
            </div>
            <div className={styles['table-body']}>
                <div className={styles['body-row']}>
                    <div className={styles['body-cell']}>Data 1</div>
                    <div className={styles['body-cell']}>Data 2</div>
                    <div className={styles['body-cell']}>Data 3</div>
                </div>
                {/* More rows can be added here */}
            </div>
        </div>
    );
};