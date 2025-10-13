import React from 'react';
import styles from './productOverview.module.scss';
import FunnelIcon from './../../assets/icons/Funnel-24.svg?react';
import { MynrButton } from '../../components/templates/mynrButton/mynrButton';
import ExportIcon from './../../assets/icons/export-20.svg?react';
import FadersIcon from './../../assets/icons/Faders-20.svg?react';
import { DataGrid } from 'devextreme-react';
import { FilterRow, Pager, Paging, Selection } from 'devextreme-react/cjs/data-grid';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/reducers';
import { IProductOverviewState } from '../../redux/reducers/productOverview.reducer';

interface IProductOverviewProps {};

export const ProductOverviewPage: React.FC<IProductOverviewProps> = () => {
    //REDUX
    const filteringProductOverviewData: Object[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).filteringProductOverviewData);

    const onExportButtonClick = () => {
        console.log('Export button clicked');
    };

    return (
        <div className={styles['product-overview-page']}>
            <div className={styles['tools-row']}>
                <div className={styles['before-part']}>
                    <div className={styles['filtering-select-box']}>
                        <div className={styles['title']}>Product families</div>
                        <button className={styles['filter-button']}>
                            <FunnelIcon/>
                            <div className={styles['family-text']}>All families</div>
                        </button>
                        <div className={styles['family-list']}>
                            <div className={styles['family-item']}>Family 1</div>
                            <div className={styles['family-item']}>Family 2</div>
                            <div className={styles['family-item']}>Family 3</div>
                        </div>
                    </div>
                </div>
                <div className={styles['after-part']}>
                    <MynrButton
                        text='Export'
                        buttonStyle='secondary'
                        buttonColor='primary-color'
                        onClick={onExportButtonClick}
                        icon={<ExportIcon/>}
                        buttonSize='small'
                    />
                    <MynrButton
                        text='Columns'
                        buttonStyle='primary'
                        buttonColor='primary-color'
                        onClick={onExportButtonClick}
                        icon={<FadersIcon/>}
                        buttonSize='small'
                    />
                </div>
            </div>
            <div className={styles['table-border-container']}>
                <div className={styles['table-container']}>
                    {/* {TableLoader} */}
                    <DataGrid
                        // ref={dataGridRef}
                        id={'product-overview-table-34100982'}
                        width={'100%'}
                        height={'100%'}
                        showBorders={false}
                        dataSource={filteringProductOverviewData}
                    >
                        <Paging defaultPageSize={50}/>
                        <Pager visible={true} showPageSizeSelector={true} allowedPageSizes={[20, 50, 100, 500]} showInfo={true}></Pager>
                        <FilterRow visible={true} />
                        <Selection mode="multiple" selectAllMode="page" showCheckBoxesMode='none'/>
                        {/* {TableColumns()} */}
                    </DataGrid>
                </div>
            </div>
        </div>
    );
};