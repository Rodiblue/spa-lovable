import React from 'react';
import styles from './noSelectedSphereComment.module.scss';

interface INoSelectedSphereCommentProps {
    selectSphereSpacePopup: () => void;
}

export const NoSelectedSphereComment: React.FC<INoSelectedSphereCommentProps> = (props) => {
    
    return (
        <div className={styles['no-selected-sphere-comment']}>
            <div className={styles['comment-container']}
                onClick={() => {props.selectSphereSpacePopup()}}
            >
                <p className={styles['text']}>No sphere selected</p>
            </div>
        </div>
    );
};