import React from 'react';
import './optimize-table.scss';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
// Removed react-metric-card import - library not available
// import { Button } from 'devextreme-react/button';
import { IColum, IWorkspace, UserDatabase } from '../../../../../../models';
import { ICsFunction } from '../../../../../../models';
import { LoadPanel, Tabs } from 'devextreme-react';
import DataGrid, {
    Column, Paging,
    Pager,
    Sorting,
    Scrolling,
    FilterRow
} from 'devextreme-react/data-grid';
import { dataService } from '../../../../../../services';
import { ExportButton } from '../export-button/export-button';

interface IOptimizeTableProps {
    selectedWorkspace: IWorkspace | undefined;
    userdatabase: UserDatabase | undefined;
    selectedImpactCsFunction: ICsFunction | undefined;

    complexityImpactTableData: any[];
}

interface IOptimizeTableState {
    selectedTab: number;
    functionsImpactData: {csFunction: ICsFunction; function_name: string; function_id: string; function_label: string; tabs: {text: string;}[]; tabsNew: {text: string;}[];} | undefined;
    dataSource: any[] | undefined;
    table: IColum[];
    rightTableName: string;
    selectedTableName: string;
    pagingVisible: boolean;
    isLoading: boolean;
}

class OptimizeTable extends React.Component<IOptimizeTableProps, IOptimizeTableState> {

    private gridRef: any = null;
    private selectedSorting: {sortOrder: string; columnIndex: number;} = {sortOrder: 'desc', columnIndex: 0};
    private onSortingClick: boolean = false;
    private dataGridPosition = { of: '#loading-container-437523'};

    constructor (props: IOptimizeTableProps) {
        super(props);
        this.state = {
            selectedTab: -1,
            functionsImpactData: undefined,
            dataSource: undefined,
            table: [],
            rightTableName: '',
            selectedTableName: '',
            pagingVisible: true,
            isLoading: false
        };
    }

    getTableData = async (selectedWorkspace: IWorkspace | undefined, impactFunctionName: string) => {
        if (selectedWorkspace !== undefined) {
            this.setState({isLoading: true});
            const newSource: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, impactFunctionName);
            this.setState({dataSource: newSource});
        }
    };

    componentDidUpdate(prevProps: Readonly<IOptimizeTableProps>, prevState: Readonly<IOptimizeTableState>, snapshot?: any): void {
        if (prevState.dataSource !== this.state.dataSource) {
            this.setState({isLoading: false});
        }
    }

    componentDidMount(): void {
        if (this.props.selectedImpactCsFunction !== undefined) {
            let tables = this.props.userdatabase?.tables;
            const selectedImapactFunction: ICsFunction = this.props.selectedImpactCsFunction!;
            console.log(selectedImapactFunction.function_label)
            let newFunctionImpactData: {csFunction: ICsFunction; function_name: string;
                function_id: string; function_label: string;
                tabs: {text: string;}[]; tabsNew: {text: string;}[];} | undefined = undefined;
            let tabs: {text: string;}[] = [];
            let tabsNew: {text: string;}[] = [];
            if (tables !== undefined && tables.length > 0) {
                const funcName = selectedImapactFunction.function_label;
                tables.forEach((table: any) => {
                    const tableName = table.name;
                    const splitTableName: string[] = tableName.split('_');
                    const splitSelectImpactFunc: string[] = funcName.split('_');
                    let isCopy: boolean = true;
                    console.log(splitTableName);
                    console.log(splitSelectImpactFunc);
                    splitSelectImpactFunc.forEach((elem: string, index: number) => {
                        if (elem !== splitTableName[index]) {
                            isCopy = false;
                        }
                    });
                    console.log(isCopy)
                    if (isCopy //&& splitTableName[0] === funcName
                        ) {
                            if (isCopy) {
                                console.log('ooooooooooooooooooooooooooooo');
                                if (`${selectedImapactFunction.function_label}_diagram` !== tableName) {
                                    console.log
                                    let newTableName: string = '';
                                    let switcha: number = 0;
                                    for (let i = funcName.length + 1; i < tableName.length; ++i) {
                                        if (switcha === 0) {
                                            switcha = 1;
                                            newTableName = newTableName + tableName[i].toUpperCase();
                                            continue;
                                        }
                                        newTableName = newTableName + tableName[i];
                                    }
                                    console.log(tableName);
                                    tabs.push({text: tableName});
                                    tabsNew.push({text: newTableName});
                                }
                            }
                    }
                });
            }
            console.log(tabs)
            newFunctionImpactData = {csFunction: selectedImapactFunction,
                function_name: selectedImapactFunction.name,
                function_id: selectedImapactFunction.id,
                function_label: selectedImapactFunction.function_label,
                tabs: tabs, tabsNew: tabsNew
            };
            console.log(newFunctionImpactData);
            this.setState({functionsImpactData: newFunctionImpactData});
            if (newFunctionImpactData !== undefined && this.props.selectedWorkspace !== undefined) {
                console.log(this.props.selectedWorkspace, newFunctionImpactData.tabs[0].text);
                this.getTableData(this.props.selectedWorkspace, newFunctionImpactData.tabs[0].text);
                let table = this.props.userdatabase?.tables.filter(t => t.name === newFunctionImpactData!.tabs[0].text)[0];
                let newTable: IColum[] = [];
                if (table?.columns.find((column: IColum) => column.name === 'phase_out') !== undefined) {
                    const columPhaseOut: IColum | undefined = table?.columns.find((column: IColum) => column.name === 'phase_out');
                    if (columPhaseOut !== undefined) {
                        newTable.push(columPhaseOut);
                    }
                    const columImpacted: IColum | undefined = table?.columns.find((column: IColum) => column.name === 'impacted');
                    if (columImpacted !== undefined) {
                        newTable.push(columImpacted);
                    }
                    table?.columns.forEach((column: IColum) => {
                        if (column.name.endsWith('_id')) {
                            newTable.push(column);
                        }
                    });
                    table?.columns.forEach((column: IColum) => {
                        if (column.name !== 'impacted' && column.name !== 'phase_out' && column.name !== '_uuid' && !column.name.endsWith('_id')) {
                            newTable.push(column);
                        }
                    });
                }
                else {
                    const columImpacted: IColum | undefined = table?.columns.find((column: IColum) => column.name === 'impacted');
                    if (columImpacted !== undefined) {
                        newTable.push(columImpacted);
                    }
                    table?.columns.forEach((column: IColum) => {
                        if (column.name.endsWith('_id')) {
                            newTable.push(column);
                        }
                    });
                    table?.columns.forEach((column: IColum) => {
                        if (column.name !== 'impacted' && column.name !== '_uuid' && !column.name.endsWith('_id')) {
                            newTable.push(column);
                        }
                    });
                }
                this.setState({selectedTab: 0, table: newTable,
                    selectedTableName: newFunctionImpactData.tabs[0].text});
            }
            else {
                this.setState({selectedTab: -1, table: []});
            }
        }
    }

    onTabsSelectionChanged = (e: any) => {
        if (e.name === 'selectedIndex' && e.value !== this.state.selectedTab && this.props.selectedWorkspace !== undefined) {
            this.getTableData(this.props.selectedWorkspace, this.state.functionsImpactData!.tabs[e.value].text);
            let table = this.props.userdatabase?.tables.filter(t => t.name === this.state.functionsImpactData!.tabs[e.value].text)[0];
            let newTable = [];
            if (table?.columns.find((column: IColum) => column.name === 'phase_out') !== undefined) {
                const columPhaseOut: IColum | undefined = table?.columns.find((column: IColum) => column.name === 'phase_out');
                if (columPhaseOut !== undefined) {
                    newTable.push(columPhaseOut);
                }
                const columImpacted: IColum | undefined = table?.columns.find((column: IColum) => column.name === 'impacted');
                if (columImpacted !== undefined) {
                    newTable.push(columImpacted);
                }
                table?.columns.forEach((column: IColum) => {
                    if (column.name.endsWith('_id')) {
                        newTable.push(column);
                    }
                });
                table?.columns.forEach((column: IColum) => {
                    if (column.name !== 'impacted' && column.name !== 'phase_out' && column.name !== '_uuid' && !column.name.endsWith('_id')) {
                        newTable.push(column);
                    }
                });
            }
            else {
                const columImpacted: IColum | undefined = table?.columns.find((column: IColum) => column.name === 'impacted');
                if (columImpacted !== undefined) {
                    newTable.push(columImpacted);
                }
                table?.columns.forEach((column: IColum) => {
                    if (column.name.endsWith('_id')) {
                        newTable.push(column);
                    }
                });
                table?.columns.forEach((column: IColum) => {
                    if (column.name !== 'impacted' && column.name !== '_uuid' && !column.name.endsWith('_id')) {
                        newTable.push(column);
                    }
                });
            }
            this.setState({selectedTab: e.value, table: newTable, pagingVisible: this.state.pagingVisible,
                selectedTableName: this.state.functionsImpactData!.tabs[e.value].text
            });
        }
    };

    get dataGrid(){
        return this.gridRef?.current?.instances;
    }

    async clearFilter() {
        await this.dataGrid?.clearFilter("filterValue");
    }

    getColumnJsx = (col: IColum, n: number): JSX.Element => {
        // console.log(`${col.getJsType()}`);
        return (<Column
            cssClass={col.name === 'phase_out' ? 'testi' : ''}
            key={`table-col-${n}`}
            dataField={col.name}
            // dataType={col.getJsType()}
            sortOrder={col.name === 'phase_out' ? 'desc' : undefined}
            alignment="center"
            //visible={col.name === 'phase_out' && !this.state.selectedTableName.endsWith('_products')  ? false : true}
            cellRender={(e: any) => {
                if (col.name === 'phase_out') {
                    if (e.value === 1) {
                        return <div className='tracking-cell-phase-out-true-123'>
                            <div className='check-box-form-374289'>
                            </div>
                        </div>;
                    }
                    else {
                        return <div className='tracking-cell-phase-out-false-123'>
                            <div className='check-box-form-374289'></div>
                        </div>;
                    }
                }
                else if (col.name === 'impacted') {
                    if (e.value === 0) {
                        return <div className='tracking-cell-impacted-false-123'>
                            <div className='check-box-form-374289'></div>
                        </div>;
                    }
                    else {
                        if (this.state.dataSource !== undefined) {
                            // const imctactValue: string = `${(e.value / this.state.dataSource.length * 100).toFixed(2)}%`;
                            return <div className='tracking-cell-impacted-true-123'>
                                <div className='check-box-form-374289'></div>
                            </div>;
                        }
                    }
                }
                else {
                    let changedValue: any = e.text;
                    if (!isNaN(Number(e.text)) && e.text.split('.').length > 1) {
                        changedValue = Number(e.value).toFixed(2);
                        // changedValue = e.value;
                    }
                    return <div className='tracking-cell-main-123'>{changedValue}</div>;

                }
            }}
        >
        </Column>);
    };

    onCellClick = (e: any) => {
        if (e.rowType !== 'header' && e.rowType !== 'filter') {
        }
        else {
            this.onSortingClick = true;
        }
    };

    onOptionChanged = (e: any) => {
        // console.log(e);
        if (e.fullName.endsWith('sortIndex')) {
            this.selectedSorting.columnIndex = 0;
            this.selectedSorting.sortOrder = 'asc';
        }
        if (e.fullName.endsWith('sortOrder') && this.onSortingClick) {
            this.onSortingClick = false;
            let columnIndex: string = e.fullName.split('[')[1].split(']')[0];
            this.gridRef?.instance.clearSorting();
            this.gridRef?.instance.columnOption(0, 'sortOrder', 'asc');
            this.gridRef?.instance.columnOption(0, 'sortOrder', 'desc');
            this.selectedSorting.columnIndex = Number(columnIndex);
            if (e.value === 'asc') {
                this.gridRef?.instance.columnOption(Number(columnIndex), 'sortOrder', 'asc');
                this.selectedSorting.sortOrder = 'asc';
            }
            else {
                this.gridRef?.instance.columnOption(Number(columnIndex), 'sortOrder', 'desc');
                this.selectedSorting.sortOrder = 'desc';
            }
        }
    };

    cellGroupHeaderRender = (e: any) => {
        // console.log(e);
        return (
            <div>
                {e.value === 1 ? 'Phase out objects' : 'Remaining objects '}
            </div>
        );
    };

    render() {
        const table = this.state.table;

        return (
            <div className='optimize-table-432'>
                <div id='loading-container-437523' className='table-window-container-437523'>
                    <div className='table-additional-header-123840'>
                        <div className='tabs-wrapper-9923054'>
                            <Tabs
                                className='tabs-432398'
                                dataSource={this.state.functionsImpactData !== undefined ? this.state.functionsImpactData!.tabsNew : []}
                                // width={'auto'}
                                selectedIndex={this.state.selectedTab}
                                onOptionChanged={this.onTabsSelectionChanged}
                                disabled={false}
                                showNavButtons={true}
                                scrollByContent={true}
                                visible={true}>
                            </Tabs>
                        </div>
                        <div className='options-menu-12307538'>
                            <span className='options-buttons-348710'>
                                {/* <Button icon='pulldown' onClick={(e: any) => console.log('') // this.updateCell(4, 'phase_out', 1)
                                }></Button>
                                <Button icon='increaselinespacing'></Button>
                                <Button icon='preferences'></Button>
                                <Button icon='fullscreen'></Button> */}
                                <ExportButton
                                    table={this.state.dataSource === undefined ? [] : this.state.dataSource}
                                    table_name={'Impact data'}
                                    topDemonstration={true}
                                />
                            </span>
                        </div>
                    </div>
                    <div id='data-grid-018348' className='data-grid-018348'>
                        <DataGrid
                            ref={(ref) => this.gridRef = ref}
                            className='data-grid-component-12987457'
                            // repaintChangesOnly={true}
                            id='dataGrid'
                            dataSource={this.state.dataSource}
                            allowColumnReordering={true}
                            onOptionChanged={this.onOptionChanged}
                            onCellClick={this.onCellClick}
                            allowColumnResizing={true}
                            remoteOperations={{paging: true, sorting: true, filtering: false, grouping: false}}
                            keyExpr="_uuid"
                            showBorders={false}
                            columnAutoWidth={true}
                            showColumnLines={false}
                            showRowLines={false}
                            focusedRowEnabled={true}
                            onRowUpdated={(e) => this.clearFilter()}
                            autoNavigateToFocusedRow={false}
                            // noDataText={'Loading'}
                            loadPanel={{enabled: true}}
                        >
                            <Paging defaultPageSize={50}/>
                            <Pager visible={this.state.pagingVisible} showPageSizeSelector={true} allowedPageSizes={[50, 200, 500, 1000]} showInfo={true}></Pager>
                            <Scrolling mode="standard" showScrollbar="always"></Scrolling>
                            <Sorting mode="multiple"/>
                            <FilterRow visible={true} />
                            <Column
                                allowFiltering={true}
                                allowSearch={true}
                                caption={'phase_out'}
                                dataField={'phase_out'}
                                sortOrder={'desc'}
                                alignment="center"
                                groupIndex={0}
                                groupCellRender={this.cellGroupHeaderRender}
                            ></Column>
                            {
                                table && table?.map((c, i) => {
                                    if (c.name !== '_uuid'){
                                        return this.getColumnJsx(c,i);
                                    } else {
                                        return null;
                                    }
                                })
                            }
                        </DataGrid>
                    </div>
                </div>
                <LoadPanel visible={this.state.isLoading}
                    showIndicator={true}
                    showPane={true}
                    position={this.dataGridPosition}
                    message={'Loading'}
                    shadingColor="rgba(0,0,0,0.05)"
                />
            </div>
        );
    }
}

// REACT-REDUX CONNECTION
// map redux state to component
function mapStateToProps(state: any) {
    const { selectedImpactCsFunction } = state.csFunctions;
    const userdatabase = state.userdatabase.db;
    const { selectedWorkspace } = state.appData;

    return {
        selectedImpactCsFunction,
        userdatabase,
        selectedWorkspace
    };
}
function mapDispatchToProps(dispatch: any) {
    return bindActionCreators(
        {
        },
        dispatch
    );

}
// connect to redux
const connectedOptimizeTable = connect(mapStateToProps, mapDispatchToProps)(OptimizeTable);
export { connectedOptimizeTable as OptimizeTable };