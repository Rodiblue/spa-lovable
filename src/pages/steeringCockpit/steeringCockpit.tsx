import React from 'react';
import styles from './steeringCockpit.module.scss';
import { ControlSection } from '../../components/pages/steeringCockpitPage/controlSection/controlSection';

interface ISteeringCockpitPageProps {
}

enum EStreeringCockpitContentType {
    CONTROL,
    OVERVIEW,
    DISCOVER,
    IMPACT
}

export const StreeringCockpitPage: React.FC<ISteeringCockpitPageProps> = () => {
    // STATE
    const [contentType] = React.useState<EStreeringCockpitContentType>(EStreeringCockpitContentType.CONTROL);


    return (
        <div className={styles['steering-cockpit-page']}>
            <div className={styles['tools-row']}>
                <div className={styles['content']}>
                    <div className={styles['content-tabs']}>
                        <button className={styles['tab-button']}>Control</button>
                        <button className={styles['tab-button']}>Overview</button>
                        <button className={styles['tab-button']}>Discover</button>
                        <button className={styles['tab-button']}>Impact</button>
                    </div>
                </div>
                <div className={styles['selected-component']}>
                    <div className={styles['selected-component-content']}>
                        <div className={styles['content-tabs']}>
                            <button className={styles['tab-text']}>Control</button>
                            <button className={styles['tab-text']}>Overview</button>
                            <button className={styles['tab-text']}>Discover</button>
                            <button className={styles['tab-text']}>Impact</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles['content-row']}>
                {
                    contentType === EStreeringCockpitContentType.CONTROL ?
                        <ControlSection/> 
                        :
                        contentType === EStreeringCockpitContentType.DISCOVER ?
                            <></>
                            :
                            contentType === EStreeringCockpitContentType.OVERVIEW ?
                                <></>
                                :
                                <></>
                }
            </div>
        </div>
    );
};