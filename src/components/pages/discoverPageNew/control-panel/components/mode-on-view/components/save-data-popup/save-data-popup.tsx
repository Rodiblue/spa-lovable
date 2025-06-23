import React from 'react';
import Popup, {
    ToolbarItem
} from 'devextreme-react/popup';
import './save-data-popup.scss';
import styles from './save-data-popup.module.scss'; 
import DataGrid, {
    Column,
    FilterRow,
    Pager,
    Paging,
    Selection
} from 'devextreme-react/data-grid';
import { ReactComponent as FullScreenIcon } from './full-screen-icon.svg';
import { ReactComponent as RemoveIcon } from './remove-icon.svg';
import { GraphLoader } from '../../../../../../discover-page-components/graph-loader/graph-loader';
// import { IDecisionPoolObject } from '../../../../../../../redux/reducers/decisionPool.reducer';
import { RootState } from '../../../../../../../redux/reducers';
import { useDispatch, useSelector } from 'react-redux';
// import { decisionPoolConstants } from '../../../../../../../redux/actions';
import { IGraphEntityInfo } from '../../../../../../discover-page-components/graphs/parentGraph';
import { IDecisionPoolObject } from '../../../../../../../redux/reducers/decisionPool.reducer';
import ModeOnGraph from '../../../../../../discover-page-components/graphs/modeOnGraph';
import { dataService } from '../../../../../../../services';
import { IWorkspace } from '../../../../../../../models';
import { decisionPoolConstants } from '../../../../../../../redux/actions';

interface ISaveDataPopupPopupProps {
    popupVisible: boolean;
    closePopup: Function;
}

export const SaveDataPopup: React.FC<ISaveDataPopupPopupProps> = (props) => {
    // REDUX
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    const mode_on_graph: ModeOnGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_on_graph);
    const graph_nodes_info_by_entities: Map<string, IGraphEntityInfo> = useSelector((state: RootState) => state.discoverGraphs.graph_nodes_info_by_entities);
    // ACTIONS
    const dispatch = useDispatch();
    const setDecisionPoolData = (decisionPoolData: IDecisionPoolObject[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA, decisionPoolData});
    };
    // STATE
    const [loading, set_loading] = React.useState<boolean>(false);
    const [fullscreen_popup, set_fullscreen_popup] = React.useState<boolean>(false);
    const [data, set_data] = React.useState<any[]>([]);
    // const [selected_nodes, set_selected_nodes] = React.useState<string[]>();
    const [select_all_mode, set_select_all_mode] = React.useState<boolean>(false);
    const [data_grid_ref] = React.useState<{ref: any}>({ref: null});

    const selectAllElements = (e: any) => {
        console.log(data_grid_ref.ref._instance);
        if (select_all_mode) {
            // set_selected_nodes([]);
            set_select_all_mode(false);
            data_grid_ref.ref._instance.deselectAll();
        }
        else {
            // const new_selected_nodes: string[] = data.map((elem: any) => {
            //     return elem.node_label;
            // });
            // set_selected_nodes(new_selected_nodes);
            data_grid_ref.ref._instance.selectAll();
            set_select_all_mode(true);
        }
    };

    const onCellClick = (e: any) => {
        if (e.rowType === 'data') {
            set_select_all_mode(false);
        }
    };

    const addElementsToDecisionPool = async (e: any) => {
        set_loading(true);
        const selectedElementsData: any[] = data_grid_ref.ref._instance.getSelectedRowsData();
        let elementsToAdd: any[] = [];
        for (const selectedElementData of selectedElementsData) {
            const answer: IDecisionPoolObject | undefined = decisionPoolData.find((decisionPoolObject: IDecisionPoolObject) => 
                decisionPoolObject.entity === selectedElementData.entity
                && decisionPoolObject.category === mode_on_graph?.getSelectedCategory()
                && decisionPoolObject.object_id === selectedElementData.node_label 
                && decisionPoolObject.source === 'discover'
                && decisionPoolObject.basket_id.split('   ')[0] === mode_on_graph?.getGraphFunction().id
            );
            if (answer === undefined) {
                elementsToAdd.push(selectedElementData);
            }
        };
        const transformElementsToAdd: any[] = [];
        for (const elementToAdd of elementsToAdd) {
            transformElementsToAdd.push({
                basket_id: `${mode_on_graph?.getGraphFunction().id}   ${mode_on_graph?.getGraphFunction().function_label}`,
                object_id: elementToAdd.node_label,
                entity: elementToAdd.entity,
                source: 'discover',
                category: mode_on_graph?.getSelectedCategory(),
                main_entity: '',
                impact: 'true',
            });
        };
        const i: any = await dataService.insertUserdatabaseDataRows(selectedWorkspace!.id, 'decision_pool',transformElementsToAdd);
        console.debug(i);
        // const i: any = await dataService.insertUserdatabaseDataRows(selectedWorkspace!.id, 'decision_pool',elementsToAdd);
        const newSource: IDecisionPoolObject[] = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'decision_pool');
        setDecisionPoolData(newSource);
        set_loading(false);
        props.closePopup();
    };

    React.useEffect(() => {
        if (props.popupVisible) {
            let new_data: any[] = [];
            graph_nodes_info_by_entities.forEach((data: IGraphEntityInfo) => {
                new_data = [...new_data, ...data.selected_nodes_table];
            });
            set_data(new_data);
        }
    }, [props.popupVisible]);

    return (
        <>
            <Popup visible={props.popupVisible}
                onHiding={() => props.closePopup()}
                dragEnabled={true}
                closeOnOutsideClick={true}
                showCloseButton={false}
                className='respnse-popup-234'
                fullScreen={fullscreen_popup}
            >
                <ToolbarItem location={'before'}>
                    <div className='before-content-32834'>
                        <span className='header-title'>Products</span>
                    </div>
                </ToolbarItem>
                <ToolbarItem location={'after'}>
                    <div className={styles['after-content']}>
                        <button className={`${styles['button']}`}
                            onClick={(e: any) => {set_fullscreen_popup(!fullscreen_popup)}}
                        >
                            <div className={styles['button-icon-container']}>
                                <FullScreenIcon/>
                            </div>
                        </button>
                        <button className={`${styles['button']}`}
                            onClick={(e: any) => {props.closePopup()}}
                        >
                            <div className={styles['button-icon-container']}>
                                <RemoveIcon/>
                            </div>
                        </button>
                    </div>
                </ToolbarItem>
                <div className={styles['wrap-edit-container']}>
                    <div className={styles['row-one']}>
                        <button className={`${styles['button']}`}
                            onClick={selectAllElements}
                            disabled={loading}
                        >
                            <div className={styles['button-text']}>{select_all_mode ? 'Deselect All' : 'Select All'}</div>
                        </button>
                    </div>
                    <div className={styles['row-two']}>
                        <DataGrid height={'100%'} width={'100%'}
                            ref={(ref: any) => data_grid_ref.ref = ref}
                            id='ai-assistent-response-dataGrid'
                            className={'ai-assistent-response-dataGrid-1249859'}
                            // onSelectionChanged={(e) => this.selectionChanged(e)}
                            dataSource={data}
                            keyExpr="node_id"
                            // onRowClick={onRowClick}
                            showBorders={true}
                            columnAutoWidth={true}
                            // allowColumnResizing={true}
                            showColumnLines={true}
                            // onCellHoverChanged={(e) => this.selectedChangedOnHover(e)}
                            focusedRowEnabled={true}
                            // selectedRowKeys={select_all_mode ? selected_nodes : undefined}
                            // focusedRowKey={selected_workspace_id}
                            // rowRender={rowRender}
                            onCellClick={onCellClick}
                        >
                            <FilterRow visible={true} />

                            <Selection mode="multiple" selectAllMode="page" showCheckBoxesMode='none'/>
                            <Paging defaultPageSize={50}/>
                            <Pager showPageSizeSelector={true} visible={true} allowedPageSizes={[50, 100, 200, 500]} showInfo={true}></Pager>
                            {/* <Column
                                // key={index}
                                allowFiltering={true}
                                allowSearch={true}
                                caption={'node_cluster_category'}
                                dataField={'node_cluster_category'}
                                alignment="left"
                                // headerCellRender={cellHeaderIdRender}
                            /> */}
                            <Column
                                // key={index}
                                allowFiltering={true}
                                allowSearch={true}
                                caption={'entity'}
                                dataField={'entity'}
                                alignment="left"
                                // headerCellRender={cellHeaderIdRender}
                            />
                            {mode_on_graph!.getGraphNodesInfoByEntities().get(mode_on_graph?.getSelectedEntity()!)!.column_names.map((column_name: string, index: number) => {
                            if (column_name !== 'selected' && column_name !== 'node_id' && !column_name.endsWith('_id')) {
                                return (
                                    <Column
                                        key={index}
                                        allowFiltering={true}
                                        allowSearch={true}
                                        caption={column_name}
                                        dataField={column_name}
                                        alignment="left"
                                        // headerCellRender={cellHeaderIdRender}
                                    />
                                );
                            }
                            })}
                        </DataGrid>
                    </div>
                    <div className={styles['row-three']}>
                        <div className={styles['paging-row']}></div>
                        <div className={styles['button-row']}>
                            <button className={`${styles['button']}`}
                                onClick={addElementsToDecisionPool}
                                disabled={loading}
                            >
                                <div className={styles['button-text']}>Add</div>
                            </button>
                        </div>
                        <div className={styles['footer-line']}></div>
                    </div>
                </div>
                {!loading ? null :
                    <GraphLoader isLoading={true}
                        nodeEntriesLoadingDetails={{visibility: true, loading: true, result: true}}
                        edgeEntriesLoadingDetails={{visibility: true, loading: true, result: true}}
                        diagramsLoadingDetails={{visibility: true, loading: true, result: true}}
                    />
                }
            </Popup>
        </>
    );
}