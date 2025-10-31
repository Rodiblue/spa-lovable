import React from 'react';
import styles from './filteringSelectBox.module.scss';
// import { useDispatch, useSelector } from 'react-redux';
// import { productOverviewActions } from '../../../../redux/actions';
// import { RootState } from '../../../../redux/reducers';
// import FunnelIcon from './../../../../assets/icons/Funnel-24.svg?react';
// import CloseIcon from '../../../../assets/sideMenu/remove-16.svg?react';
// import { IProductOverviewState } from '../../../../redux/reducers/productOverview.reducer';
// import LoopIcon from './../../../../assets/icons/MagnifyingGlass-16.svg?react';
// import { MynrButton } from '../../../templates/mynrButton/mynrButton';
// import { DataGrid } from 'devextreme-react';
// import CheckIcon from './../../../../assets/icons/Check-18.svg?react';
// import { Column, DataGridRef, Selection } from 'devextreme-react/cjs/data-grid';

interface IFilteringSelectProps {};

export const FilteringSelectBox: React.FC<IFilteringSelectProps> = () => {
    // const dataGridRef: React.Ref<DataGridRef<any, any>> = React.createRef();
    // // REDUX
    // const dispatch = useDispatch();
    // const allFamilies: string[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).allFamilies);
    // const selectedFamilies: Set<string> = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).selectedFamilies);
    // const updateSelectedFamilies = (new_selected_families: Set<string>) => {
    //     dispatch(productOverviewActions.updateSelectedFamilies(new_selected_families));
    // };
    // // STATE
    // const [isFilteringPopupOpened, setIsFilteringPopupOpened] = React.useState<boolean>(false);
    // const [filteringAllFamilies, setFilteringAllFamilies] = React.useState<{family: string}[]>([]);
    // const [searchText, setSearchText] = React.useState<string>('');
    // const [selectedTableElements, setSelectedTableElements] = React.useState<{family: string}[]>([]);

    // // METHODS

    // const onSelectedRowKeysChange = (value: any) => {
    //     setSelectedTableElements(value);
    // };

    // const onMultipleFamiliesSectionClick = () => {
    //     // if (selectedFamilies.size === allFamilies.length) {
    //     //     updateSelectedFamilies(new Set<string>());
    //     // }
    //     // else {
    //     //     updateSelectedFamilies(new Set<string>([...allFamilies]));
    //     // }
    //     if (dataGridRef.current === null) {
    //         return null;
    //     }
    //     if (dataGridRef.current!.instance().getSelectedRowKeys().length === allFamilies.length) {
    //         dataGridRef.current!.instance().selectRowsByIndexes([]);
    //     }
    //     else {
    //         const selectedRows: number[] = [];
    //         for (let i: number = 0; i < allFamilies.length; ++i) {
    //             selectedRows.push(i);
    //         }
    //         dataGridRef.current!.instance().selectRowsByIndexes(selectedRows);
    //     }
    // };

    // const onApplyButtonClick = () => {
    //     const newSelectedFamilies: Set<string> = new Set(selectedFamilies);
    //     selectedTableElements.forEach((item: {family: string}) => {
    //         if (newSelectedFamilies.has(item.family)) {
    //             newSelectedFamilies.delete(item.family);
    //         }
    //         else {
    //             newSelectedFamilies.add(item.family);
    //         }
    //     });
    //     updateSelectedFamilies(newSelectedFamilies);
    //     setIsFilteringPopupOpened(false);
    // };

    // const onClearAllButtonClick = () => {
    //     dataGridRef.current!.instance().selectRowsByIndexes([])
    //     // updateSelectedFamilies(new Set());
    // };

    // const onSearchTextChanged = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const search_text: string = e.target.value.toLowerCase();
    //     setSearchText(search_text);
    //     const newFilteringAllFamilies: {family: string}[] = [];
    //     allFamilies.forEach((family: string) => {
    //         if (family.toLowerCase().includes(search_text) || search_text === '') {
    //             newFilteringAllFamilies.push({family});
    //         }
    //     });
    //     setFilteringAllFamilies(newFilteringAllFamilies);
    // };

    // const changeFilteringPopupVisibility = () => {
    //     setIsFilteringPopupOpened(!isFilteringPopupOpened);
    // };

    // const onSelectedFamilyClick = (family: string) => {
    //     const newSelectedFamilies: Set<string> = new Set(selectedFamilies);
    //     newSelectedFamilies.delete(family);
    //     updateSelectedFamilies(newSelectedFamilies);
    // };

    // const SelectedFamiliesList = () => {
    //     const selectedFamiliesComponents: JSX.Element[] = [];
    //     selectedFamilies.forEach((family: string) => {
    //         selectedFamiliesComponents.push(
    //             <button key={family}
    //                 className={styles['family-button']}
    //                 onClick={() => onSelectedFamilyClick(family)}
    //             >
    //                 <div className={styles['text']}>{family}</div>
    //                 <CloseIcon/>
    //             </button>
    //         );
    //     });
    //     return selectedFamiliesComponents;
    // };

    // const selectedCellRender = (element: any) => {
    //     return (
    //         <div className={`${styles['selected-check-box']} ${selectedFamilies.has(element.data.family) ? styles['checked'] : ''}`}>
    //             <div className={styles['icon-container']}>
    //                 <CheckIcon/>
    //             </div>
    //         </div>
    //     );
    // };

    // React.useEffect(() => {
    //     const newFilteringAllFamilies: {family: string}[] = [];
    //     allFamilies.forEach((family: string) => {
    //         if (family.toLowerCase().includes(searchText) || searchText === '') {
    //             newFilteringAllFamilies.push({family});
    //         }
    //     });
    //     setFilteringAllFamilies(newFilteringAllFamilies);
    // }, [allFamilies]);

    return (
        <div className={styles['filtering-select-box']}>
            {/* <div className={styles['title-text']}>Product families</div>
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
                                    className={selectedTableElements.length === allFamilies.length || allFamilies.length === selectedFamilies.size ? `${styles['select-all-button']} ${styles['checked']}` : styles['select-all-button']}
                                    onClick={onMultipleFamiliesSectionClick}
                                >
                                    <div className={styles['icon-container']}>
                                        <CheckIcon/>
                                    </div>
                                </button>
                                <div className={styles['header-text']}>Family</div>
                            </div>
                            <div className={styles['table-body']}>
                                <DataGrid
                                    ref={dataGridRef}
                                    id={'filtering-select-box-all-families-34100982'}
                                    width={'100%'}
                                    showBorders={false}
                                    dataSource={filteringAllFamilies}
                                    showColumnHeaders={false}
                                    onSelectedRowKeysChange={onSelectedRowKeysChange}
                                >
                                    <Selection mode="multiple" selectAllMode="page" showCheckBoxesMode='none'/>
                                    <Column
                                        dataField={'selected'}
                                        alignment="left"
                                        cellRender={selectedCellRender}
                                        width={'32px'}
                                    />
                                    <Column
                                        dataField={'family'}
                                        alignment="left"
                                        sortOrder={undefined}
                                        // cellRender={objectIdCellRender}
                                    />
                                </DataGrid>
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
            </div> */}
        </div>
    );
};