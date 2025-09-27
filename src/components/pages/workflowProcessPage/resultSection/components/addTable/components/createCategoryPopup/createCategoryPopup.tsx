import React from 'react';
import styles from './createCategoryPopup.module.scss';
import PlusIcon from './../../../../../../../../assets/sideMenu/plus-20.svg?react';
import CloseIcon from './../../../../../../../../assets/sideMenu/remove-16.svg?react';
import { MynrButton } from '../../../../../../../templates/mynrButton/mynrButton';

interface ICreateCategoryPopupProps {
    setIsCreateCategoryPopupVisible: React.Dispatch<React.SetStateAction<boolean>>;
    decisionPoolCategories: string[];
};

export const CreateCategoryPopup: React.FC<ICreateCategoryPopupProps> = (props) => {
    // STATE
    const [isWrongCategoryName, setisWrongCategoryName] = React.useState<boolean>(false);

    const onCloseButtonclick = () => {
        props.setIsCreateCategoryPopupVisible(value => !value);
    };

    const onCreateCategoryClick = () => {

    };

    return (
        <div className={styles['create-category-popup-container']}>
            <div className={styles['create-category-popup']}>
                <div className={styles['header']}>
                    <div className={styles['before-part']}>
                        <div className={styles['title-icon-container']}>
                            <PlusIcon/>
                        </div>
                        <div className={styles['text-conrainer']}>
                            <div className={styles['title']}>Create new category</div>
                            <div className={styles['description']}>Please provide a category name. This field is required.</div>
                        </div>
                    </div>
                    <div className={styles['after-part']}>
                        <button className={styles['close-button']}
                            onClick={onCloseButtonclick}
                        >
                            <CloseIcon/>
                        </button>
                    </div>
                </div>
                <div className={styles['input-section']}>
                    <div className={styles['title-text']}>Category name</div>
                    <input
                        className={styles['input-area']}
                        id={'input-area-create-category-28201'}
                    />
                    <div className={styles['error-message']}>Wrone category name</div>
                </div>
                <div className={styles['footer']}>
                    <MynrButton
                        text='Cancel'
                        buttonStyle='secondary'
                        buttonColor='primary-color'
                        onClick={onCloseButtonclick}
                        buttonSize='small'
                    />
                    <MynrButton
                        text='Create'
                        buttonStyle='primary'
                        buttonColor='primary-color'
                        onClick={onCreateCategoryClick}
                        icon={<PlusIcon/>}
                        buttonSize='small'
                    />
                </div>
            </div>
        </div>
    );
};