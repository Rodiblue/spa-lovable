import { DefaultGraph, GraphComponent, ICommand, ILabel, INode, Rect, ShapeNodeStyle, WebGL2ShapeNodeStyle } from "yfiles";
import { ICsFunction, NodeObject } from "../../../models";
import ParentGraph, { EGraphType, ELayoutTypes, IEntityData, IGraphEntityInfo, IOverviewChartsData } from "./parentGraph";
import { CustomEdgeStyle } from "../../product-miner/test/custom-edge-style";

export default class ModeOffGraph extends ParentGraph {
    // protected graph: IGraph;
    // protected graphType: EGraphType;

    private selectedEntity: string;
    
    /**
     * @param key entity_name
     * @param value label_name
     */
    private graph_entities_labels: Map<string, string>;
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
    /**
     * Max amount of nodes which can be in graph
     */
    private graph_nodes_limit: number;

    // /**
    //  * @param key entity name
    //  * @param value = Map<key = node_id, value = {@link INodeInfo}>
    //  */
    // private graph_nodes_info_by_entities: Map<string, IGraphEntityInfo>;
    // /**
    //  * @param key node_id
    //  */
    // private graph_nodes_info_by_id: Map<string, INodeInfo>;
    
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
            EGraphType.MODE_OFF,
            ELayoutTypes.ORGANIC,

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

        this.graph = new DefaultGraph({tag: {name: 'modeOff'}});
        this.graph.undoEngineEnabled = true;
        if (this.graph.undoEngine) {
            this.graph.undoEngine.clear();
        }
        // this.graphType = EGraphType.MODE_OFF;
        this.updateGraphNodesInfoByEntities = updateGraphNodesInfoByEntities;

        // this.graph_nodes_info_by_entities = new Map();
        this.graph_entities_labels = new Map();
        this.entities_data.entitie_names.forEach((entity_name: string) => {
            this.graph_entities_labels.set(entity_name, 'node_label');
        });
        // this.entities_data.every_entity_data.forEach((data: IEntityData, key: string) => {
        //     this.graph_entities_labels.set(key, 'node_label');
        //     this.graph_nodes_info_by_entities.set(key, {
        //         selected_nodes_table: [],
        //         nodes_to_select_table: data.nodes_data,
        //         is_visible: true,
        //         is_selected_nodes_table_main: false,
        //         nodes_info_by_id: new Map()
        //         }
        //     );
        // });
        this.selectedEntity = this.entities_data.entitie_names[0];

        this.webGL2NodesStyles = new Map();
        this.svgNodesStyles = new Map();
        this.graph_nodes_limit = 10000;
        
        this.initializeNodesStyles();
        //
        this.getSelectedEntity();
        this.getWebGL2NodesStyles();
    }

    public updateGraphNodesInfoByEntitiesMethod (): void {
        const new_map = new Map();
        this.graph_nodes_info_by_entities.forEach((entity_info: IGraphEntityInfo, entity_name: string) => {
            new_map.set(entity_name, entity_info);
        });
        this.updateGraphNodesInfoByEntities(new_map);
    };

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
                // this.graph_nodes_info_by_entities.get(entity_name)!.nodes_to_select_table = this.graph_nodes_info_by_entities.get(entity_name)?.nodes_to_select_table.filter((node_data: any) => node_data.node_id === node_info.node_id)!;
                // this.graph_nodes_info_by_entities.get(entity_name)!.selected_nodes_table.push(this.tableNodesDataById.get(node_info.node_id));
                this.createGraphNode(node_info.node_id);
                this.createEdgesForGraphNode(node_info.node_id);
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
                // this.graph_nodes_info_by_entities.get(entity_name)!.nodes_to_select_table.push(this.tableNodesDataById.get(node_info.node_id));
                // this.graph_nodes_info_by_entities.get(entity_name)!.selected_nodes_table = this.graph_nodes_info_by_entities.get(entity_name)?.nodes_to_select_table.filter((node_data: any) => node_data.node_id === node_info.node_id)!;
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

    public createNewGraphNodes (nodes_id: string[], selected_nodes_table_ref: any, nodes_to_select_table_ref: any): void {
        ICommand.ZOOM.execute(0.69, this.graphComponent);
        if (this.graph_nodes_limit < this.graph.nodes.size + nodes_id.length) {
            // PROVERKA NA LIMIT
        }
        else {
            nodes_id.forEach((node_id: string) => {
                const node_label: string = this.tableNodesDataById.get(node_id).node_label;
                const node_data: any = this.tableNodesDataById.get(node_id);
                const node_info: {
                    node_id: string;
                    node_label: string;
                    node_entity: string;
                    node_obj: INode | undefined;
                    is_node_visible: boolean;
                } = {
                    node_id: node_id,
                    node_label: node_label,
                    node_entity: this.selectedEntity,
                    node_obj: undefined,
                    is_node_visible: true
                }
                this.graph_nodes_info_by_entities.get(this.selectedEntity)?.nodes_info_by_id.set(node_id, node_info);
                if (this.graph_nodes_info_by_entities.get(this.selectedEntity)?.is_visible) {
                    // 11 START обновление данных таблиц
                    selected_nodes_table_ref._instance.getDataSource().store().insert(node_data).then(() => selected_nodes_table_ref._instance.getDataSource().reload());
                    nodes_to_select_table_ref._instance.getDataSource().store().remove(node_id).then(() => nodes_to_select_table_ref._instance.getDataSource().reload());
                    // 11 END
                    // this.graph_nodes_info_by_entities.get(node_entity)?.nodes_info_by_id.set(node_id, node_info);
                    this.createGraphNode(node_id);
                    this.createEdgesForGraphNode(node_id);
                }
            });
            this.updateGraphNodesInfoByEntitiesMethod();
            // ICommand.FIT_GRAPH_BOUNDS.execute(null, this.graphComponent);
            if (this.layoutType === ELayoutTypes.HIERARCHICAL) {
                this.setHierarchicalLayout();
            }
            else {
                this.setOrganicLayout();
            }
        }
    };

    private createGraphNode (node_id: string)
    {
        const node_data: any = this.tableNodesDataById.get(node_id);
        const node_label: string = this.tableNodesDataById.get(node_id).node_label;
        const node_entity: string = this.tableNodesDataById.get(node_id).node_cluster_category;
        const properties: {propertyName: string; data: any;}[] = [];
        Object.keys(node_data).forEach((columnName: string) => {
            if (columnName.startsWith('property', 0) && node_data[`${columnName}`] !== null &&  node_data[`${columnName}`] !== undefined) {
                const data: string = node_data[columnName];
                properties.push({propertyName: columnName, data: data});
            }
        });
        const nodeTag = new NodeObject(`${node_id}`, node_label, '', node_entity, properties);
        const nodeStyle: ShapeNodeStyle = new ShapeNodeStyle({
            shape: 'ellipse',
            fill: this.entities_data.every_entity_data.get(node_entity)?.entity_color,
            stroke: '#515151'
        });
        const iNode: INode = this.graph.createNode(new Rect(200, 200,  100, 100), nodeStyle);
        iNode.tag = nodeTag;
        const graphLabel: ILabel = this.graph.addLabel(iNode, '');
        const label_column: string | null = this.graph_entities_labels.get(node_entity)!;
        if (label_column === null) {
            this.graph.setLabelText(graphLabel, '');
        } else if (label_column === 'node_label') {
            const label_name: string = iNode.tag.name;
            this.graph.setLabelText(graphLabel, label_name);
        }
        else {
            const properties: {propertyName: string; data: any;}[] = iNode.tag.properties;
            let label_property: any = '';
            properties.forEach((property: {propertyName: string; data: any;}) => {
                if (property.propertyName === label_column) {
                    label_property = property.data.toString();
                }
            });
            this.graph.setLabelText(graphLabel, label_property);
        }
        // console.log(this.graph_nodes_info_by_entities.get(node_entity)!.nodes_info_by_id.get(node_id));
        this.graph_nodes_info_by_entities.get(node_entity)!.nodes_info_by_id.get(node_id)!.node_obj = iNode;
    };

    private createEdgesForGraphNode (node_id: string)
    {
        const node_data: any = this.tableNodesDataById.get(node_id);
        const node_entity: string = node_data.node_cluster_category;
        this.tableEdgesDataById.get(node_id)!.forEach((edgeData: any, relative_node_id: string) => {
            const relative_node_entity: string = this.tableNodesDataById.get(relative_node_id).node_cluster_category;
            if (this.graph_nodes_info_by_entities.get(relative_node_entity)?.is_visible) {
                if (this.graph_nodes_info_by_entities.get(relative_node_entity)?.nodes_info_by_id.has(relative_node_id)) {
                    // console.log(this.graph_nodes_info_by_entities.get(node_entity)!);
                    // console.log(node_id);
                    const startNode: INode = this.graph_nodes_info_by_entities.get(node_entity)!.nodes_info_by_id.get(node_id)!.node_obj!;
                    const endNode: INode = this.graph_nodes_info_by_entities.get(relative_node_entity)!.nodes_info_by_id.get(relative_node_id)!.node_obj!;
                    this.graph.createEdge(startNode, endNode, new CustomEdgeStyle(5));
                }
            }
        });
    };

    public removeGraphNodes (nodes_id: string[], selected_nodes_table_ref: any, nodes_to_select_table_ref: any): void {
        nodes_id.forEach((node_id: string) => {
            // remove
            // 11 START обновление данных таблиц
            const node_data: string = this.tableNodesDataById.get(node_id);
            const node_entity: string = this.tableNodesDataById.get(node_id).node_cluster_category;
            if (node_entity === this.selectedEntity) {
                nodes_to_select_table_ref._instance.getDataSource().store().insert(node_data).then(() => nodes_to_select_table_ref._instance.getDataSource().reload());
                selected_nodes_table_ref._instance.getDataSource().store().remove(node_id).then(() => selected_nodes_table_ref._instance.getDataSource().reload());
            }
            else {
                this.graph_nodes_info_by_entities.get(node_entity)?.nodes_to_select_table.push(node_data);
                const new_selected_nodes_table: any[] = this.graph_nodes_info_by_entities.get(node_entity)!.selected_nodes_table.filter((element_data) => element_data.node_id !== node_id);
                this.graph_nodes_info_by_entities.get(node_entity)!.selected_nodes_table = new_selected_nodes_table;
            }
            // 11 END
            const iNode: INode = this.graph_nodes_info_by_entities.get(node_entity)!.nodes_info_by_id.get(node_id)!.node_obj!;
            this.graph.remove(iNode);
            this.graph_nodes_info_by_entities.get(node_entity)?.nodes_info_by_id.delete(node_id);
        });
        this.updateGraphNodesInfoByEntitiesMethod();
        // ICommand.FIT_GRAPH_BOUNDS.execute(null, this.graphComponent);
        if (this.layoutType === ELayoutTypes.HIERARCHICAL) {
            this.setHierarchicalLayout();
        }
        else {
            this.setOrganicLayout();
        }
    };

    public clearGraphData (): void {
        // this.selected_category = '';
        this.graph.clear();
        this.graph_nodes_info_by_entities.forEach((entity_info: IGraphEntityInfo, entity_name: string) => {
            entity_info.nodes_info_by_id.clear();
            entity_info.selected_nodes_table = [];
            entity_info.nodes_to_select_table = this.entities_data.every_entity_data.get(entity_name)?.nodes_data!;
        });
        //
        this.updateGraphNodesInfoByEntitiesMethod();
        // ICommand.FIT_GRAPH_BOUNDS.execute(null, this.graphComponent);
        if (this.layoutType === ELayoutTypes.HIERARCHICAL) {
            this.setHierarchicalLayout();
        }
        else {
            this.setOrganicLayout();
        }
    };

    // GET

    public getSelectedEntity (): string {
        return this.selectedEntity;
    }
    private getWebGL2NodesStyles (): Map<string, WebGL2ShapeNodeStyle> {
        return this.webGL2NodesStyles;
    };
    public getGraphNodesInfoByEntities (): Map<string, IGraphEntityInfo> {
        return this.graph_nodes_info_by_entities;
    };
    // SET
    
    public setSelectedEntity (selected_entity: string) {
        this.selectedEntity = selected_entity;
    };
};