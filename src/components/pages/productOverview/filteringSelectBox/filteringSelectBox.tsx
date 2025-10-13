import React from 'react';
import styles from './filteringSelectBox.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { productOverviewActions } from '../../../../redux/actions';
import { RootState } from '../../../../redux/reducers';
import FunnelIcon from './../../../../assets/icons/Funnel-24.svg?react';
import CloseIcon from '../../../../assets/sideMenu/remove-16.svg?react';
import { IProductOverviewState } from '../../../../redux/reducers/productOverview.reducer';
import LoopIcon from './../../../../assets/icons/MagnifyingGlass-16.svg?react';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';

interface IFilteringSelectProps {};

export const FilteringSelectBox: React.FC<IFilteringSelectProps> = () => {
    // REDUX
    const dispatch = useDispatch();
    const allFamilies: string[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).allFamilies);
    const selectedFamilies: Set<string> = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).selectedFamilies);
    const updateSelectedFamilies = (new_selected_families: Set<string>) => {
        dispatch(productOverviewActions.updateSelectedFamilies(new_selected_families));
    };
    const updateElementsToChangeSelectedFamilies = (new_elements_to_change_selected_families: Set<string>) => {
        dispatch(productOverviewActions.updateElementsToChangeSelectedFamilies(new_elements_to_change_selected_families));
    };
    // STATE
    const [isFilteringPopupOpened, setIsFilteringPopupOpened] = React.useState<boolean>(true);
    const [filteringSelectedFamilies, setFilteringSelectedFamilies] = React.useState<string[]>(Array.from(selectedFamilies));

    // METHODS

    const onApplyButtonClick = () => {
    };

    const onClearAllButtonClick = () => {
    };

    const onSearchTextChanged = (e: React.ChangeEvent<HTMLInputElement>) => {
        const searchText: string = e.target.value.toLowerCase();
        const newFilteringSelectedFamilies: string[] = [];
        selectedFamilies.forEach((family: string) => {
            if (family.toLowerCase().includes(searchText) || searchText === '') {
                newFilteringSelectedFamilies.push(family);
            }
        });
        setFilteringSelectedFamilies(newFilteringSelectedFamilies);
    };

    const changeFilteringPopupVisibility = () => {
        setIsFilteringPopupOpened(!isFilteringPopupOpened);
    };

    const onSelectedFamilyClick = (family: string) => {
        const newSelectedFamilies: Set<string> = new Set(selectedFamilies);
        newSelectedFamilies.delete(family);
        updateElementsToChangeSelectedFamilies(new Set(newSelectedFamilies));
    };

    const SelectedFamiliesList = () => {
        const selectedFamiliesComponents: JSX.Element[] = [];
        selectedFamilies.forEach((family: string) => {
            selectedFamiliesComponents.push(
                <button key={family}
                    className={styles['family-button']}
                    onClick={() => onSelectedFamilyClick(family)}
                >
                    <div className={styles['text']}>{family}</div>
                    <CloseIcon/>
                </button>
            );
        });
        return selectedFamilies;
    };

    return (
        <div className={styles['filtering-select-box']}>
            <div className={styles['title-text']}>Product families</div>
            <button className={styles['filter-button']}
                onClick={changeFilteringPopupVisibility}
            >
                <FunnelIcon/>
                <div className={styles['family-text']}>All families</div>
            </button>
            {isFilteringPopupOpened && (
                <div className={styles['filtering-popup']}>
                    <div className={styles['content']}>
                        <label className={styles['input-component']}>
                            <div className={styles['icon-container']}>
                                <LoopIcon/>
                            </div>
                            <input
                                className={styles['input-text']}
                                type='text'
                                onChange={onSearchTextChanged}
                                placeholder='Search...'
                            />
                        </label>
                        <div className={styles['table-of-families']}>
                            <div className={styles['table-header']}>
                                <button
                                    className={true ? `${styles['select-all-button']} ${styles['']}` : styles['select-all-button']}
                                    onClick={() => {}}
                                >
                                    <div className={styles['check-box-container']}>
                                        
                                    </div>
                                </button>
                                <div className={styles['header-text']}>Family</div>
                            </div>
                            <div className={styles['table-body']}>

                            </div>
                        </div>
                        <div className={styles['buttons-row']}>
                            <MynrButton
                                text='Clear all'
                                buttonStyle='secondary'
                                buttonColor='primary-color'
                                onClick={onClearAllButtonClick}
                                buttonSize='XS'
                            />
                            <MynrButton
                                text='Apply'
                                buttonStyle='primary'
                                buttonColor='primary-color'
                                onClick={onApplyButtonClick}
                                buttonSize='XS'
                            />
                        </div>
                    </div>
                </div>
            )}
            <div className={styles['family-list']}>
                {SelectedFamiliesList()}
            </div>
        </div>
    );
};