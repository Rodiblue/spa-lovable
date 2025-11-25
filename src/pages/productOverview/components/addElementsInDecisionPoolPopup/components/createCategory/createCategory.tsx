import React from 'react';
import styles from './createCategory.module.scss';
import { MynrButton } from '../../../../../../components/templates/mynrButton/mynrButton';

interface ICreateCategoryProps {
    isVisible: boolean;
    setIsVisible: React.Dispatch<React.SetStateAction<boolean>>;
};

export const CreateCategory: React.FC<ICreateCategoryProps> = (props) => {

    const handleInputNewCategoryNameChange = (e: any) => {

    };

    const onCancelButtonClick = (e: any) => {
        props.setIsVisible((state) => !state)
    };

    const onCreateButtonClick = (e: any) => {

    };
    
    return (
        <div className={styles['create-category']}>
            <label className={styles['create-input']}>
                <input type={'text'}
                    id={'product-overview-create-category-input-3201084'}
                    placeholder={'Search'}
                    onChange={handleInputNewCategoryNameChange}
                ></input>
            </label>
            <div className={styles['buttons-row']}>
                <MynrButton
                    text='Cancel'
                    buttonStyle='primary'
                    buttonColor='primary-color'
                    onClick={onCancelButtonClick}
                    buttonSize='small'
                />
                <MynrButton
                    text='Create'
                    buttonStyle='secondary'
                    buttonColor='primary-color'
                    onClick={onCreateButtonClick}
                    buttonSize='small'
                />
            </div>
        </div>
    );
};