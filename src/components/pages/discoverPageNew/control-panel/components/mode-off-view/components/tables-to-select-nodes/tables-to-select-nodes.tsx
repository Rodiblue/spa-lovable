import React from 'react';
import styles from './tables-to-select-nodes.module.scss';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../../redux/reducers';
import { DataGrid } from 'devextreme-react';
import { Column, FilterRow, Pager, Paging, Scrolling, Selection } from 'devextreme-react/data-grid';
import { IGraphEntityInfo } from '../../../../../../discover-page-components/graphs/parentGraph';
import ModeOffGraph from '../../../../../../discover-page-components/graphs/modeOffGraph';

interface ITablesToSelectNodes {

}

export const TablesToSelectNodes: React.FC<ITablesToSelectNodes> = (props) => {
    let selected_nodes_table_ref: any = React.useRef(null);
    let nodes_to_select_table_ref: any = React.useRef(null);
    // REDUX
    const mode_off_graph: ModeOffGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_off_graph);
    const is_selected_nodes_table_main: boolean = useSelector((state: RootState) => state.discoverGraphs.is_selected_nodes_table_main);
    const selected_entity: string = useSelector((state: RootState) => state.discoverGraphs.selected_entity);
    // const main_entity: string = useSelector((state: RootState) => state.discoverGraphs.main_entity);
    // const selected_category: string = useSelector((state: RootState) => state.discoverGraphs.selected_category);
    const graph_nodes_info_by_entities: Map<string, IGraphEntityInfo> = useSelector((state: RootState) => state.discoverGraphs.graph_nodes_info_by_entities);
    // ACTIONS
    // STATE
    const [main_table_data_mode_off] = React.useState<{main_column_name: string, width: number}>({main_column_name: 'node_label', width: 250}); // Make global

    const getTableColumns = () => {
        let table_columns = [];
        table_columns.push(
            <Column
                key={1}
                caption={'node_label'}
                dataField={'node_label'}
                alignment="left"
            />
        );
        mode_off_graph!.getGraphNodesInfoByEntities().get(mode_off_graph?.getSelectedEntity()!)!.column_names.forEach((value: string, index: number) => {
            if (value !== 'node_id' && value !== 'node_label') {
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
        if (e.columnIndex === 0) {
            console.log(e);
            console.log(selected_nodes_table_ref._instance);
            const nodes_id_set: Set<string> = new Set([e.data.node_id]);
            const node_entity: string = mode_off_graph?.getTableNodesDataById().get(e.data.node_id).entity;
            if (mode_off_graph?.getGraphNodesInfoByEntities().get(node_entity)?.nodes_info_by_id.has(e.data.node_id)) {
                nodes_id_set.add(e.data.node_id);
            }
            selected_nodes_table_ref._instance.getSelectedRowsData().forEach((data: any) => {
                const node_entity_two: string = mode_off_graph?.getTableNodesDataById().get(data.node_id).entity;
                if (mode_off_graph?.getGraphNodesInfoByEntities().get(node_entity_two)?.nodes_info_by_id.has(data.node_id)) {
                    nodes_id_set.add(data.node_id);
                }
            });
            const nodes_id: string[] = Array.from(nodes_id_set);
            mode_off_graph!.removeGraphNodes(nodes_id, selected_nodes_table_ref, nodes_to_select_table_ref);
        }
    };

    const onNodesToSelectTableCellClick = (e: any) => {
        if (e.columnIndex === 0) {
            const nodes_id_set: Set<string> = new Set();
            const node_entity: string = mode_off_graph?.getTableNodesDataById().get(e.data.node_id).entity;
            if (!mode_off_graph?.getGraphNodesInfoByEntities().get(node_entity)?.nodes_info_by_id.has(e.data.node_id)) {
                nodes_id_set.add(e.data.node_id);
            }
            nodes_to_select_table_ref._instance.getSelectedRowsData().forEach((data: any) => {
                const node_entity_two: string = mode_off_graph?.getTableNodesDataById().get(data.node_id).entity;
                if (!mode_off_graph?.getGraphNodesInfoByEntities().get(node_entity_two)?.nodes_info_by_id.has(data.node_id)) {
                    nodes_id_set.add(data.node_id);
                }
            });
            const nodes_id: string[] = Array.from(nodes_id_set);
            mode_off_graph!.createNewGraphNodes(nodes_id, selected_nodes_table_ref, nodes_to_select_table_ref);
        }
    };

    React.useEffect(() => {
        // console.log(selected_nodes_table_ref);
        // console.log(nodes_to_select_table_ref._instance);
        selected_nodes_table_ref._instance.refresh();
        nodes_to_select_table_ref._instance.refresh();
    }, [selected_entity, graph_nodes_info_by_entities]);
    
    return (
        <>
            <div className={styles['tables-to-select-nodes']}>
                <div className={styles['table-container']}
                    style={is_selected_nodes_table_main ? {display: 'flex', flexGrow: '1', width: `calc(100% - 260px)`} : {width: `${main_table_data_mode_off.width}px`}}
                >
                    <div className={styles['table-header']}>Selected nodes</div>
                    <div className={styles['selected-nodes-table']}>
                        <DataGrid
                            ref={(ref) => selected_nodes_table_ref = ref}
                            className={styles['selected-nodes-data-grid']}
                            dataSource={mode_off_graph?.getGraphNodesInfoByEntities().get(mode_off_graph.getSelectedEntity())?.selected_nodes_table} // props.is_loading
                            loadPanel={{showIndicator: true, enabled: true, showPane: true}}
                            noDataText={false ? '' : 'No Selected Nodes'} // props.is_loading
                            allowColumnReordering={true}
                            columnAutoWidth={true}
                            keyExpr={'node_id'}
                            width={'100%'}
                            height={'100%'}
                            onCellClick={onSelectedNodesTableCellClick}
                        >
                            <FilterRow visible={true}/>
                            <Selection mode="multiple" selectAllMode="allPages" showCheckBoxesMode='none'/>
                            <Paging defaultPageSize={50}/>
                            <Pager visible={true} showPageSizeSelector={true} allowedPageSizes={[100, 1000, 10000]} showInfo={true}></Pager>
                            <Scrolling mode="standard" rowRenderingMode="standard"/>
                            <Column
                                allowFiltering={false}
                                allowSearch={false}
                                caption={'select'}
                                dataField={'select'}
                                alignment="left"
                                allowSorting={false}
                                // headerCellRender={cellSelectedHeaderRender}
                                // cellRender={cellSelectedRender}
                            />
                            {
                                is_selected_nodes_table_main ?
                                getTableColumns()
                                :
                                <Column
                                    caption={main_table_data_mode_off.main_column_name}
                                    dataField={main_table_data_mode_off.main_column_name}
                                    alignment="left"
                                    // headerCellRender={cellSelectedHeaderRender}
                                    // cellRender={cellSelectedRender}
                                />
                            }
                        </DataGrid>
                    </div>
                </div>
                <div className={styles['dividing-line']}
                    id={'mode-on-dividing-line'}
                />
                <div className={styles['table-container']}
                    style={!is_selected_nodes_table_main ? {display: 'flex', flexGrow: '1', width: `calc(100% - 260px)`} : {width: `${main_table_data_mode_off.width}px`}}
                >
                    <div className={styles['table-header']}>Nodes to select</div>
                    <div className={styles['node-to-select-table']} // onClick={(e: any) => {table_ref._instance.getDataSource().store().insert(props.mode_on_graph?.getNodesToSelectTable()[1]).then(() => table_ref._instance.getDataSource().reload()); set_is_test(!is_test)}}
                    >
                        <DataGrid
                            ref={(ref) => nodes_to_select_table_ref = ref}
                            className={styles['nodes-to-select-data-grid']}
                            dataSource={mode_off_graph?.getGraphNodesInfoByEntities().get(mode_off_graph.getSelectedEntity())?.nodes_to_select_table} // props.is_loading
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
                            <Selection mode="multiple" selectAllMode="allPages" showCheckBoxesMode='none'/>
                            <Paging defaultPageSize={100}/>
                            <Pager visible={true} showPageSizeSelector={true} allowedPageSizes={[100, 1000, 10000]} showInfo={true}></Pager>
                            <Scrolling mode="standard" rowRenderingMode="standard"/>
                            <Column
                                allowFiltering={false}
                                allowSearch={false}
                                caption={'select'}
                                dataField={'select'}
                                alignment="left"
                                allowSorting={false}
                                // headerCellRender={cellSelectedHeaderRender}
                                // cellRender={cellSelectedRender}
                            />
                            {
                                !is_selected_nodes_table_main ?
                                getTableColumns()
                                :
                                <Column
                                    caption={main_table_data_mode_off.main_column_name}
                                    dataField={main_table_data_mode_off.main_column_name}
                                    alignment="left"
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