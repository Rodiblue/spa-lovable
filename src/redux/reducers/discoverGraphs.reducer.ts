import { GraphComponent, IEdge, INode } from "yfiles";
import { discoverGraphsConstants } from './../actions/constants.action';
import { IEntity, IRelation } from "../../models/modeller";
// import ModeOnGraph from '../../components/pages/discoverPage/graphs/modeOnGraph';
// import ModeOffGraph from '../../components/pages/discoverPage/graphs/modeOffGraph';
// import SchemeGraph from '../../components/pages/discoverPage/graphs/schemesGraph';
// import ParentGraph, { ELayoutTypes, IGraphEntityInfo } from "../../components/pages/discoverPage/graphs/parentGraph";
// import RenderingTypesManager from "../../components/pages/discoverPageNew/graphs/rendering-types-manager/rendering-types-manager";

export enum EFilterTabType {
    SCHEME = 'scheme',
    CONTENT = 'content'
}

export enum EMultiLevelFilterMode {
    ON = 'ON',
    OFF = 'OFF'
}

export enum EControlType {
    SCHEME = 'scheme',
    CONTENT = 'content'
};

interface IDiscoverGraphsState {
    // Graph
    graphComponent: GraphComponent | undefined; 
    // rendering_types_manager: RenderingTypesManager | undefined;
    // selected_graph: {data: ParentGraph | undefined};
    // mode_on_graph: ModeOnGraph | undefined;
    // mode_off_graph: ModeOffGraph | undefined;
    // scheme_graph: SchemeGraph | undefined;
    //
    // graph_nodes_info_by_entities: Map<string, IGraphEntityInfo>;
    //
    selectedGraphItem: INode | IEdge | undefined;
    selectedModelItem: IEntity | IRelation | undefined;
    //
    // layoutType: ELayoutTypes;
    // Elements visibility
    is_control_panel_visible: boolean;
    control_type: EControlType;
    multi_level_filter_mode: EMultiLevelFilterMode;
    is_graph_selection_popup_visible: boolean;
    is_edit_mode_active: boolean;
    is_created: boolean;
    //
    is_selected_nodes_table_main: boolean;
    selected_category: string;
    selected_entity: string;
    main_entity: string;
    category_list: Set<string>;
    //
    table_nodes: any[];
    table_nodes_by_id: Map<string, any>;
    table_nodes_by_entities: Map<string, any[]>;
    table_nodes_by_label: Map<string, any>;
    table_edges_by_id: Map<string, any>;
    table_diagrams: any[];
    //
    colors_for_nodes: string[];
    // create data graph instance
    graph_data_loading: {loading: boolean; graph_function_id: string};
    // AI Assistent
    optimize_selection_popup_visible: boolean;
};

const initialState: IDiscoverGraphsState = {
    // Graph
    graphComponent: undefined,
    // rendering_types_manager: undefined,
    // selected_graph: {data: undefined},
    // mode_on_graph: undefined,
    // mode_off_graph: undefined,
    // scheme_graph: undefined,
    // 
    // graph_nodes_info_by_entities: new Map(),
    //
    selectedGraphItem: undefined,
    selectedModelItem: undefined,
    //
    // layoutType: ELayoutTypes.HIERARCHICAL,
    // Elements visibility
    is_control_panel_visible: true,
    control_type: EControlType.SCHEME,
    multi_level_filter_mode: EMultiLevelFilterMode.ON,
    is_graph_selection_popup_visible: true,
    is_edit_mode_active: false,
    is_created: false,
    //
    is_selected_nodes_table_main: false,
    selected_category: '',
    selected_entity: '',
    main_entity: '',
    category_list: new Set(),
    //
    // scheme_charts_data: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}[];
    table_nodes: [],
    table_nodes_by_id: new Map(),
    table_nodes_by_entities: new Map(),
    table_nodes_by_label: new Map(),
    table_edges_by_id: new Map(),
    table_diagrams: [],
    colors_for_nodes: ['#00FFC9', '#D8F4FF', '#59c2ff', '#F7F5C2', '#fff100', '#66FCF1', '#DAAD86', '#379683', '#AFD275', '#bb93ed', '#40FF00', '#FF00FF', '#9747FF', '#F1E84D', '#51BCFE', '#00FFE1', '#0ED9A9', '#4233EA', ],
    // create data graph instance
    graph_data_loading: {loading: false, graph_function_id: ''},
    // AI Assistent
    optimize_selection_popup_visible: true,
};

// Werte im State öndern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function discoverGraphs(state = initialState, action: any) {
    switch (action.type) {
        case discoverGraphsConstants.REFRESH_ALL_DATA:
            return {...state,

                // Graph
                rendering_types_manager: undefined,
                selected_graph: {data: undefined},
                mode_on_graph: undefined,
                mode_off_graph: undefined,
                scheme_graph: undefined,
                //
                graph_nodes_info_by_entities: new Map(),
                //
                selectedGraphItem: undefined,
                selectedModelItem: undefined,
                //
                // layoutType: ELayoutTypes.HIERARCHICAL,
                // Elements visibility
                is_control_panel_visible: true,
                control_type: EControlType.SCHEME,
                multi_level_filter_mode: EMultiLevelFilterMode.ON,
                is_graph_selection_popup_visible: true,
                is_created: false,
                //
                is_selected_nodes_table_main: false,
                selected_category: '',
                selected_entity: '',
                main_entity: '',
                category_list: new Set<string>(),
                //
                table_nodes: [],
                table_nodes_by_id: new Map(),
                table_nodes_by_entities: new Map(),
                table_nodes_by_label: new Map(),
                table_edges_by_id: new Map(),
                table_diagrams: [],
                // create data graph instance
                graph_data_loading: {loading: false, graph_function_id: ''},
            };
        case discoverGraphsConstants.REFRESH_GRAPH_DATA:
            return {...state,
                // Graph
                selected_graph: {data: undefined},
                mode_on_graph: undefined,
                mode_off_graph: undefined,
                scheme_graph: undefined,
                //
                graph_nodes_info_by_entities: new Map(),
                //
                selectedGraphItem: undefined,
                selectedModelItem: undefined,
                //
                // layoutType: ELayoutTypes.HIERARCHICAL,
                // Elements visibility
                is_control_panel_visible: true,
                control_type: EControlType.SCHEME,
                multi_level_filter_mode: EMultiLevelFilterMode.ON,
                is_graph_selection_popup_visible: true,
                is_created: false,
                //
                is_selected_nodes_table_main: false,
                selected_category: '',
                selected_entity: '',
                main_entity: '',
                category_list: new Set<string>(),
                //
                table_nodes: [],
                table_nodes_by_id: new Map(),
                table_nodes_by_entities: new Map(),
                table_nodes_by_label: new Map(),
                table_edges_by_id: new Map(),
                table_diagrams: [],
                // create data graph instance
                graph_data_loading: {loading: false, graph_function_id: ''},
            };
        case discoverGraphsConstants.UPDATE_MODE_ON_GRAPH:
            return {...state, mode_on_graph: action.mode_on_graph};
        case discoverGraphsConstants.UPDATE_MODE_OFF_GRAPH:
            return {...state, mode_off_graph: action.mode_off_graph};
        case discoverGraphsConstants.UPDATE_SCHEME_GRAPH:
            return {...state, scheme_graph: action.scheme_graph};
        case discoverGraphsConstants.UPDATE_GRAPH_DATA_LOADING:
            return {...state, graph_data_loading: action.graph_data_loading};
        case discoverGraphsConstants.UPDATE_IS_GRAPH_SELECTION_POPUP_VISIBLE:
            return {...state, is_graph_selection_popup_visible: action.is_graph_selection_popup_visible};
        case discoverGraphsConstants.UPDATE_CONTROL_TYPE:
            return {...state, control_type: action.control_type};
        case discoverGraphsConstants.UPDATE_MULTI_LEVEL_FILTER_MODE:
            return {...state, multi_level_filter_mode: action.multi_level_filter_mode};
        case discoverGraphsConstants.UPDATE_GRAPH_COMPONENT:
            return {...state, graphComponent: action.graphComponent};
        case discoverGraphsConstants.UPDATE_IS_EDIT_MODE_ACTIVE:
            return {...state, is_edit_mode_active: action.is_edit_mode_active};
        case discoverGraphsConstants.UPDATE_RENDERING_TYPES_MANAGER:
            return {...state, rendering_types_manager: action.rendering_types_manager};
        case discoverGraphsConstants.UPDATE_GRAPH_NODES_INFO_BY_ENTITIES:
            return {...state, graph_nodes_info_by_entities: action.graph_nodes_info_by_entities};
        case discoverGraphsConstants.UPDATE_IS_SELECTED_NODES_TABLE_MAIN:
            return {...state, is_selected_nodes_table_main: action.is_selected_nodes_table_main};
        case discoverGraphsConstants.UPDATE_SELECTED_CATEGORY:
            return {...state, selected_category: action.selected_category};
        case discoverGraphsConstants.UPDATE_SELECTED_ENTITY:
            return {...state, selected_entity: action.selected_entity};
        case discoverGraphsConstants.UPDATE_MAIN_ENTITY:
            return {...state, main_entity: action.main_entity};
        case discoverGraphsConstants.UPDATE_LAYOUT_TYPE:
            return {...state, layoutType: action.layoutType};
        case discoverGraphsConstants.UPDATE_CATEGORY_LIST:
            return {...state, category_list: action.category_list};
        case discoverGraphsConstants.UPDATE_OPTIMIZE_SELECTION_POPUP_VISIBLE:
            return {...state, optimize_selection_popup_visible: action.optimize_selection_popup_visible};
        default:
            return state;
    }
};