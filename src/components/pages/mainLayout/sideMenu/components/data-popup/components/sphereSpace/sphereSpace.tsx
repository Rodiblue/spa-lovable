import React from 'react';
import styles from './sphereSpace.module.scss';
import LayersIcon from './layers.svg?react';

interface ISphereSpaceProps {
}

export const SphereSpace: React.FC<ISphereSpaceProps> = (props) => {
    return (
        <div className={styles['sphere-space']}>
            <div className={styles['header']}>
                <div className={styles['section-icon-container']}>
                    <LayersIcon/>
                </div>
            </div>
        </div>
    );
};