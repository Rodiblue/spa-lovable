import React, { useState } from 'react';
import styles from './addElementsInDecisionPoolPopup.module.scss';
import CloseIcon from './../../../../assets/sideMenu/remove-16.svg?react';

interface IAddEleementsInDecisionPoolPopupProps {
    isVisible: boolean;
    onChangeVisibility: React.Dispatch<React.SetStateAction<boolean>>;
};

export const AddElementsInDecisionPoolPopup: React.FC<IAddEleementsInDecisionPoolPopupProps> = (props) => {
    // STATE
    const [isCreateCategoryAreaVisible, setIsCreateCategoryAreaVisible] = useState<boolean>(false);
    const [newCreatedCategory, setNewCreatedCategory] = useState<string>('');

    const onCloseButtonclick = () => {
        props.onChangeVisibility((state) => !state);
    };

    return (
        <div className={styles['add-elements-in-decision-pool-popup']}
            style={props.isVisible ? {visibility: 'hidden'} : {}}
        >
            <div className={styles['content-wrap']}>
                <div className={styles['content']}>
                    <div className={styles['header-row']}>
                        <div className={styles['before-part']}>
                            <div className={styles['title-text']}>Add to Decision Pool</div>
                            <div className={styles['description-text']}>Add to your decision pool for further review</div>
                        </div>
                        <div className={styles['after-part']}>
                            <button className={styles['close-button']}
                                onClick={onCloseButtonclick}
                            >
                                <CloseIcon/>
                            </button>
                        </div>
                    </div>
                    {isCreateCategoryAreaVisible ?
                        <CreateCategory/>

                    }
                </div>
            </div>
        </div>
    );
};