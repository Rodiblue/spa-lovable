import React, { useEffect, useMemo, useState } from 'react';
import styles from './addElementsInDecisionPoolPopup.module.scss';
import CloseIcon from './../../../../assets/sideMenu/remove-16.svg?react';
import { CreateCategory } from './components/createCategory/createCategory';
import { MynrButton } from '../../../../components/templates/mynrButton/mynrButton';
import { IDecisionPoolObject } from '../../../../redux/reducers/decisionPool.reducer';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/reducers';
import { SelectBox as CustomeSelectBox } from './components/selectBox/selectBox';
import { decisionPoolActions } from '../../../../redux/actions';
import { ThunkDispatch, UnknownAction } from '@reduxjs/toolkit';

interface IAddEleementsInDecisionPoolPopupProps {
    isVisible: boolean;
    onChangeVisibility: React.Dispatch<React.SetStateAction<boolean>>;
};

export const AddElementsInDecisionPoolPopup: React.FC<IAddEleementsInDecisionPoolPopupProps> = (props) => {
    // REDUX
    const dispatch = useDispatch<ThunkDispatch<RootState, unknown, UnknownAction>>();
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    // STATE
    const [isCreateCategoryAreaVisible, setIsCreateCategoryAreaVisible] = useState<boolean>(false);
    const [newCreatedCategory, setNewCreatedCategory] = useState<string>('');
    const [selectedCategory, setSelectedCategory] = useState<string>('');
    
    const onCloseButtonclick = () => {
        props.onChangeVisibility((state) => !state);
    };

    const onOpenCreateCategoryButtonClick = () => {
        setIsCreateCategoryAreaVisible((state) => !state);
    };

    const onAddButtonClick = () => {
        props.onChangeVisibility(false);
        dispatch(decisionPoolActions.addElementsInDecisionPoolFromProductOverview(selectedCategory));
    };

    const onNewCategoryClick = (element: string) => {
        setSelectedCategory(element);
    };

    const decisionPoolCategories: string[] = useMemo(() => {
        const decisionPoolCategoriesSet: Set<string> = new Set();
        decisionPoolData.forEach((element: IDecisionPoolObject) => {
            decisionPoolCategoriesSet.add(element.category);
        });
        const newDecisionPoolCategoriesArray: string[] = Array.from(decisionPoolCategoriesSet);
        if (newCreatedCategory !== '') {
            newDecisionPoolCategoriesArray.push(newCreatedCategory);
            setSelectedCategory(newCreatedCategory);
        }
        return newDecisionPoolCategoriesArray;
    }, [newCreatedCategory]);

    return (
        <div className={styles['add-elements-in-decision-pool-popup']}
            style={props.isVisible ? {} : {visibility: 'hidden'}}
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
                        <CreateCategory
                            setIsVisible={setIsCreateCategoryAreaVisible}
                            newCreatedCategory={newCreatedCategory}
                            setNewCreatedCategory={setNewCreatedCategory}
                        />
                        :
                        <>
                            <MynrButton
                                text='Create category'
                                buttonStyle='primary'
                                buttonColor='primary-color'
                                onClick={onOpenCreateCategoryButtonClick}
                                buttonSize='small'
                            />
                            <div className={styles['element-container']}>
                                <div className={styles['element-title']}>Category</div>
                                <CustomeSelectBox
                                    id={'select-new-product-overview-category-12956565'}
                                    selectedElement={selectedCategory}
                                    elements={decisionPoolCategories}
                                    onSelectedElementChange={onNewCategoryClick}
                                />
                            </div>
                            <div className={styles['buttons-row']}>
                                <MynrButton
                                    text='Add'
                                    buttonStyle='primary'
                                    buttonColor='primary-color'
                                    onClick={onAddButtonClick}
                                    buttonSize='small'
                                />
                            </div>
                        </>
                    }
                </div>
            </div>
        </div>
    );
};