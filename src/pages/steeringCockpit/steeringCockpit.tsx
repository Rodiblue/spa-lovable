import React from 'react';
import styles from './steeringCockpit.module.scss';
import { ControlSection } from '../../components/pages/steeringCockpitPage/controlSection/controlSection';
import { OverviewPage } from '../overview/overview';

interface ISteeringCockpitPageProps {
}

enum EStreeringCockpitContentType {
    CONTROL = 'CONTROL',
    OVERVIEW = 'OVERVIEW',   
}

export const StreeringCockpitPage: React.FC<ISteeringCockpitPageProps> = () => {
    // STATE
    const [contentType, setContentType] = React.useState<EStreeringCockpitContentType>(EStreeringCockpitContentType.CONTROL);

    const onTabButtonClick = (contentType: EStreeringCockpitContentType) => {
        setContentType(contentType);
    };

    return (
        <div className={styles['steering-cockpit-page']}>
            <div className={styles['tools-row']}>
                <div className={styles['content']}>
                    <button className={`${styles['tab-button']}${contentType === EStreeringCockpitContentType.CONTROL ? ` ${styles['selected']}` : ''}`}
                        onClick={() => onTabButtonClick(EStreeringCockpitContentType.CONTROL)}
                    >Control</button>
                    <button className={`${styles['tab-button']}${contentType === EStreeringCockpitContentType.OVERVIEW ? ` ${styles['selected']}` : ''}`}
                        onClick={() => onTabButtonClick(EStreeringCockpitContentType.OVERVIEW)}
                    >Overview</button>
                </div>
            </div>
            <div className={styles['content-row']}>
                {
                    contentType === EStreeringCockpitContentType.CONTROL ?
                        <ControlSection/> 
                        :
                        contentType === EStreeringCockpitContentType.OVERVIEW ?
                            <OverviewPage/>
                            :
                            <></>
                }
            </div>
        </div>
    );
};