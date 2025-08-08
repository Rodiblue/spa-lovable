import React from 'react';
import styles from './operationalWorkflowsSection.module.scss';

interface IOperationalWorkflowsSectionProps {
}

export const OperationalWorkflowsSection: React.FC<IOperationalWorkflowsSectionProps> = () => {
    return (
        <div className={styles['operational-workflows-section']}>
            <div className={styles['header']}>
                <div className={styles['before-part']}>
                    <div className={styles['title']}>Operational workflows</div>
                    <div className={styles['description']}>Monitor and manage your ongoing business analyses</div>
                </div>
                <div className={styles['after-part']}></div>
            </div>
        </div>
    );
};