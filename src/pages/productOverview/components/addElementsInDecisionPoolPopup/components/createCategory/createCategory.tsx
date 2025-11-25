import React, { useState } from 'react';
import styles from './createCategory.module.scss';
import { MynrButton } from '../../../../../../components/templates/mynrButton/mynrButton';
import { IDecisionPoolObject } from '../../../../../../redux/reducers/decisionPool.reducer';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../redux/reducers';

interface ICreateCategoryProps {
    setIsVisible: React.Dispatch<React.SetStateAction<boolean>>;
    newCreatedCategory: string;
    setNewCreatedCategory: React.Dispatch<React.SetStateAction<string>>;
};

export const CreateCategory: React.FC<ICreateCategoryProps> = (props) => {
    // REDUX
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    // STATE
    const [isNewCategoryNameExistInDecisionPoolCategories, setIsNewCategoryNameExistInDecisionPoolCategories] = useState<boolean>(false);
    const [newCategoryName, setNewCategoryName] = useState<string>('');

    const handleInputNewCategoryNameChange = (event: any) => {
        setNewCategoryName(event.target.value);
        if (isNewCategoryNameExistInDecisionPoolCategories) {
            setIsNewCategoryNameExistInDecisionPoolCategories(false);
        }
    };

    const onCancelButtonClick = () => {
        props.setIsVisible((state) => !state);
    };

    const onCreateButtonClick = () => {
        const decisionPoolCategoriesSet: Set<string> = new Set();
        decisionPoolData.forEach((element: IDecisionPoolObject) => {
            decisionPoolCategoriesSet.add(element.category);
        });
       if (!decisionPoolCategoriesSet.has(props.newCreatedCategory)) {
            props.setNewCreatedCategory(newCategoryName);
            setNewCategoryName('');
            props.setIsVisible((state) => !state);
        }
        else {
            setIsNewCategoryNameExistInDecisionPoolCategories(true);
        }
    };
    
    return (
        <div className={styles['create-category']}>
            <label className={styles['create-input']}>
                <input type={'text'}
                    id={'product-overview-create-category-input-3201084'}
                    placeholder={'New category'}
                    onChange={handleInputNewCategoryNameChange}
                ></input>
            </label>
            <div className={styles['repeat-category-name-message']}
                style={isNewCategoryNameExistInDecisionPoolCategories ? {opacity: 1} : {}}
            >This category name already exist</div>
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