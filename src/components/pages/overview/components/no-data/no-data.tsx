import React from 'react';
import styles from './no-data.module.scss';
import NoDataImg from '../../../../../assets/icons/image-icons/no-overview-function-data-image.png';

interface INoDataProps {

}

export const NoData: React.FC<INoDataProps> = (props) => {
    return (
        <div className={styles.noData}>
            <div className={styles.content}>
                <img className={styles.image} src={NoDataImg}/>
                <div className={styles.rowOne}>No data.</div>
                <div className={styles.rowTwo}>The Overview function is currently under development</div>
            </div>
        </div>
    );
};