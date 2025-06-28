import React from 'react';
import styles from './workplaceSpace.module.scss';

interface IWorkplaceSpaceProps {

}

export const WorkplaceSpace: React.FC<IWorkplaceSpaceProps> = (props) => {
    return (
        <div className={styles['workplace-space']}></div>
    );
};