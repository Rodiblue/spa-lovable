import React from 'react';
import styles from './noData.module.scss';
import NoDataImg from '../../../../assets/icons/image-icons/no-overview-function-data-image.png';
import { _t } from '../../../../localization';

export const NoData: React.FC = () => {
    return (
        <div className={styles['no-data']} role="status" aria-live="polite">
            <div className={styles['content']}>
                <div className={styles['image-container']}>
                    <img 
                        className={styles['image']} 
                        src={NoDataImg} 
                        alt={_t('no_overview_data_alt')}
                        loading="lazy"
                    />
                </div>
                <div className={styles['text-content']}>
                    <h2 className={styles['title']}>{_t('no_overview_data_title')}</h2>
                    <p className={styles['description']}>
                        {_t('no_overview_data_description')}
                    </p>
                </div>
            </div>
        </div>
    );
};