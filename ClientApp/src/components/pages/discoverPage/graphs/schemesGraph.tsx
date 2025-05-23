import { DefaultLabelStyle, GraphComponent, INode, InteriorLabelModel, Rect, ShapeNodeStyle, WebGL2ShapeNodeStyle } from "yfiles";
import ParentGraph, { EGraphType, ELayoutTypes, IEntityData, IGraphEntityInfo, IOverviewChartsData } from "./parentGraph";
import { ICsFunction, NodeObject } from "../../../models";
import { CustomEdgeStyle } from "../../product-miner/test/custom-edge-style";

export default class SchemeGraph extends ParentGraph {

    /**
     * Node styles used in WebGL2 rendering
     * @param key node_style_name
     * @param value node style {@link WebGL2ShapeNodeStyle}
     */
    private webGL2NodesStyles: Map<string, WebGL2ShapeNodeStyle>;
    /**
     * Node styles used in SVG rendering
     * @param key node_style_name
     * @param value node style {@link ShapeNodeStyle}
     */
    private svgNodesStyles: Map<string, ShapeNodeStyle>;
    private maxNodeSize: number;
    private minNodeSize: number;
    private maxEdgeWidth: number= 1000000000;
    private minEdgeWidth: number = 0;
    // private graphEdgesData: {node_one_entity: string; node_two_entity: string; width: number;}[];
    private updateGraphNodesInfoByEntities: (graph_nodes_info_by_entities: Map<string, IGraphEntityInfo>) => void;

    constructor (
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

        updateGraphNodesInfoByEntities: (graph_nodes_info_by_entities: Map<string, IGraphEntityInfo>) => void,
        updateLayoutType: (layoutType: ELayoutTypes) => void,
    ) {
        super(
            EGraphType.SCHEME,
            ELayoutTypes.HIERARCHICAL,

            table_diagrams,
            table_nodes,
            tableNodesDataById,
            table_edges,
            tableEdgesDataById,
            targetNodesId,
            sourceNodesId,
            tableNodesDataByLabel,
            entities_data,

            graphComponent,
            graph_function,

            updateLayoutType,
        );

        this.graph.undoEngineEnabled = true;
        if (this.graph.undoEngine) {
            this.graph.undoEngine.clear();
        }
        this.updateGraphNodesInfoByEntities = updateGraphNodesInfoByEntities;
        this.layoutType = ELayoutTypes.HIERARCHICAL;

        this.webGL2NodesStyles = new Map();
        this.svgNodesStyles = new Map();
        this.maxNodeSize = 0;
        this.minNodeSize = 1000000000;
        this.maxEdgeWidth = 0;
        this.minEdgeWidth = 1000000000;
        // this.graphEdgesData = [];
        
        this.initializeNodesStyles();
        //
        this.getWebGL2NodesStyles();
        // Get data for diagrams
        this.overview_charts_data = [];
        this.table_diagrams.forEach((diagram_data: IOverviewChartsData) => {
            const dataForChart: {axisX: string; axisY: number;}[] = [];
            diagram_data.dataForChart.forEach((chart_data: {axisX: string; axisY: number;}) => {
                dataForChart.push({axisX: chart_data.axisX, axisY: chart_data.axisY});
                // dataForChart.push({axisX: chart_data.axisX, axisY: 0});
            });
            this.overview_charts_data.push({chartName: diagram_data.chartName, dataForChart: dataForChart, totalCount: diagram_data.totalCount});
        });
        this.initGraphData();
        this.initGraph();
    }

    public updateEntityVisibility (entity_name: string): void {
        const is_visible: boolean = !this.graph_nodes_info_by_entities.get(entity_name)!.is_visible;
        this.graph_nodes_info_by_entities.get(entity_name)!.is_visible = is_visible;
        if (is_visible) {
            const new_selected_nodes_table: any[] = [];
            const new_nodes_to_select_table: any[] = [];
            this.graph_nodes_info_by_entities.get(entity_name)?.nodes_info_by_id.forEach((node_info: {
                node_id: string;
                node_label: string;
                node_entity: string;
                node_obj: INode | undefined;
                is_node_visible: boolean;
            }) => {
                new_selected_nodes_table.push(this.tableNodesDataById.get(node_info.node_id));
                // CREATE NODE
                const nodeSize: number = 100 + 200 * ((this.entities_data.every_entity_data.get(entity_name)!.nodes_data.length - this.minNodeSize) / (this.maxNodeSize - this.minNodeSize));
                const nodeName: string = this.entities_data.every_entity_data.get(entity_name)!.entity_name;
                const nodeEntity: string = this.entities_data.every_entity_data.get(entity_name)!.entity_name;
                const properties: {propertyName: string; data: any;}[] = [];
                const nodeTag = new NodeObject(`${this.entities_data.every_entity_data.get(entity_name)!.entity_name}`, nodeName, '', nodeEntity, properties);
                const nodeStyle: ShapeNodeStyle = new ShapeNodeStyle({
                    shape: 'ellipse',
                    fill: this.getEntitiesData().every_entity_data.get(nodeEntity)?.entity_color,
                    stroke: '#515151'
                });
                const node = this.graph.createNode(new Rect(200, 200, nodeSize, nodeSize), nodeStyle);
                node.tag = nodeTag;
                this.graph.addLabel(node, `${nodeEntity}
${this.entities_data.every_entity_data.get(entity_name)!.nodes_data.length}`, InteriorLabelModel.CENTER, new DefaultLabelStyle({textSize: 20, textFill: '#333333', verticalTextAlignment: 'center', horizontalTextAlignment: 'center'}));
                node_info.node_obj = node;
                // END CREATE NODE
                // CREATE EDGES FROM NODES
                this.entities_data.every_entity_data.get(entity_name)?.relations.forEach((amount: number, entity_name_two: string) => {
                    if (this.graph_nodes_info_by_entities.get(entity_name_two)?.is_visible) {
                        let oneNode: INode = this.graph_nodes_info_by_entities.get(entity_name_two)!.nodes_info_by_id.get(entity_name_two)!.node_obj!;
                        let twoNode: INode = this.graph_nodes_info_by_entities.get(entity_name)!.nodes_info_by_id.get(entity_name)!.node_obj!;
                        let edgeWidth = 2 + 8 * ((amount - this.minEdgeWidth) / (this.maxEdgeWidth - this.minEdgeWidth));
                        this.graph.createEdge(oneNode, twoNode, new CustomEdgeStyle(edgeWidth));
                    }
                });
                // END CREATE EDGES FROM NODES
            });
            this.table_nodes.forEach((node_data: any) => {
                if (!this.graph_nodes_info_by_entities.get(entity_name)?.nodes_info_by_id.has(node_data.node_id)) {
                    new_nodes_to_select_table.push(node_data);
                }
            });
            this.graph_nodes_info_by_entities.get(entity_name)!.selected_nodes_table = new_selected_nodes_table;
            this.graph_nodes_info_by_entities.get(entity_name)!.nodes_to_select_table = new_nodes_to_select_table;
        }
        else {
            const new_selected_nodes_table: any[] = [];
            const new_nodes_to_select_table: any[] = [...this.entities_data.every_entity_data.get(entity_name)!.nodes_data];
            this.graph_nodes_info_by_entities.get(entity_name)?.nodes_info_by_id.forEach((node_info: {
                node_id: string;
                node_label: string;
                node_entity: string;
                node_obj: INode | undefined;
                is_node_visible: boolean;
            }) => {
                this.graph.remove(node_info.node_obj!);
            });
            this.graph_nodes_info_by_entities.get(entity_name)!.selected_nodes_table = new_selected_nodes_table;
            this.graph_nodes_info_by_entities.get(entity_name)!.nodes_to_select_table = new_nodes_to_select_table;
        }
        this.updateGraphNodesInfoByEntitiesMethod();
        if (this.layoutType === ELayoutTypes.HIERARCHICAL) {
            this.setHierarchicalLayout();
        }
        else {
            this.setOrganicLayout();
        }
    };

    public updateGraphNodesInfoByEntitiesMethod (): void {
        const new_map = new Map();
        this.graph_nodes_info_by_entities.forEach((entity_info: IGraphEntityInfo, entity_name: string) => {
            new_map.set(entity_name, entity_info);
        });
        this.updateGraphNodesInfoByEntities(new_map);
    };

    private initGraphData () {
        this.entities_data.every_entity_data.forEach((entityData: IEntityData) => {
            entityData.relations.forEach((value: number) => {
                if (this.maxEdgeWidth < value) {
                    this.maxEdgeWidth = value;
                }
                if (this.minEdgeWidth > value) {
                    this.minEdgeWidth = value;
                }
            });
            if (this.maxNodeSize < entityData.nodes_data.length) {
                this.maxNodeSize = entityData.nodes_data.length;
            }
            if (this.minNodeSize > entityData.nodes_data.length) {
                this.minNodeSize = entityData.nodes_data.length;
            }
        });
        const graphEdgesData: {node_one_entity: string; node_two_entity: string; width: number;}[] = [];
        graphEdgesData.forEach((edgeData: {node_one_entity: string; node_two_entity: string; width: number;}) => {
            if (this.maxEdgeWidth < edgeData.width) {
                this.maxEdgeWidth = edgeData.width;
            }
            if (this.minEdgeWidth > edgeData.width) {
                this.minEdgeWidth = edgeData.width;
            }
        });
    };

    private initGraph () {
        let counter: number = 0;
        this.entities_data.every_entity_data.forEach((entity_data: IEntityData) => {
            const node_info: {
                node_id: string;
                node_label: string;
                node_entity: string;
                node_obj: INode | undefined;
                is_node_visible: boolean;
            } = {
                node_id: entity_data.entity_name,
                node_label: entity_data.entity_name,
                node_entity: entity_data.entity_name,
                node_obj: undefined,
                is_node_visible: true
            }
            this.graph_nodes_info_by_entities.get(entity_data.entity_name)?.nodes_info_by_id.set(entity_data.entity_name, node_info);
        });
        this.entities_data.every_entity_data.forEach((entity_data: IEntityData) => {
            const nodeSize: number = 100 + 200 * ((entity_data.nodes_data.length - this.minNodeSize) / (this.maxNodeSize - this.minNodeSize));
            const nodeName: string = entity_data.entity_name;
            const nodeEntity: string = entity_data.entity_name;
            const properties: {propertyName: string; data: any;}[] = [];
            const nodeTag = new NodeObject(`${counter}`, nodeName, '', nodeEntity, properties);
            const nodeStyle: ShapeNodeStyle = new ShapeNodeStyle({
                shape: 'ellipse',
                fill: this.getEntitiesData().every_entity_data.get(nodeEntity)?.entity_color,
                stroke: '#515151'
            });
            const node = this.graph.createNode(new Rect(200, 200, nodeSize, nodeSize), nodeStyle);
            node.tag = nodeTag;
            this.graph.addLabel(node, `${nodeEntity}
${entity_data.nodes_data.length}`, InteriorLabelModel.CENTER, new DefaultLabelStyle({textSize: 20, textFill: '#333333', verticalTextAlignment: 'center', horizontalTextAlignment: 'center'}));
            this.graph_nodes_info_by_entities.get(entity_data.entity_name)!.nodes_info_by_id.get(entity_data.entity_name)!.node_obj = node;
        });
        const used_entities: Set<string> = new Set();
        this.entities_data.every_entity_data.forEach((entity_data: IEntityData) => {
            used_entities.add(entity_data.entity_name);
            entity_data.relations.forEach((amount: number, entity_name: string) => {
                if (!used_entities.has(entity_name)) {
                    let oneNode: INode = this.graph_nodes_info_by_entities.get(entity_data.entity_name)!.nodes_info_by_id.get(entity_data.entity_name)!.node_obj!;
                    let twoNode: INode = this.graph_nodes_info_by_entities.get(entity_name)!.nodes_info_by_id.get(entity_name)!.node_obj!;
                    let edgeWidth = 2 + 8 * ((amount - this.minEdgeWidth) / (this.maxEdgeWidth - this.minEdgeWidth));
                    this.graph.createEdge(oneNode, twoNode, new CustomEdgeStyle(edgeWidth));
                }
            });
        });
    };

    private createShapeNodeStyle(entity_color: string): ShapeNodeStyle {
        return new ShapeNodeStyle({
            shape: 'ellipse',
            fill: entity_color,
            stroke: '#515151'
        });
    };

    private initializeNodesStyles () {
        this.entities_data.every_entity_data.forEach((entityData: IEntityData) => {
            this.svgNodesStyles.set(entityData.entity_name, this.createShapeNodeStyle(entityData.entity_color));
        });
    };

    public addMainNodes (nodes_id: string[]): void {
        nodes_id.forEach((node_id: string) => {
            
        });
    };

    // GET

    private getWebGL2NodesStyles (): Map<string, WebGL2ShapeNodeStyle> {
        return this.webGL2NodesStyles;
    };

    // SET
}