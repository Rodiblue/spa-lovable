import React from 'react';
// import styles from './filteringPopup.module.scss';
// import LoopIcon from './../../../../assets/icons/MagnifyingGlass-16.svg?react';
// import { MynrButton } from '../../../templates/mynrButton/mynrButton';
// import { DataGrid } from 'devextreme-react';
// import { Column, DataGridRef, Selection } from 'devextreme-react/cjs/data-grid';

interface IFilteringPopupProps {
    selectedColumn: string;
};

export const FilteringPopup: React.FC<IFilteringPopupProps> = () => {
    // const dataGridRef: React.Ref<DataGridRef<any, any>> = React.createRef();

    // const handleInputNewThreadNameChange = () => // (event: React.ChangeEvent<HTMLInputElement>) => {
    //     // setNewThreadName(event.target.value);
    // };

    // const onClearAllButtonClick = () => {
    // };

    // const onApplyButtonClick = () => {
    // };

    // return (
    //     <div className={styles['filtering-popup']}
    //         id={'product-overview-filtering-popup-12-09058'}
    //         style={{visibility: 'hidden'}}
    //         onClick={(e: any) => {e.stopPropagation()}}
    //     >
    //         <div className={styles['content']}>
    //             <label className={styles['search-input']}>
    //                 <input type={'text'}
    //                     id={'product-overview-filtering-popup-search-input-3201084'}
    //                     placeholder={'Search'}
    //                     onChange={handleInputNewThreadNameChange}
    //                 ></input>
    //                 <LoopIcon/>
    //             </label>
    //             <div className={styles['table-body']}>
    //                 <DataGrid
    //                     ref={dataGridRef}
    //                     id={'filtering-select-box-all-families-34100982'}
    //                     width={'100%'}
    //                     showBorders={false}
    //                     dataSource={[]}
    //                     showColumnHeaders={false}
    //                     // onSelectedRowKeysChange={onSelectedRowKeysChange}
    //                     allowColumnReordering={true}
    //                 >
    //                     <Selection mode="multiple"  selectAllMode="allPages" showCheckBoxesMode='always'/>
    //                     <Column
    //                         dataField={'family'}
    //                         alignment="left"
    //                         sortOrder={undefined}
    //                         // cellRender={objectIdCellRender}
    //                     />
    //                 </DataGrid>
    //             </div>
    //             <div className={styles['buttons-row']}>
    //                 <MynrButton
    //                     text='Clear all'
    //                     buttonStyle='secondary'
    //                     buttonColor='primary-color'
    //                     onClick={onClearAllButtonClick}
    //                     buttonSize='XS'
    //                 />
    //                 <MynrButton
    //                     text='Apply'
    //                     buttonStyle='primary'
    //                     buttonColor='primary-color'
    //                     onClick={onApplyButtonClick}
    //                     buttonSize='XS'
    //                 />
    //             </div>
    //         </div>
    //     </div>
    // );
    return (<></>);
};