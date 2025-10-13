import React from 'react';
import styles from './productOverview.module.scss';
import { MynrButton } from '../../components/templates/mynrButton/mynrButton';
import ExportIcon from './../../assets/icons/export-20.svg?react';
import FadersIcon from './../../assets/icons/Faders-20.svg?react';
import { DataGrid } from 'devextreme-react';
import { DataGridRef, FilterRow, Pager, Paging, Selection } from 'devextreme-react/cjs/data-grid';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/reducers';
import { IProductOverviewState } from '../../redux/reducers/productOverview.reducer';
import { FilteringSelectBox } from '../../components/pages/productOverview/filteringSelectBox/filteringSelectBox';

interface IProductOverviewProps {};

export const ProductOverviewPage: React.FC<IProductOverviewProps> = () => {
    const dataGridRef: React.Ref<DataGridRef<any, any>> = React.createRef();
    //REDUX
    const filteringProductOverviewData: Object[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).filteringProductOverviewData);
    const isLoadingInProductOverview: boolean = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).isLoading);

    // METHODS
    
    const onExportButtonClick = () => {
        console.log('Export button clicked');
    };

    const TableLoader = React.useMemo(() => {
        if (isLoadingInProductOverview) {
            return (
                <div className={styles['loading-space']}>
                    <div className={styles['loader-container']}>
                        <div className={styles['loading-text']}>Loading</div>
                        <div className={styles['loading-line-one']}></div>
                        <div className={styles['loading-line-two']}></div>
                    </div>
                </div>
            );
        }
        else {
            return (<></>);
        }
    }, [isLoadingInProductOverview]);

    return (
        <div className={styles['product-overview-page']}>
            <div className={styles['tools-row']}>
                <div className={styles['before-part']}>
                   <FilteringSelectBox/>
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
                    {TableLoader}
                    <DataGrid
                        ref={dataGridRef}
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