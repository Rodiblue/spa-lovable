import React from 'react';
import styles from './sphereSpace.module.scss';
import LayersIcon from './../../../../../../../../assets/sideMenu/layers.svg?react';
import RemoveIcon from './../../../../../../../../assets/sideMenu/remove-16.svg?react';

interface ISphereSpaceProps {
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
}

export const SphereSpace: React.FC<ISphereSpaceProps> = (props) => {
    return (
        <div className={styles['sphere-space']}>
            <div className={styles['header']}>
                <div className={styles['before-part']}>
                    <div className={styles['section-icon-container']}>
                        <LayersIcon/>
                    </div>
                    <div className={styles['text-container']}>
                        <div className={styles['title']}>Sphere space</div>
                        <div className={styles['description']}>Manage your workspace spheres and analyses</div>
                    </div>
                </div>
                <div className={styles['after-part']}>
                    <button className={styles['close-button']}
                        onClick={(e: any) => {props.setIsDataPopupOpened(false)}}
                    >
                        <RemoveIcon/>
                    </button>
                </div>
            </div>
        </div>
    );
};