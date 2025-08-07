import { discoverGraphsConstants } from './constants.action';
import { EControlType, EMultiLevelFilterMode } from '../reducers/discoverGraphs.reducer';
import { GraphComponent } from 'yfiles';
// import ModeOnGraph from '../../components/pages/discoverPage/graphs/modeOnGraph';
// import ModeOffGraph from '../../components/pages/discoverPage/graphs/modeOffGraph';
// import SchemeGraph from '../../components/pages/discoverPage/graphs/schemesGraph';
// import RenderingTypesManager from '../../components/pages/discoverPage/graphs';
// import { ELayoutTypes, IGraphEntityInfo } from '../../components/discover-page-components/graphs/parentGraph';
export const discoverGraphsActions = {
    // Graph
    updateGraphComponent,
    // updateRenderingTypesManager,
    // updateModeOnGraph,
    // updateModeOffGraph,
    // updateSchemeGraph,
    //
    // updateGraphNodesInfoByEntities,
    //
    // updateLayoutType,
    // Elements visibility
    updateIsControlPanelVisible,
    updateControlType,
    updateMultiLevelFilterMode,
    updateIsGraphSelectionPopupVisible,
    updateIsEditModeActive,
    updateIsCreated,
    //
    updateIsSelectedNodesTableMain,
    updateSelectedCategory,
    updateSelectedEntity,
    updateMainEntity,
    updateCategoryList,
    //
    updateTableNodes,
    updateTableNodesById,
    updateTableNodesByEntitites,
    updateTableNodesByLabel,
    updateTableEdgesById,
    updateTableDiagrams,
    //
    updateGraphDataLoading,
    // CLEAR DATA
    refreshAllData,
    refreshGraphData,
    // AI Assistent
    updateOptimizeSelectionPopupVisible,
};

// Graph

function updateGraphComponent (graphComponent: GraphComponent) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_GRAPH_COMPONENT, graphComponent})
    }
};

// function updateModeOnGraph (mode_on_graph: ModeOnGraph | undefined) {
//     return async(dispatch: Function) => {
//         dispatch({type: discoverGraphsConstants.UPDATE_MODE_ON_GRAPH, mode_on_graph});
//     }
// };

// function updateRenderingTypesManager (rendering_types_manager: RenderingTypesManager | undefined) {
//     return async(dispatch: Function) => {
//         dispatch({type: discoverGraphsConstants.UPDATE_RENDERING_TYPES_MANAGER, rendering_types_manager});
//     }
// }

// function updateModeOffGraph (mode_off_graph: ModeOffGraph | undefined) {
//     return async(dispatch: Function) => {
//         dispatch({type: discoverGraphsConstants.UPDATE_MODE_OFF_GRAPH, mode_off_graph});
//     }
// };

// function updateSchemeGraph (scheme_graph: SchemeGraph | undefined) {
//     return async(dispatch: Function) => {
//         dispatch({type: discoverGraphsConstants.UPDATE_SCHEME_GRAPH, scheme_graph});
//     }
// };

//

// function updateGraphNodesInfoByEntities (graph_nodes_info_by_entities: Map<string, IGraphEntityInfo>) {
//     return async(dispatch: Function) => {
//         dispatch({type: discoverGraphsConstants.UPDATE_GRAPH_NODES_INFO_BY_ENTITIES, graph_nodes_info_by_entities});
//     }
// };

//

// function updateLayoutType (layoutType: ELayoutTypes) {
//     return async(dispatch: Function) => {
//         dispatch({type: discoverGraphsConstants.UPDATE_LAYOUT_TYPE, layoutType});
//     }
// };

// Elements visibility

function updateIsEditModeActive (is_edit_mode_active: boolean) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_IS_EDIT_MODE_ACTIVE, is_edit_mode_active});
    }
};

function updateIsControlPanelVisible (is_control_panel_visible: boolean) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_IS_CONTROL_PANEL_VISIBLE, is_control_panel_visible});
    }
};

function updateControlType (control_type: EControlType) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_CONTROL_TYPE, control_type});
    }
};

export function updateMultiLevelFilterMode (multi_level_filter_mode: EMultiLevelFilterMode) {
    return async (dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_MULTI_LEVEL_FILTER_MODE, multi_level_filter_mode});
    }
};

function updateIsGraphSelectionPopupVisible (is_graph_selection_popup_visible: boolean) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_IS_GRAPH_SELECTION_POPUP_VISIBLE, is_graph_selection_popup_visible});
    }
};

function updateIsCreated (is_created: boolean) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_IS_CREATED, is_created});
    }
};

//

function updateIsSelectedNodesTableMain (is_selected_nodes_table_main: boolean) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_IS_SELECTED_NODES_TABLE_MAIN, is_selected_nodes_table_main});
    }
};

function updateSelectedCategory (selected_category: string) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_SELECTED_CATEGORY, selected_category});
    }
};

function updateSelectedEntity (selected_entity: string) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_SELECTED_ENTITY, selected_entity});
    }
};

function updateMainEntity (main_entity: string) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_MAIN_ENTITY, main_entity});
    }
};

function updateCategoryList (category_list: Set<string>) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_CATEGORY_LIST, category_list});
    }
};

//

function updateTableNodes (table_nodes: any[]) {
    return async (dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_TABLE_NODES, table_nodes});
    }
};

function updateTableNodesById (table_nodes_by_id: Map<string, any>) {
    return async (dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_TABLE_NODES_BY_ID, table_nodes_by_id});
    }
};

function updateTableNodesByEntitites (table_nodes_by_entities: Map<string, any[]>) {
    return async (dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_TABLE_NODES_BY_ENTITIES, table_nodes_by_entities});
    }
};

function updateTableNodesByLabel (table_nodes_by_label: Map<string, any>) {
    return async (dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_TABLE_NODES_BY_LABEL, table_nodes_by_label});
    }
};

function updateTableEdgesById (table_edges_by_id: Map<string, any>) {
    return async (dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_TABLE_EDGES_BY_ID, table_edges_by_id});
    }
};

function updateTableDiagrams (table_diagrams: any[]) {
    return async (dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_TABLE_DIAGRAMS, table_diagrams});
    }
};

//

function updateGraphDataLoading (graph_data_loading: {loading: boolean; graph_function_id: string}) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_GRAPH_DATA_LOADING, graph_data_loading});
    }
};

// CLEAR DATA

function refreshAllData () {
    const is_need_refresh: boolean = true;
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.REFRESH_ALL_DATA, is_need_refresh});
    }
};

function refreshGraphData () {
    const is_need_refresh: boolean = true;
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.REFRESH_GRAPH_DATA, is_need_refresh});
    }
};

// AI Assistent

function updateOptimizeSelectionPopupVisible (optimize_selection_popup_visible: boolean) {
    return async(dispatch: Function) => {
        dispatch({type: discoverGraphsConstants.UPDATE_OPTIMIZE_SELECTION_POPUP_VISIBLE, optimize_selection_popup_visible});
    }
};