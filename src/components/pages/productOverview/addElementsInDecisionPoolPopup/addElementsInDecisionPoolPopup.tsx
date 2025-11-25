// import React from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { RootState } from '../../../../redux/reducers';
// import styles from './addElementsInDecisionPoolPopup.module.scss';
// import { MynrButton } from '../../../templates/mynrButton/mynrButton';
// import CloseIcon from './../../../../assets/sideMenu/remove-16.svg?react';
// import BoxArrowDownIcon from './../../../../assets/sideMenu/BoxArrowDown-20.svg?react';
// import PlusIcon from './../../../../assets/sideMenu/plus-20.svg?react';
// import { SelectBox as CustomSelectBox } from '../../decisionWorkspace/globalDecisionPool/components/selectBox/selectBox';
// import ExportIcon from './../../../../assets/icons/export-20.svg?react';
// import { DataGrid } from 'devextreme-react';
// import { Column, DataGridRef, FilterRow, Pager, Paging, Selection } from 'devextreme-react/cjs/data-grid';
// import { CreateCategoryPopup } from '../../workflowProcessPage/resultSection/components/addTable//components/createCategoryPopup/createCategoryPopup';
// import CheckIcon from './../../../../assets/icons/Check-18.svg?react';
// import { productOverviewActions } from '../../../../redux/actions';
// import { Dispatch } from '@reduxjs/toolkit';
// import { IDecisionPoolObject } from '../../../../redux/reducers/decisionPool.reducer';
// import { EProductOverviewContentType, IProductOverviewState } from '../../../../redux/reducers/productOverview.reducer';

// interface IAddElementsInDecisionPoolPopupProps {};

// export const AddElementsInDecisionPoolPopup: React.FC<IAddElementsInDecisionPoolPopupProps> = () => {
//     // REDUX
//     const dispatch = useDispatch<Dispatch<any>>();
//     const isAddElementsInDecisionPoolPopupVisible: boolean = useSelector((state: RootState) => (state.productOverview).isAddElementsInDecisionPoolPopupVisible);
//     const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
//     const selectedElements: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).selectedElements);
//     const contentType: EProductOverviewContentType = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).contentType);
//     // STATE
//     const [isCreateCategoryPopupVisible, setIsCreateCategoryPopupVisible] = React.useState<boolean>(false);
//     const [decisionPoolCategories, setDecisionPoolCategories] = React.useState<string[]>([]);
//     const [selectedDecisionPoolCategory, setSelectedDecisionPoolCategory] = React.useState<string>('');
//     const [existingSelectedCategoryDecisionPoolData, setExistingSelectedCategoryDecisionPoolData] = React.useState<Map<string, IDecisionPoolObject>>(new Map());
//     const [selectedTableType, setSelectedTableType] = React.useState<EProductOverviewContentType>(EProductOverviewContentType.PRODUCT_OVERVIEW);

//     const onChangeSelctedCategoryClick = (element: string) => {
//         setSelectedDecisionPoolCategory(element);
//         const newExistingSelectedCategoryDecisionPoolData: Map<string, IDecisionPoolObject> = new Map();
//         decisionPoolData.forEach((decisionPoolElement: IDecisionPoolObject) => {
//             if (decisionPoolElement.category === element) {
//                 newExistingSelectedCategoryDecisionPoolData.set(decisionPoolElement.object_id, decisionPoolElement);
//             }
//         });
//         setExistingSelectedCategoryDecisionPoolData(newExistingSelectedCategoryDecisionPoolData);
//         //
//         const newElementTypeAmounts: {selectedItemsAmount: number; unselectedItemsAmount: number;} = {selectedItemsAmount: 0, unselectedItemsAmount: 0};
//         resultSectionData.forEach((element: any) => {
//             if (newExistingSelectedCategoryDecisionPoolData.has(element.entity_id)) {
//                 newElementTypeAmounts.selectedItemsAmount += 1;
//             }
//             else {
//                 newElementTypeAmounts.unselectedItemsAmount += 1;
//             }
//         });
//         setElementTypeAmounts(newElementTypeAmounts);
//     }

//     const onCloseButtonclick = () => {
//         dispatch(productOverviewActions.updateIsAddElementsInDecisionPoolPopupVisible(!isAddElementsInDecisionPoolPopupVisible))
//     };

//     const onCreateCategoryPopupClick = () => {
//         setIsCreateCategoryPopupVisible(value => !value);
//     };

//     React.useEffect(() => {
//         setSelectedTableType(contentType);
//     }, [contentType]);

//     return (
//         <div className={styles['add-table-space']}
//             // onClick={onCloseButtonclick}
//         >
//             <div className={styles['add-table-container']}
//                 // onClick={(e: React.MouseEvent<HTMLElement>) => {e.stopPropagation()}}
//             >
//                 <div className={styles['add-table']}>
//                     <div className={styles['header']}>
//                         <div className={styles['before-part']}>
//                             <div className={styles['popup-icon-container']}>
//                                 <BoxArrowDownIcon/>
//                             </div>
//                             <div className={styles['title']}>Add elements to Decision pool</div>
//                         </div>
//                         <div className={styles['after-part']}>
//                             <button className={styles['close-button']}
//                                 onClick={onCloseButtonclick}
//                             >
//                                 <CloseIcon/>
//                             </button>
//                         </div>
//                     </div>
//                     <div className={styles['tools-row']}>
//                         <div className={styles['first-row']}>
//                             <div className={styles['before-part']}>
//                                 <div className={styles['select-box-container']}>
//                                     <div className={styles['text']}>Categories</div>
//                                     <CustomSelectBox
//                                         id='categories-select-box-120809ss24'
//                                         selectedElement={selectedDecisionPoolCategory}
//                                         elements={decisionPoolCategories}
//                                         onSelectedElementChange={onChangeSelctedCategoryClick}
//                                     />
//                                 </div>
//                                 <button className={styles['add-category-button']}
//                                     onClick={onCreateCategoryPopupClick}
//                                 >
//                                     <PlusIcon/>
//                                 </button>
//                             </div>
//                             <div className={styles['after-part']}>
//                                 <div className={styles['select-box-container']}>
//                                     <div className={styles['text']}>{`Select Unit (${1})`}</div>
//                                     <CustomSelectBox
//                                         id='units-select-box-12083309'
//                                         selectedElement={''}
//                                         elements={[]}
//                                         onSelectedElementChange={(e: string) => {console.log(e)}}
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                         <div className={styles['second-row']}>
//                             <div className={styles['before-part']}>
//                                 <div className={styles['total-elements-counter']}>
//                                     <div className={styles['text']}>Total items:</div>
//                                     <div className={styles['count']}>{10}</div>
//                                 </div>
//                             </div>
//                             <div className={styles['after-part']}>
//                                 <div className={styles['statistics-row']}>
//                                     <div className={styles['title']}>Show:</div>
//                                     <div className={styles['buttons-container']}>
//                                         <button className={`${styles['check-box-button']} ${isSelectedElementsVisible ? ` ${styles['checked']}` : ''}`}
//                                             onClick={() => {onIsSelectedElementsVisibleChange()}}
//                                         >
//                                             <div className={styles['icon-container']}>
//                                                 <CheckIcon/>
//                                             </div>
//                                             <div className={styles['text']}>Is in category<div className={styles['counter']}>{`(${elementTypeAmounts.selectedItemsAmount})`}</div></div>
//                                         </button>
//                                         <button className={`${styles['check-box-button']} ${isUnselectedElementsVisible ? ` ${styles['checked']}` : ''}`}
//                                             onClick={() => {onIsUnselectedElementsVisibleChange()}}
//                                         >
//                                             <div className={styles['icon-container']}>
//                                                 <CheckIcon/>
//                                             </div>
//                                             <div className={styles['text']}>No in category<div className={styles['counter']}>{`(${elementTypeAmounts.unselectedItemsAmount})`}</div></div>
//                                         </button>
//                                     </div>
//                                 </div>
//                                 <MynrButton
//                                     text='Export'
//                                     buttonStyle='secondary'
//                                     buttonColor='primary-color'
//                                     iconPainting='fill-icon'
//                                     onClick={onExportButtonClick}
//                                     icon={<ExportIcon/>}
//                                     iconPosition='after'
//                                     buttonSize='XS'
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                     <div className={styles['table-border-container']}>
//                         <div className={styles['table-container']}>
//                             {TableLoader}
//                             <DataGrid
//                                 ref={dataGridRef}
//                                 id={'table-3489982'}
//                                 width={'100%'}
//                                 height={'100%'}
//                                 showBorders={false}
//                                 dataSource={filteringResultSectionData}
//                             >
//                                 <Paging defaultPageSize={50}/>
//                                 <Pager visible={true} showPageSizeSelector={true} allowedPageSizes={[20, 50, 100, 500]} showInfo={true}></Pager>
//                                 <FilterRow visible={true} />
//                                 <Selection mode="multiple" selectAllMode="page" showCheckBoxesMode='none'/>
//                                 {TableColumns()}
//                             </DataGrid>
//                         </div>
//                     </div>
//                     <div className={styles['footer']}>
//                         <MynrButton
//                             buttonSize='medium'
//                             text="Add"
//                             buttonColor="primary-color"
//                             buttonStyle="tertiary"
//                             icon={<PlusIcon/>}
//                             onClick={addElementsIntoDecisionPool}
//                             disabled={selectedDecisionPoolCategory === '' ? true : false}
//                         />
//                     </div>
//                 </div>
//                 {/* {CreateCategoryPopupComponent} */}
//                 {isCreateCategoryPopupVisible ?
//                     <CreateCategoryPopup
//                         setIsCreateCategoryPopupVisible={setIsCreateCategoryPopupVisible}
//                         decisionPoolCategories={decisionPoolCategories}
//                         createNewDecisionPoolCategory={createNewDecisionPoolCategory}
//                     />
//                     :
//                     <></>
//                 }
//             </div>
//         </div>
//     );
// };