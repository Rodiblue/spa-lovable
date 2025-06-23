import React from 'react';
import styles from './tables-to-select-nodes.module.scss';
import ModeOnGraph from '../../../../../../discover-page-components/graphs/modeOnGraph';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../../redux/reducers';
import { DataGrid } from 'devextreme-react';
import { Column, FilterRow, MasterDetail, Pager, Paging, Scrolling, Selection } from 'devextreme-react/data-grid';
import { IGraphEntityInfo } from '../../../../../../discover-page-components/graphs/parentGraph';
import { ReactComponent as PlusIcon } from './../../../../../../../assets/icons-categories/default-icons/plus-icon-one.svg';
import { ReactComponent as CrossIcon } from './../../../../../../../assets/icons-categories/default-icons/cross-icon.svg';

interface ITablesToSelectNodes {
    link_on_table: {link: any;};
}

export const TablesToSelectNodes: React.FC<ITablesToSelectNodes> = (props) => {
    let selected_nodes_table_ref: any = React.useRef(null);
    let nodes_to_select_table_ref: any = React.useRef(null);
    // REDUX
    const mode_on_graph: ModeOnGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_on_graph);
    const is_selected_nodes_table_main: boolean = useSelector((state: RootState) => state.discoverGraphs.is_selected_nodes_table_main);
    // const main_entity: string = useSelector((state: RootState) => state.discoverGraphs.main_entity);
    // const selected_entity: string = useSelector((state: RootState) => state.discoverGraphs.selected_entity);
    // const selected_category: string = useSelector((state: RootState) => state.discoverGraphs.selected_category);
    const graph_nodes_info_by_entities: Map<string, IGraphEntityInfo> = useSelector((state: RootState) => state.discoverGraphs.graph_nodes_info_by_entities);
    // ACTIONS
    // STATE
    const [main_table_data_mode_on, set_main_table_data_mode_on] = React.useState<{main_column_name: string, width: number}>({main_column_name: 'node_label', width: 250}); // Make global
    const [selected_nodes_table, set_selected_nodes_table] = React.useState<any[]>([]);
    const [nodes_to_select_table, set_nodes_to_select_table] = React.useState<any[]>([]);

    const getTableColumns = () => {
        let table_columns = [];
        const first_column: string | undefined = mode_on_graph!.getGraphNodesInfoByEntities().get(mode_on_graph?.getSelectedEntity()!)!.column_names.find((column_name: string) => column_name.endsWith('_id'));
        if (first_column !== undefined) {
            main_table_data_mode_on.main_column_name = first_column;
            table_columns.push(
                <Column
                    key={1}
                    caption={first_column}
                    dataField={first_column}
                    alignment="left"
                />
            );
        }
        else {
            table_columns.push(
                <Column
                    key={1}
                    caption={'node_label'}
                    dataField={'node_label'}
                    alignment="left"
                />
            );
        }
        mode_on_graph!.getGraphNodesInfoByEntities().get(mode_on_graph?.getSelectedEntity()!)!.column_names.forEach((value: string, index: number) => {
            if (value !== 'node_id' && value !== 'node_label' && value !== first_column && value !== 'selected') {
                table_columns.push(
                    <Column
                        key={index + 2}
                        caption={value}
                        dataField={value}
                        alignment="left"
                    />
                );
            }
        });
        return table_columns;
    };

    const onSelectedNodesTableCellClick = (e: any) => {
        if (e.columnIndex === 1 && e.rowType === 'data') {
            if (mode_on_graph?.getMainEntity() === mode_on_graph?.getSelectedEntity()) {
                const nodes_id_set: Set<string> = new Set([e.data.node_id]);
                nodes_id_set.add(e.data.node_id);
                selected_nodes_table_ref._instance.getSelectedRowsData().forEach((data: any) => {
                    const node_entity_two: string = mode_on_graph?.getTableNodesDataById().get(data.node_id).entity;
                    if (mode_on_graph?.getGraphNodesInfoByEntities().get(node_entity_two)?.nodes_info_by_id.has(data.node_id)) {
                        nodes_id_set.add(data.node_id);
                    }
                });
                const nodes_id: string[] = Array.from(nodes_id_set);
                mode_on_graph!.removeGraphNodes(nodes_id, selected_nodes_table_ref, nodes_to_select_table_ref);
                if (selected_nodes_table_ref !== null) {
                    selected_nodes_table_ref._instance.deselectAll();
                }
            }
        } else if (e.columnIndex === 1 && e.rowType === 'header') {
            if (mode_on_graph?.getMainEntity() === mode_on_graph?.getSelectedEntity()) {
                selected_nodes_table_ref._instance.selectAll(); // not important
                const nodes_id_set: Set<string> = new Set();
                selected_nodes_table_ref._instance.getDataSource()._items.forEach((data: any) => {
                    const node_entity_two: string = mode_on_graph?.getTableNodesDataById().get(data.node_id).entity;
                    if (mode_on_graph?.getGraphNodesInfoByEntities().get(node_entity_two)?.nodes_info_by_id.has(data.node_id)) {
                        nodes_id_set.add(data.node_id);
                    }
                });
                const nodes_id: string[] = Array.from(nodes_id_set);
                mode_on_graph!.removeGraphNodes(nodes_id, selected_nodes_table_ref, nodes_to_select_table_ref);
                if (selected_nodes_table_ref !== null) {
                    selected_nodes_table_ref._instance.deselectAll();
                }
            }
        }
    };

    const onNodesToSelectTableCellClick = (e: any) => {
        if (e.columnIndex === 0 && e.rowType === 'data') {
            if (mode_on_graph?.getMainEntity() === mode_on_graph?.getSelectedEntity()) {
                const nodes_id_set: Set<string> = new Set();
                nodes_id_set.add(e.data.node_id);
                console.log(nodes_to_select_table_ref._instance.getSelectedRowsData());
                nodes_to_select_table_ref._instance.getSelectedRowsData().forEach((data: any) => {
                    if (!mode_on_graph?.getNodesSchemesById().has(data.node_id)) {
                        nodes_id_set.add(data.node_id);
                    }
                });
                const nodes_id: string[] = Array.from(nodes_id_set);
                console.log(e)
                mode_on_graph!.createNewGraphNodes(nodes_id, selected_nodes_table_ref, nodes_to_select_table_ref);
                if (nodes_to_select_table_ref !== null) {
                    nodes_to_select_table_ref._instance.deselectAll();
                }
            }
        }
        else if (e.columnIndex === 0 && e.rowType === 'header') {
            if (mode_on_graph?.getMainEntity() === mode_on_graph?.getSelectedEntity()) {
                nodes_to_select_table_ref._instance.selectAll(); // not important
                const nodes_id_set: Set<string> = new Set();
                nodes_to_select_table_ref._instance.getDataSource()._items.forEach((data: any) => {
                    if (!mode_on_graph?.getNodesSchemesById().has(data.node_id)) {
                        nodes_id_set.add(data.node_id);
                    }
                });
                const nodes_id: string[] = Array.from(nodes_id_set);
                mode_on_graph!.createNewGraphNodes(nodes_id, selected_nodes_table_ref, nodes_to_select_table_ref);
                if (nodes_to_select_table_ref !== null) {
                    nodes_to_select_table_ref._instance.deselectAll();
                }
            }
        }
    };

    const cellDeselectHeaderRender = (e: any) => {
        return (
            <div className={styles['deselect-box']}>
                <div className={styles['icon-container']}>
                    <CrossIcon/>
                </div>
            </div>
        );
    };

    const cellDeselectRender = (e: any) => {
        return (
            <div className={styles['deselect-box']}>
                <div className={styles['icon-container']}>
                    <CrossIcon/>
                </div>
            </div>
        );
    };

    const cellSelectHeaderRender = (e: any) => {
        return (
            <div className={styles['select-box']}>
                <div className={styles['icon-container']}>
                    <PlusIcon/>
                </div>
            </div>
        );
    };

    const cellSelectRender = (e: any) => {
        return (
            <div className={styles['select-box']}>
                <div className={styles['icon-container']}>
                    <PlusIcon/>
                </div>
            </div>
        );
    };

    const DetailTemplate = (e: any) => {
        // получаем список nodes
        const relative_main_nodes: any[] = [];
        mode_on_graph?.getNodesSchemesById().get(e.data.data.node_id)?.forEach((node_id_two: string) => {
            if (mode_on_graph.getMainEntity() === mode_on_graph.getTableNodesDataById().get(node_id_two).node_cluster_category) {
                if (e.data.data.node_id !== mode_on_graph.getTableNodesDataById().get(node_id_two).node_id) {
                    relative_main_nodes.push(mode_on_graph.getTableNodesDataById().get(node_id_two));
                }
            }
        });

        if (relative_main_nodes.length > 0) {
            return (
                <div className={styles['master-data']}>
                    <DataGrid
                        // className={styles['selected-nodes-data-grid']}
                        dataSource={relative_main_nodes} // props.is_loading
                        // noDataText={false ? '' : 'No Selected Nodes'} // props.is_loading
                        // keyExpr={'node_id'}
                        height={'auto'}
                        width={'100%'}
                        showColumnHeaders={false}
                        showBorders={false}
                    >
                        {/* <Column
                            caption={'node_label'}
                            dataField={'node_label'}
                            alignment="center"
                            // headerCellRender={cellSelectedHeaderRender}
                            // cellRender={cellSelectedRender}
                        /> */}
                        <Column
                            caption={'node_label'}
                            dataField={'node_label'}
                            alignment="center"
                            // headerCellRender={cellSelectedHeaderRender}
                            // cellRender={cellSelectedRender}
                        />
                    </DataGrid>
                </div>
            );

        }
        else {
            return (
                <div>
                </div>
            );
        }
    };

    React.useEffect(() => {
        const first_column: string | undefined = mode_on_graph!.getGraphNodesInfoByEntities().get(mode_on_graph?.getSelectedEntity()!)!.column_names.find((column_name: string) => column_name.endsWith('_id'));
        if (first_column !== undefined) {
            set_main_table_data_mode_on({main_column_name: first_column, width: 250})
        }
        set_selected_nodes_table(mode_on_graph?.getGraphNodesInfoByEntities().get(mode_on_graph.getSelectedEntity())?.selected_nodes_table!);
        set_nodes_to_select_table(mode_on_graph?.getGraphNodesInfoByEntities().get(mode_on_graph.getSelectedEntity())?.nodes_to_select_table!);
        props.link_on_table.link = selected_nodes_table_ref;
    }, [graph_nodes_info_by_entities]);

    React.useEffect(() => {
        selected_nodes_table_ref._instance.refresh();
    }, [selected_nodes_table]);

    React.useEffect(() => {
        nodes_to_select_table_ref._instance.refresh();
    }, [nodes_to_select_table]);
    
    return (
        <>
            <div className={styles['tables-to-select-nodes']}>
                <div className={styles['table-container']}
                    style={is_selected_nodes_table_main ? {display: 'flex', flexGrow: '1', width: `calc(100% - 260px)`} : {width: `${main_table_data_mode_on.width}px`}}
                >
                    <div className={styles['table-header']}>Selected nodes</div>
                    <div className={styles['selected-nodes-table']}>
                        <DataGrid
                            id={'selected-nodes-table-mode-on'}
                            ref={(ref) => selected_nodes_table_ref = ref}
                            className={styles['selected-nodes-data-grid']}
                            dataSource={selected_nodes_table} // props.is_loading
                            loadPanel={{showIndicator: true, enabled: true, showPane: true}}
                            noDataText={false ? '' : 'No Selected Nodes'} // props.is_loading
                            allowColumnReordering={true}
                            columnAutoWidth={true}
                            keyExpr={'node_id'}
                            width={'100%'}
                            height={'100%'}
                            onCellClick={onSelectedNodesTableCellClick}
                        >
                            <MasterDetail
                                enabled={mode_on_graph?.getMainEntity() === mode_on_graph?.getSelectedEntity() ? true : false}
                                component={DetailTemplate}
                                autoExpandAll={true}
                            />
                            <FilterRow visible={true}/>
                            <Selection mode="multiple" selectAllMode="page" showCheckBoxesMode='none'/>
                            <Paging defaultPageSize={100}/>
                            <Pager visible={true} showPageSizeSelector={true} allowedPageSizes={[100, 1000, 10000]} showInfo={true}></Pager>
                            <Scrolling mode="standard" rowRenderingMode="standard"/>
                            {mode_on_graph !== undefined && mode_on_graph.getSelectedEntity() === mode_on_graph.getMainEntity() ?
                                <Column
                                    width={'34px'}
                                    allowFiltering={false}
                                    allowSearch={false}
                                    caption={'select'}
                                    dataField={'select'}
                                    alignment="left"
                                    allowSorting={false}
                                    headerCellRender={cellDeselectHeaderRender}
                                    cellRender={cellDeselectRender}
                                />
                                :
                                <></>
                            }
                            {
                                is_selected_nodes_table_main ?
                                getTableColumns()
                                :
                                <Column
                                    caption={main_table_data_mode_on.main_column_name}
                                    dataField={main_table_data_mode_on.main_column_name}
                                    alignment="center"
                                    // headerCellRender={cellSelectedHeaderRender}
                                    // cellRender={cellSelectedRender}
                                />
                            }
                            {/* <Export enabled={true}/> */}
                        </DataGrid>
                    </div>
                </div>
                <div className={styles['dividing-line']}
                    id={'mode-on-dividing-line'}
                />
                <div className={styles['table-container']}
                    style={!is_selected_nodes_table_main ? {display: 'flex', flexGrow: '1', width: `calc(100% - 260px)`} : {width: `${main_table_data_mode_on.width}px`}}
                >
                    <div className={styles['table-header']}>Nodes to select</div>
                    <div className={styles['node-to-select-table']} // onClick={(e: any) => {table_ref._instance.getDataSource().store().insert(props.mode_on_graph?.getNodesToSelectTable()[1]).then(() => table_ref._instance.getDataSource().reload()); set_is_test(!is_test)}}
                    >
                        <DataGrid
                            id={'nodes-to-select-table-mode-on'}
                            ref={(ref) => nodes_to_select_table_ref = ref}
                            className={styles['nodes-to-select-data-grid']}
                            dataSource={nodes_to_select_table} // props.is_loading
                            loadPanel={{showIndicator: true, enabled: true, showPane: true}}
                            noDataText={false ? '' : 'No Nodes To Select'} // props.is_loading
                            allowColumnReordering={true}
                            columnAutoWidth={true}
                            keyExpr={'node_id'}
                            width={'100%'}
                            height={'100%'}
                            onCellClick={onNodesToSelectTableCellClick}
                        >
                            <FilterRow visible={true}/>
                            <Selection mode="multiple" selectAllMode="page" showCheckBoxesMode='none'/>
                            <Paging defaultPageSize={100}/>
                            <Pager visible={true} showPageSizeSelector={true} allowedPageSizes={[100, 1000, 10000]} showInfo={true}></Pager>
                            <Scrolling mode="standard" rowRenderingMode="standard"/>
                            {mode_on_graph !== undefined && mode_on_graph.getSelectedEntity() === mode_on_graph.getMainEntity() ?
                                <Column
                                width={'34px'}
                                allowFiltering={false}
                                allowSearch={false}
                                caption={'select'}
                                dataField={'select'}
                                // alignment="left"
                                allowSorting={false}
                                headerCellRender={cellSelectHeaderRender}
                                cellRender={cellSelectRender}
                                />
                                :
                                <></>
                            }
                            {
                                !is_selected_nodes_table_main ?
                                getTableColumns()
                                :
                                <Column
                                    caption={main_table_data_mode_on.main_column_name}
                                    dataField={main_table_data_mode_on.main_column_name}
                                    alignment="center"
                                    // headerCellRender={cellSelectedHeaderRender}
                                    // cellRender={cellSelectedRender}
                                />
                            }
                        </DataGrid>
                    </div>
                </div>
            </div>
        </>
    );
};