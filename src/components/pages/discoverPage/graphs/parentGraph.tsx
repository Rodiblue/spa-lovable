import { DefaultGraph, GraphComponent, HierarchicLayout, IEdge, IGraph, INode, OrganicLayout, WebGL2ArrowType, WebGL2Effect, WebGL2PolylineEdgeStyle, WebGL2ShapeNodeShape, WebGL2ShapeNodeStyle, WebGL2Stroke } from "yfiles";
import { ICsFunction, INodeObject } from "../../../models";

export type RenderingType = 'WebGL2' | 'SVG'

export type RenderingTypeChangedListener = (newValue: RenderingType) => void

export interface IGraphEntityInfo {
    selected_nodes_table: any[];
    nodes_to_select_table: any[];
    is_visible: boolean;
    is_selected_nodes_table_main: boolean;
    entity_icon_id: string;
    entity_color: string;
    column_names: string[];
    selected_column_name: string;
    nodes_info_by_id: Map<string, {
        node_id: string;
        node_label: string;
        node_entity: string;
        node_obj: INode | undefined;
        is_node_visible: boolean;
    }>;
};

export interface IEntityData {
    entity_name: string;
    entity_color: string;
    entity_icon_id: string;
    relations:  Map<string, number>;
    nodes_index_in_table_by_id: Map<string, number>;
    nodes_data: any[];
    column_names: string[];
};

export interface ICategoryElementInfo {
    node_label: string;
    amount_of_repeats: number;
    is_saved_in_categoty: boolean;
};

export interface IOverviewChartsData {
    chartName: string;
    dataForChart: {axisX: string; axisY: number;}[];
    totalCount: number;
};

export enum EEntityLevelType {
    ONE,
    TWO
};

export enum EGraphType {
    DEFAULT,
    SCHEME,
    MODE_ON,
    MODE_OFF,
};

export enum ELayoutTypes {
    ORGANIC,
    HIERARCHICAL
};

export default abstract class ParentGraph {
    protected graph: IGraph;
    protected graphType: EGraphType;

    protected table_diagrams: IOverviewChartsData[];
    protected table_nodes: any[];
    protected tableNodesDataById: Map<string, any>;
    protected table_edges: any[];
    protected tableEdgesDataById: Map<string, Map<string, any>>;
    /**
     * @param key = node_id
     * @param value = Map<key = related_node_id, value = any>
     */
    protected targetNodesId: Map<string, Map<string, any>>;
    /**
     * @param key = related_node_id
     * @param value = Map<key = node_id, value = any>
     */
    protected sourceNodesId: Map<string, Map<string, any>>;
    protected tableNodesDataByLabel: Map<string, any>;
    protected entities_data: {entitie_names: string[], every_entity_data: Map<string, IEntityData>};

    protected graphComponent: GraphComponent;
    protected graph_function: ICsFunction;

    protected svgThreshold: number = 0.3;
    protected webGL2NodeStyles: Map<string, WebGL2ShapeNodeStyle> = new Map();
    protected webGL2EdgeStyle = new WebGL2PolylineEdgeStyle({ targetArrow: WebGL2ArrowType.DEFAULT_SMALL });

    /**
     * @param key entity name
     * @param value = {selected_nodes_table: {@link any[]}, nodes_to_select_table: {@link any[]}, nodes_info_by_id: Map<key = node_id, value = {@link INodeInfo}>}
     */
    protected graph_nodes_info_by_entities: Map<string, IGraphEntityInfo>;

    protected layoutType: ELayoutTypes;

    protected overview_charts_data: IOverviewChartsData[];

    // COMMON METHODS
    public abstract updateGraphNodesInfoByEntitiesMethod(): void;
    // REDUX METHODS
    public abstract updateEntityVisibility(entity_name: string): void;
    public updateLayoutType: (layoutType: ELayoutTypes) => void;

    constructor (
        graphType: EGraphType,
        layoutType: ELayoutTypes,

        table_diagrams: IOverviewChartsData[],
        table_nodes: any[],
        tableNodesDataById: Map<string, any>,
        table_edges: any[],
        tableEdgesDataById: Map<string, Map<string, any>>,
        targetNodesId: Map<string, Map<string, any>>,
        sourceNodesId: Map<string, Map<string, any>>,
        tableNodesDataByLabel: Map<string, any>,
        entities_data: {entitie_names: string[], every_entity_data: Map<string, IEntityData>},

        graphComponent: GraphComponent,
        graph_function: ICsFunction,

        updateLayoutType: (layoutType: ELayoutTypes) => void,
    ) {
        this.graph = new DefaultGraph({tag: {name: 'test_2'}});
        this.graphType = graphType;
        this.layoutType = layoutType;

        this.table_diagrams = table_diagrams;
        this.table_nodes = table_nodes;
        this.tableNodesDataById = tableNodesDataById;
        this.table_edges = table_edges;
        this.tableEdgesDataById = tableEdgesDataById;
        this.targetNodesId = targetNodesId;
        this.sourceNodesId = sourceNodesId;
        this.tableNodesDataByLabel = tableNodesDataByLabel;
        this.entities_data = entities_data;

        this.graphComponent = graphComponent;
        this.graph_function = graph_function;

        this.updateLayoutType = updateLayoutType;

        
        this.graph_nodes_info_by_entities = new Map();
        this.entities_data.every_entity_data.forEach((data: IEntityData, key: string) => {
            const column_name: string | undefined = data.column_names.find((column_name: string) => column_name.endsWith('_id'));
            let selected_column_name: string = 'node_label';
            if (column_name !== undefined) {
                selected_column_name = column_name;
            }
            this.graph_nodes_info_by_entities.set(key, {
                selected_nodes_table: [],
                nodes_to_select_table: data.nodes_data,
                entity_color: data.entity_color,
                entity_icon_id: data.entity_icon_id,
                is_visible: true,
                is_selected_nodes_table_main: false,
                nodes_info_by_id: new Map(),
                column_names: data.column_names,
                selected_column_name: selected_column_name
            }
        );
        });

        this.overview_charts_data = [];
        this.table_diagrams.forEach((diagram_data: IOverviewChartsData) => {
            const dataForChart: {axisX: string; axisY: number;}[] = [];
            diagram_data.dataForChart.forEach((chart_data: {axisX: string; axisY: number;}) => {
                // dataForChart.push({axisX: chart_data.axisX, axisY: chart_data.axisY});
                dataForChart.push({axisX: chart_data.axisX, axisY: 0});
            });
            this.overview_charts_data.push({chartName: diagram_data.chartName, dataForChart: dataForChart, totalCount: 0});
        });
        this.webGL2NodeStyles = new Map();
        this.entities_data.every_entity_data.forEach((entity_data: IEntityData, entity_name: string) => {
            this.webGL2NodeStyles.set(entity_name, new WebGL2ShapeNodeStyle(
                WebGL2ShapeNodeShape.ELLIPSE, 
                entity_data.entity_color,
                WebGL2Stroke.BLACK,
                WebGL2Effect.SHADOW
            ))
        });
    }

    public webGL2NodeStyleProvider = (node: INode, graph: IGraph) => {
        const node_obj: INodeObject = node.tag as INodeObject;
        return this.webGL2NodeStyles.get(node_obj.entity);
    }

    public webGL2EdgeStyleProvider = (edge: IEdge, graph: IGraph): WebGL2PolylineEdgeStyle => {
        return this.webGL2EdgeStyle;
    }

    public setSelectedLayout (): void {
        if (this.layoutType === ELayoutTypes.HIERARCHICAL) {
            this.setHierarchicalLayout();
        }
        else if (this.layoutType === ELayoutTypes.ORGANIC) {
            this.setOrganicLayout();
        }
    };

    public selectThisGraph () {
        this.graphComponent.graph = this.graph;
        // this.setSelectedLayout();
        this.updateLayoutType(this.layoutType);
        this.graphComponent.fitGraphBounds();
    };

    public setHierarchicalLayout =() => {
        let layout = new HierarchicLayout();
        let newDistance = 20;
        layout.minimumLayerDistance = newDistance;
        this.graphComponent.morphLayout(layout, '1s');
        this.updateLayoutType(ELayoutTypes.HIERARCHICAL);
    };
    
    public setOrganicLayout = () => {
        let layout = new OrganicLayout();
        let newDistance = 20;
        layout.minimumNodeDistance = newDistance;
        this.graphComponent.morphLayout(layout, '1s');
        this.updateLayoutType(ELayoutTypes.ORGANIC);
    };

    // GET DATA
    public getTableNodes (): any[] {
        return this.table_nodes;
    };
    public getTableNodesDataById (): Map<string, any> {
        return this.tableNodesDataById;
    };
    public getTableEdgesDataById (): Map<string, Map<string, any>> {
        return this.tableEdgesDataById;
    };
    public getTableNodesDataByLabel (): Map<string, any> {
        return this.tableNodesDataByLabel;
    };
    public getEntitiesData (): {entitie_names: string[], every_entity_data: Map<string, IEntityData>} {
        return this.entities_data;
    };
    public getGraphType (): EGraphType {
        return this.graphType;
    };
    public getGraphComponent (): GraphComponent {
        return this.graphComponent;
    }
    public getGraphFunction (): ICsFunction {
        return this.graph_function;
    };
    public getSvgThreshold (): number {
        return this.svgThreshold;
    };
    public getOverviewChartsData (): IOverviewChartsData[] {
        return this.overview_charts_data;
    };
    public getTargetNodesId (): Map<string, Map<string, any>> {
        return this.targetNodesId;
    };
    public getSourceNodesId (): Map<string, Map<string, any>> {
        return this.sourceNodesId;
    };

    // SET DATA

    public setGraphComponent (graphComponent: GraphComponent): void {
        this.graphComponent = graphComponent;
    };

    public setSvgThreshold (svgThreshold: number): void {
        this.svgThreshold = svgThreshold;
    };


    
    // public getNumberOfObjects (): {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;} | undefined {
    //     return this.numberOfObjectsChart;
    // }

    // public abstract setGraphComponent (graphComponent: GraphComponent): void;
    
    // public abstract getEntitiesData (): Map<string, IEntityData>;

}