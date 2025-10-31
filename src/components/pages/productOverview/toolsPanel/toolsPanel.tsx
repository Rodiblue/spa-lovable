import React from 'react';
import styles from './toolsPanel.module.scss';

interface IToolsPanelProps {};

export const ToolPanel: React.FC<IToolsPanelProps> = () => {



    return (
        <div className={styles['tools-panel']}>
            <div className={styles['content']}>
                
            </div>
        </div>
    );
};