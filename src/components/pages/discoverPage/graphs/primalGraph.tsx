// import notify from "devextreme/ui/notify";
import {
    DefaultGraph,
    GraphComponent,
    HierarchicLayout,
    IEdge,
    // IEdge,
    IGraph,
    ILabel,
    INode,
    OrganicLayout,
    Rect,
    ShapeNodeStyle,
    // WebGL2ArrowType,
    // WebGL2GraphModelManager,
    // WebGL2PolylineEdgeStyle,
    WebGL2ShapeNodeStyle
} from "yfiles";
import { NodeObject } from "../../../models/product-miner/nodeObject";
import { CustomEdgeStyle } from "../../product-miner/test/custom-edge-style";
import CustomeGraph from "./customeGraph";
import { IDecisionPoolObject } from "../../../redux/reducers/decisionPool.reducer";

export interface IEntityData {
    entity_name: string;
    entity_color: string;
    relations: Set<string>;
    nodes_id: number[]; // delete
    nodes_data: any[];
    headers_info: {true_name: string; changed_name: string;}[];
}

export enum EEntityLevelType {
    ONE,
    TWO,
    MAIN
}

export enum EGraphType {
    DEFAULT,
    SCHEME,
    PRIMAL,
    SIMPLE,
    NULL
}

export enum ELayoutTypes {
    ORGANIC,
    HIERARCHICAL
}

export default class PrimalGraph extends CustomeGraph {

    private tableNodesDataById: Map<string, any>;
    private tableEdgesDataById: Map<string, Map<string, any>>;
    private tableEdgesData: any[];
    private entities_data: {entitie_names: string[], every_entity_data: Map<string, IEntityData>};
    private graphComponent: GraphComponent;

    private graph: IGraph;
    private graphType: EGraphType;
    private graph_name: string;
    private updateOverviewTabCharts: ((overview_tab_charts: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}[]) => void);
    //
    repititiveNodesFromNodesSchemes: Map<string, number>;
    nodesSchemes: Map<string, Set<string>>;
    notVisibleNodesByEntities: Map<string, Set<string>>;
    graphVisibleNodesByEntities: Map<string, Set<string>>;
    graphVisibleINodesById: Map<string, INode>;
    graphNodesById: Set<string>;
    graphNodesByEntities: Map<string, Set<string>>;
    selectedEntitiesNodes: Map<string, {entity_name: string; nodes_id: string[];}>;
    //
    numberOfObjectsChart: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;} | undefined;
    numberOfRelationsChart: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;} | undefined;

    private legend: Map<string, {level_type: EEntityLevelType;  visibility: boolean;}>;
    private entitiesLabels: Map<string, string | null>;
    private layoutType: ELayoutTypes;
    private mainEntity: string;
    private selectedEntity: string;
    // decisionPool
    private selected_category: string | null;
    private not_saved_category_elements: Map<string, {node_label: string, node_id: string, amount_of_repeats: number, is_save_in_categoty: boolean}>;
    private selected_category_names: string[];
    /**
     * Node styles used in WebGL2 rendering
     */
    private webGL2NodesStyles: Map<string, WebGL2ShapeNodeStyle>;
    // private webGL2EdgeStyle: WebGL2PolylineEdgeStyle;
    /**
     * Node styles used in SVG rendering
     */
    private svgNodesStyles: Map<string, ShapeNodeStyle>;

    constructor (
        tableNodesDataById: Map<string, any>,
        tableEdgesDataById: Map<string, Map<string, any>>,
        tableEdgesData: any[],
        entities_data: {entitie_names: string[], every_entity_data: Map<string, IEntityData>},
        graphComponent: GraphComponent,
        overviewCharts: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}[],
        graph_name: string,
        updateOverviewTabCharts: ((overview_tab_charts: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}[]) => void),
    ) {
        super(overviewCharts);
        this.tableNodesDataById = tableNodesDataById;
        this.tableEdgesDataById = tableEdgesDataById;
        this.tableEdgesData = tableEdgesData;
        this.entities_data = entities_data;
        this.graphComponent = graphComponent;
        
        this.graph = new DefaultGraph({tag: {name: 'primal'}});
        this.graphType = EGraphType.PRIMAL;
        this.graph_name = graph_name;
        this.updateOverviewTabCharts = updateOverviewTabCharts;
        //
        this.repititiveNodesFromNodesSchemes = new Map();
        this.nodesSchemes = new Map();
        this.notVisibleNodesByEntities = new Map();
        this.graphVisibleNodesByEntities = new Map();
        this.graphVisibleINodesById = new Map();
        this.graphNodesById = new Set();
        this.graphNodesByEntities = new Map<string, Set<string>>();
        this.selectedEntitiesNodes = new Map();
        //
        this.legend = new Map<string, {level_type: EEntityLevelType;  visibility: boolean;}>();
        this.entitiesLabels = new Map<string, string | null>();
        this.layoutType = ELayoutTypes.ORGANIC;
        //
        this.mainEntity = this.entities_data.entitie_names[0];
        this.selectedEntity = this.entities_data.entitie_names[0];
        // decisionPool
        this.selected_category = null;
        this.not_saved_category_elements = new Map<string, {node_label: string, node_id: string, amount_of_repeats: number, is_save_in_categoty: boolean}>();
        this.selected_category_names = [];

        this.webGL2NodesStyles = new Map();
        this.svgNodesStyles = new Map();
        // this.webGL2EdgeStyle = new WebGL2PolylineEdgeStyle({ targetArrow: WebGL2ArrowType.NONE });

        this.initGraphData();
        this.initializeNodesStyles();
        this.initializeWebGLNodesStyles();
    }

    public initGraphData () {
        const dataForObjectsChart: {axisX: string; axisY: number;}[] = [];
        const dataForRelationsChart: {axisX: string; axisY: number;}[] = [];
        this.tableNodesDataById.forEach((nodeData: any, node_id: string) => {
            this.repititiveNodesFromNodesSchemes.set(node_id, 0);
        });
        this.entities_data.every_entity_data.forEach((entityData: IEntityData) => {
            dataForObjectsChart.push({axisX: entityData.entity_name, axisY: 0});
            this.entitiesLabels.set(entityData.entity_name, 'node_id');
        });
        const graphEdgesData: {node_one_entity: string; node_two_entity: string}[] = [];
        this.tableEdgesData.forEach((edge: any) => {
            let oneEntity: string | null = null;
            let twoEntity: string | null = null;
            if (this.tableNodesDataById.has(edge.node_id)) {
                oneEntity = this.tableNodesDataById.get(edge.node_id).node_cluster_category;
            }
            if (this.tableNodesDataById.has(edge.related_node_id)) {
                twoEntity = this.tableNodesDataById.get(edge.related_node_id).node_cluster_category;
            }
            if (graphEdgesData.length !== 0) {
                let counter: number = 0;
                for (let i: number = 0; i < graphEdgesData.length; ++i) {
                    if ((graphEdgesData[i].node_one_entity === oneEntity && graphEdgesData[i].node_two_entity === twoEntity)
                        || (graphEdgesData[i].node_one_entity === twoEntity && graphEdgesData[i].node_two_entity === oneEntity)) {
                        counter = 1;
                        break;
                    }
                }
                if (counter === 0) {
                    if (oneEntity !== null && twoEntity !== null) {
                        graphEdgesData.push({node_one_entity: oneEntity, node_two_entity: twoEntity});
                    }
                }
            }
            else {
                if (oneEntity !== null && twoEntity !== null) {
                    graphEdgesData.push({node_one_entity: oneEntity, node_two_entity: twoEntity});
                }
            }
        });
        graphEdgesData.forEach((data: {node_one_entity: string; node_two_entity: string}) => {
            dataForRelationsChart.push({axisX: `${data.node_one_entity}-${data.node_two_entity}`, axisY: 0});
        });
        this.updateOverviewTabCharts([this.numberOfObjectsChart!, this.numberOfRelationsChart!]);
        console.log(this.not_saved_category_elements);
    }; // -------

    public onMainEntityChanged ( category_data: IDecisionPoolObject[],
        selectedEntity_: string
    ) {
        console.debug('PRIMAL MAIN ENTITY CHANGED');
        //
        this.tableNodesDataById.forEach((nodeData: any, node_id: string) => {
            this.repititiveNodesFromNodesSchemes.set(node_id, 0);
        });
        this.nodesSchemes = new Map();
        this.notVisibleNodesByEntities.forEach((nodes_id: Set<string>) => {
            nodes_id.clear();
        })
        this.graphVisibleNodesByEntities.forEach((nodes_id: Set<string>) => {
            nodes_id.clear();
        });
        this.graphVisibleINodesById.clear();
        this.graphNodesById.clear();
        this.graphNodesByEntities.forEach((nodes_id: Set<string>) => {
            nodes_id.clear();
        });
        this.selectedEntitiesNodes.forEach((entity_nodes: {entity_name: string; nodes_id: string[];}) => {
            entity_nodes.nodes_id = []
        });
        //
        this.numberOfObjectsChart?.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
            data.axisY = 0;
        });
        this.numberOfObjectsChart!.totalCount = 0;
        this.numberOfRelationsChart?.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
            data.axisY = 0;
        });
        this.numberOfRelationsChart!.totalCount = 0;
        this.updateOverviewTabCharts([this.numberOfObjectsChart!, this.numberOfRelationsChart!]);
        let main_entity_data: {node_id: number, node_label: string}[] = [];
        category_data.forEach((object: IDecisionPoolObject) => {
            let element_id: number | undefined = undefined;
            this.tableNodesDataById.forEach((node_data: any) => {
                if (node_data.node_label === object.object_id) {
                    element_id = node_data.node_id
                }
            });
            if (object.entity === this.mainEntity) {
                main_entity_data.push({node_id: element_id!, node_label: object.object_id});
            }
        });
    };

    public onCategoryChanged (category_data: IDecisionPoolObject[]) {
        this.tableNodesDataById.forEach((nodeData: any, node_id: string) => {
            this.repititiveNodesFromNodesSchemes.set(node_id, 0);
        });
        this.nodesSchemes = new Map();
        this.notVisibleNodesByEntities.forEach((nodes_id: Set<string>) => {
            nodes_id.clear();
        })
        this.graphVisibleNodesByEntities.forEach((nodes_id: Set<string>) => {
            nodes_id.clear();
        });
        this.graphVisibleINodesById.clear();
        this.graphNodesById.clear();
        this.graphNodesByEntities.forEach((nodes_id: Set<string>) => {
            nodes_id.clear();
        });
        this.selectedEntitiesNodes.forEach((entity_nodes: {entity_name: string; nodes_id: string[];}) => {
            entity_nodes.nodes_id = []
        });
        //
        this.numberOfObjectsChart?.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
            data.axisY = 0;
        });
        this.numberOfObjectsChart!.totalCount = 0;
        this.numberOfRelationsChart?.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
            data.axisY = 0;
        });
        this.numberOfRelationsChart!.totalCount = 0;
        this.updateOverviewTabCharts([this.numberOfObjectsChart!, this.numberOfRelationsChart!]);
        let main_entity_data: {node_id: string, node_label: string}[] = [];
        //
        category_data.forEach((object: IDecisionPoolObject) => {
            let element_id: string | undefined = undefined;
            this.tableNodesDataById.forEach((node_data: any) => {
                if (node_data.node_label === object.object_id) {
                    element_id = node_data.node_id
                }
            });
            if (object.entity === this.mainEntity) {
                main_entity_data.push({node_id: element_id!, node_label: object.object_id});
            }
        });
        const graphEdgesData: {node_one_entity: string; node_two_entity: string}[] = [];
        this.tableEdgesData.forEach((edge: any) => {
            let oneEntity: string | null = null;
            let twoEntity: string | null = null;
            if (this.tableNodesDataById.has(edge.node_id)) {
                oneEntity = this.tableNodesDataById.get(edge.node_id).node_cluster_category;
            }
            if (this.tableNodesDataById.has(edge.related_node_id)) {
                twoEntity = this.tableNodesDataById.get(edge.related_node_id).node_cluster_category;
            }
            if (graphEdgesData.length !== 0) {
                let counter: number = 0;
                for (let i: number = 0; i < graphEdgesData.length; ++i) {
                    if ((graphEdgesData[i].node_one_entity === oneEntity && graphEdgesData[i].node_two_entity === twoEntity)
                        || (graphEdgesData[i].node_one_entity === twoEntity && graphEdgesData[i].node_two_entity === oneEntity)) {
                        counter = 1;
                        break;
                    }
                }
                if (counter === 0) {
                    if (oneEntity !== null && twoEntity !== null) {
                        graphEdgesData.push({node_one_entity: oneEntity, node_two_entity: twoEntity});
                    }
                }
            }
            else {
                if (oneEntity !== null && twoEntity !== null) {
                    graphEdgesData.push({node_one_entity: oneEntity, node_two_entity: twoEntity});
                }
            }
        });
        // ---
        this.not_saved_category_elements.clear();
        if (category_data.length !== 0) {
            let main_entity_data: {node_id: string, node_label: string}[] = [];
            category_data.forEach((object: IDecisionPoolObject) => {
                let element_id: string | undefined = undefined;
                this.tableNodesDataById.forEach((node_data: any) => {
                    if (node_data.node_label === object.object_id) {
                        element_id = node_data.node_id
                    }
                });
                if (object.entity === this.mainEntity) {
                    main_entity_data.push({node_id: element_id!, node_label: object.object_id});
                }
            });
            const nodes_id: string[] = main_entity_data.map((data: {node_id: string, node_label: string}) => {
                return data.node_id;
            });

            this.addMainNodes(nodes_id);
        }
        this.selectThisGraph();
    }

    public setMainEntity (mainEntity: string): void {
        this.mainEntity = mainEntity;
    };

    public deleteAllMainNodes (): void {
        this.tableNodesDataById.forEach((nodeData: any, node_id: string) => {
            this.repititiveNodesFromNodesSchemes.set(node_id, 0);
        });
        this.entities_data.entitie_names.forEach((entity_name: string) => {
            this.notVisibleNodesByEntities.set(entity_name, new Set<string>());
            this.graphVisibleNodesByEntities.set(entity_name, new Set<string>());
            this.graphNodesByEntities.set(entity_name, new Set<string>());
        });
        this.nodesSchemes = new Map();
        this.graphVisibleINodesById = new Map();
        this.graphNodesById = new Set();
        this.selectedEntitiesNodes.forEach((entityNodes: {entity_name: string; nodes_id: string[];}) => {
            entityNodes.nodes_id = [];
        });
        this.clearGraph();
    };

    private changeOverviewDataAfterNodeRemoving = (node_entity: string, node_id: string) => {
        this.numberOfObjectsChart!.totalCount = this.numberOfObjectsChart?.totalCount! - 1;
        this.numberOfObjectsChart!.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
            if (data.axisX === node_entity) {
                data.axisY = data.axisY - 1;
            }
        });
        // console.log('Start');
        // console.log(this.graphVisibleINodesById.get(node_id));
        // let i = this.graphVisibleINodesById.get(node_id);
        this.graph.edgesAt(this.graphVisibleINodesById.get(node_id) as INode).forEach((edge: IEdge) => {
            let sourceNode: INode = this.graphVisibleINodesById.get(node_id)!;
            let targetNode: INode | undefined = undefined;
            if (edge.sourceNode !== this.graphVisibleINodesById.get(node_id)) {
                targetNode = edge.sourceNode!;
            }
            else {
                targetNode = edge.targetNode!;
            }
            this.numberOfRelationsChart?.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
                const entity_names: string[] = data.axisX.split('-');
                if ((entity_names[0] === sourceNode?.tag.entity && entity_names[1] === targetNode?.tag.entity)
                    || entity_names[1] === sourceNode?.tag.entity && entity_names[0] === targetNode?.tag.entity) {
                        data.axisY = data.axisY - 1;
                        this.numberOfRelationsChart!.totalCount = this.numberOfRelationsChart!.totalCount - 1;
                }
            });
        });
        this.updateOverviewTabCharts([this.numberOfObjectsChart!, this.numberOfRelationsChart!]);
    };

    public onEntityVisibilityChanged (entity_name: string, visibility: boolean): void {
        if (visibility) {
            this.notVisibleNodesByEntities.get(entity_name)?.forEach((node_id: string) => {
                this.addNode(node_id, false);
            });
        }
        else {
            this.graphVisibleNodesByEntities.get(entity_name)?.forEach((node_id: string) => {
                // ---
                this.changeOverviewDataAfterNodeRemoving(entity_name, node_id);
                // ---
                this.notVisibleNodesByEntities.get(entity_name)?.add(node_id);
                this.graph.remove(this.graphVisibleINodesById.get(node_id)!);
                this.graphVisibleINodesById.delete(node_id);
            });
            this.graphVisibleNodesByEntities.set(entity_name, new Set());
        }
        this.legend.set(entity_name, {visibility: visibility, level_type: this.legend.get(entity_name)!.level_type});
        this.setSelectedLayout();
    };

    private clearGraph (): void {
        this.graph.clear();
    };

    public addNode (node_id: string, type: boolean = true): void {
        const nodeData: any = this.tableNodesDataById.get(node_id);
        const nodeName: string = nodeData.node_label;
        const nodeEntity: string = nodeData.node_cluster_category;
        const properties: {propertyName: string; data: any;}[] = [];
        Object.keys(nodeData).forEach((columnName: string) => {
            if (columnName.startsWith('property', 0) && nodeData[`${columnName}`] !== null &&  nodeData[`${columnName}`] !== undefined) {
                const data: string = nodeData[columnName];
                properties.push({propertyName: columnName, data: data});
            }
        });
        //
        if (nodeEntity === this.mainEntity) {
        }
        else {
            if (this.not_saved_category_elements.has(nodeName)) {
                this.not_saved_category_elements.get(nodeName)!.amount_of_repeats = this.not_saved_category_elements.get(nodeName)!.amount_of_repeats + 1;
            }
            else {
                this.not_saved_category_elements.set(nodeName, {node_label: nodeName, node_id: node_id, amount_of_repeats: 1, is_save_in_categoty: false});
            }
        }
        //
        const nodeTag = new NodeObject(`${node_id}`, nodeName, '', nodeEntity, properties);
        const nodeStyle: ShapeNodeStyle = this.nodeStyleProvider(nodeEntity);
        const node = this.graph.createNode(new Rect(200, 200,  100, 100), nodeStyle);
        node.tag = nodeTag;
        const graphLabel: ILabel = this.graph.addLabel(node, '');
        const label_column: string | null = this.entitiesLabels.get(nodeEntity)!;
        if (label_column === null) {
            this.graph.setLabelText(graphLabel, '');
        } else if (label_column === 'node_id') {
            const label_id: string = node.tag.id;
            this.graph.setLabelText(graphLabel, label_id);
        } else if (label_column === 'node_label') {
            const label_name: string = node.tag.name;
            this.graph.setLabelText(graphLabel, label_name);
        }
        else {
            const properties: {propertyName: string; data: any;}[] = node.tag.properties;
            let label_property: any = '';
            properties.forEach((property: {propertyName: string; data: any;}) => {
                if (property.propertyName === label_column) {
                    label_property = property.data.toString();
                }
            });
            this.graph.setLabelText(graphLabel, label_property);
        }
        this.numberOfObjectsChart!.totalCount = this.numberOfObjectsChart!.totalCount + 1;
        this.numberOfObjectsChart!.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
            if (data.axisX === nodeEntity) {
                data.axisY = data.axisY + 1;
            }
        });
        // -------------------------------------------------
        this.graphVisibleNodesByEntities.get(nodeEntity)!.add(node_id);
        this.graphVisibleINodesById.set(node_id, node);
        if (type) {
            this.graphNodesById.add(node_id);
            this.graphNodesByEntities.get(nodeEntity)?.add(node_id)
            this.selectedEntitiesNodes.get(nodeEntity)?.nodes_id.push(node_id);
        }
        // -------------------------------------------------
        this.tableEdgesDataById.get(node_id)!.forEach((edgeData: any, relative_node_id: string) => {
            if (this.graphVisibleINodesById.has(relative_node_id)) {
                const startNode: INode = this.graphVisibleINodesById.get(node_id)!;
                const endNode: INode = this.graphVisibleINodesById.get(relative_node_id)!;
                this.numberOfRelationsChart?.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
                    const entity_names: string[] = data.axisX.split('-');
                    if ((entity_names[0] === startNode.tag.entity && entity_names[1] === endNode?.tag.entity)
                        || entity_names[1] === startNode?.tag.entity && entity_names[0] === endNode?.tag.entity) {
                            data.axisY = data.axisY + 1;
                            this.numberOfRelationsChart!.totalCount = this.numberOfRelationsChart!.totalCount + 1;
                    }
                });
                this.graph.createEdge(startNode, endNode, new CustomEdgeStyle(5));
                // const graphModelManager = this.graphComponent.graphModelManager as WebGL2GraphModelManager;
                // graphModelManager.setStyle(edge, this.webGL2EdgeStyle);
            }
        });
        this.updateOverviewTabCharts([this.numberOfObjectsChart!, this.numberOfRelationsChart!]);
    };

    public addMainNodes (nodes_id: string[]): void {
        console.debug(this.mainEntity);
        console.debug(nodes_id);
        console.debug(this.selectedEntitiesNodes);
        nodes_id.forEach((node_id: string) => {
            const entity_one: string = this.tableNodesDataById.get(node_id).node_cluster_category;
            const newNodesScheme: Set<string> = new Set<string>();
            newNodesScheme.add(node_id);
            this.repititiveNodesFromNodesSchemes.set(node_id, 1);
            if (this.legend.get(entity_one)?.visibility) {
                this.addNode(node_id);
            }
            else {
                this.graphNodesById.add(node_id);
                this.graphNodesByEntities.get(entity_one)?.add(node_id);
                this.notVisibleNodesByEntities.get(entity_one)?.add(node_id);
                this.selectedEntitiesNodes.get(entity_one)?.nodes_id.push(node_id);
            }
            const not_used_entities: Set<string> = new Set([entity_one]);
            let queue_nodes_id: Set<string> = new Set([node_id]);
            while (queue_nodes_id.size !== 0) {
                const new_queue_nodes_id: Set<string> = new Set();
                const new_not_used_entities: Set<string> = new Set();
                queue_nodes_id.forEach((node_id_one: string) => {
                    this.tableEdgesDataById.get(node_id_one)?.forEach((edgeData: any, node_id_two: string) => {
                        const entity_two: string = this.tableNodesDataById.get(node_id_two).node_cluster_category;
                        if (!not_used_entities.has(entity_two)) {
                            new_queue_nodes_id.add(node_id_two);
                            new_not_used_entities.add(entity_two);
                            if (!newNodesScheme.has(node_id_two)) {
                                const newValue: number = this.repititiveNodesFromNodesSchemes.get(node_id_two)! + 1;
                                this.repititiveNodesFromNodesSchemes.set(node_id_two, newValue);
                            }
                            newNodesScheme.add(node_id_two);
                            if (!this.graphNodesById.has(node_id_two)) {
                                if (this.legend.get(entity_two)?.visibility) {
                                    this.addNode(node_id_two);
                                }
                                else {
                                    this.graphNodesById.add(node_id_two);
                                    this.graphNodesByEntities.get(entity_two)?.add(node_id_two);
                                    this.selectedEntitiesNodes.get(entity_two)?.nodes_id.push(node_id_two);
                                    this.notVisibleNodesByEntities.get(entity_two)?.add(node_id_two);
                                }
                            }
                        }
                    });
                });
                queue_nodes_id = new_queue_nodes_id;
                new_not_used_entities.forEach((entity_name: string) => {
                    not_used_entities.add(entity_name);
                });
            }
            this.nodesSchemes.set(node_id, newNodesScheme);
        });
        this.setSelectedLayout();
    };

    public removeMainNodes (nodes_id: string[]): void {
        console.log(this.not_saved_category_elements);
        nodes_id.forEach((node_id: string) => {
            this.nodesSchemes.get(node_id)?.forEach((id: string) => {
                const new_value: number = this.repititiveNodesFromNodesSchemes.get(id)! - 1;
                this.repititiveNodesFromNodesSchemes.set(id, new_value);
            });
            this.nodesSchemes.delete(node_id);
            const checking_nodes_one: Set<string> = new Set([node_id]);
            const climbed_nodes: Set<string> = new Set();
            while (checking_nodes_one.size !== 0) {
                let node_id_one: string = '';
                checking_nodes_one.forEach((id: string) => {
                    node_id_one = id;
                });
                checking_nodes_one.delete(node_id_one);
                const checking_nodes_two: Set<string> = new Set([node_id_one]);
                const nodes_to_remove: Set<string> = new Set();
                let need_to_save_nodes: boolean = false;
                while (checking_nodes_two.size !== 0) {
                    let node_id_two: string = '';
                    checking_nodes_two.forEach((id: string) => {
                        node_id_two = id;
                    });
                    checking_nodes_two.delete(node_id_two);
                    climbed_nodes.add(node_id_two);
                    const entity_two: string = this.tableNodesDataById.get(node_id_two).node_cluster_category;
                    const new_checking_nodes: Set<string> = new Set();
                    this.tableEdgesDataById.get(node_id_two)?.forEach((edgeData: any, node_id_three: string) => {
                        if (this.graphNodesById.has(node_id_three)) {
                            if (!climbed_nodes.has(node_id_three)) {
                                if (this.repititiveNodesFromNodesSchemes.get(node_id_three) === 0) {
                                    new_checking_nodes.add(node_id_three);
                                }
                                else {
                                    if (this.legend.get(entity_two)?.level_type === EEntityLevelType.TWO) {
                                        need_to_save_nodes = true;
                                    }
                                }
                            }
                        }
                    });
                    if (this.legend.get(entity_two)?.level_type === EEntityLevelType.ONE
                        || this.legend.get(entity_two)?.level_type === EEntityLevelType.MAIN) {
                        //
                        const nodeName: string = this.tableNodesDataById.get(node_id_two).node_label;
                        console.log(nodeName);
                        console.debug(this.not_saved_category_elements);
                        console.debug(this.not_saved_category_elements.get(nodeName)!);
                        if (this.not_saved_category_elements.get(nodeName)!.amount_of_repeats === 1) {
                            if (!this.not_saved_category_elements.get(nodeName)!.is_save_in_categoty) {
                                this.not_saved_category_elements.delete(nodeName);
                            }
                            else {
                                this.not_saved_category_elements.get(nodeName)!.amount_of_repeats = this.not_saved_category_elements.get(nodeName)!.amount_of_repeats - 1;
                            }
                        }
                        else {
                            this.not_saved_category_elements.get(nodeName)!.amount_of_repeats = this.not_saved_category_elements.get(nodeName)!.amount_of_repeats - 1;
                        }
                        //
                        const new_nodes_id: string[] = this.selectedEntitiesNodes.get(entity_two)?.nodes_id.filter((id: string) => id !== node_id_two)!;
                        console.debug(entity_two);
                        console.debug(this.selectedEntitiesNodes.get(entity_two));
                        console.debug(this.selectedEntitiesNodes);
                        console.debug(this.not_saved_category_elements);
                        this.selectedEntitiesNodes.get(entity_two)!.nodes_id = new_nodes_id;
                        this.graphNodesById.delete(node_id_two);
                        this.graphNodesByEntities.get(entity_two)?.delete(node_id_two);
                        if (this.legend.get(entity_two)?.visibility) {
                            // ---
                            this.changeOverviewDataAfterNodeRemoving(entity_two, node_id_two);
                            // ---
                            const node: INode = this.graphVisibleINodesById.get(node_id_two)!;
                            this.graphVisibleINodesById.delete(node_id_two);
                            this.graphVisibleNodesByEntities.get(entity_two)?.delete(node_id_two);
                            this.graph.remove(node);
                        }
                        else {
                            this.notVisibleNodesByEntities.get(entity_two)?.delete(node_id_two);
                        }
                        new_checking_nodes.forEach((id: string) => {
                            checking_nodes_one.add(id);
                        });
                    }
                }
                if (!need_to_save_nodes) {
                    nodes_to_remove.forEach((node_id_three: string) => {
                        const entity_three: string = this.tableNodesDataById.get(node_id_three).node_cluster_category;
                        this.graphNodesById.delete(node_id_three);
                        this.graphNodesByEntities.get(entity_three)?.delete(node_id_three);
                        const new_nodes_id: string[] = this.selectedEntitiesNodes.get(entity_three)?.nodes_id.filter((id: string) => id !== node_id_three)!;
                        this.selectedEntitiesNodes.get(entity_three)!.nodes_id = new_nodes_id;
                        if (this.legend.get(entity_three)?.visibility) {
                            // ---
                            this.changeOverviewDataAfterNodeRemoving(entity_three, node_id_three);
                            // ---
                            this.graph.remove(this.graphVisibleINodesById.get(node_id_three)!);
                            this.graphVisibleINodesById.delete(node_id_three);
                            this.graphVisibleNodesByEntities.get(entity_three)?.delete(node_id_three);
                        }
                        else {
                            this.notVisibleNodesByEntities.get(entity_three)?.delete(node_id_three);
                        }
                    });
                }
            }
        });
    };

    public changeGraphLabels (entity_name: string | null, column_label: string | null) {
        if (entity_name !== null) {
            this.entitiesLabels.set(entity_name, column_label);
        }
        this.graph.labels.forEach((label: ILabel) => {
            const label_entity: string = label.owner?.tag.entity;
            if (label_entity === entity_name) {
                if (column_label === null) {
                    const newLabel: string = '';
                    this.graph.setLabelText(label, newLabel);
                } else if (column_label === 'node_id') {
                    const newLabel: string = label.owner?.tag.id;
                    this.graph.setLabelText(label, newLabel);
                } else if (column_label === 'node_label') {
                    const newLabel: string = label.owner?.tag.name;
                    this.graph.setLabelText(label, newLabel);
                }
                else {
                    const properties: {propertyName: string; data: any;}[] = label.owner?.tag.properties;
                    let newLabel: any = '';
                    properties.forEach((property: {propertyName: string; data: any;}) => {
                        const columnName: string = column_label;
                        if (property.propertyName === columnName) {
                            newLabel = property.data.toString();
                        }
                    });
                    this.graph.setLabelText(label, newLabel);
                }
            }
        });
    };

    public setEntityColumnLabel (entity_name: string | null, column_label: string | null) {
        if (entity_name !== null) {
            this.entitiesLabels.set(entity_name, column_label);
        }
    };

    public getEntitiesLabels (): Map<string, string | null> {
        return this.entitiesLabels;
    };

    public onLayoutTypeChanged (layoutType: ELayoutTypes): void {
        if (this.layoutType !== layoutType) {
            if (layoutType === ELayoutTypes.HIERARCHICAL) {
                this.setHierarchicalLayout();
            }
            else if (layoutType === ELayoutTypes.ORGANIC) {
                this.setOrganicLayout();
            }
            this.layoutType = layoutType;
        }
    };

    public setSelectedLayout (): void {
        if (this.layoutType === ELayoutTypes.HIERARCHICAL) {
            this.setHierarchicalLayout();
        }
        else if (this.layoutType === ELayoutTypes.ORGANIC) {
            this.setOrganicLayout();
        }
    };

    public setHierarchicalLayout =() => {
        let layout = new HierarchicLayout();
        let newDistance = 20;
        layout.minimumLayerDistance = newDistance;
        this.graphComponent.morphLayout(layout, '1s');
    };

    public setOrganicLayout = () => {
        let layout = new OrganicLayout();
        let newDistance = 20;
        layout.minimumNodeDistance = newDistance;
        this.graphComponent.morphLayout(layout, '1s');
    };

    public selectThisGraph () {
        this.graphComponent.graph = this.graph;
        this.updateOverviewTabCharts([this.numberOfObjectsChart!, this.numberOfRelationsChart!]);
        this.setSelectedLayout();
    };

    // public onLegendFilterEntityVisibilityChanged (changedEntityData: {entity_name: string; visibility: boolean;}) {
    //     if (changedEntityData.visibility) {
    //         this.notVisibleNodesByEntities.get(changedEntityData.entity_name)!.forEach((node_id: number) => {
    //             this.addNode(node_id);
    //         });
    //         this.notVisibleNodesByEntities.set(changedEntityData.entity_name, new Set());
    //         this.setSelectedLayout();
    //     }
    //     else {
    //         this.graphVisibleNodesByEntities.get(changedEntityData.entity_name)?.forEach((node_id: number) => {
    //             const node: INode = this.graphVisibleINodesById.get(node_id)!;
    //             this.graphVisibleINodesById.delete(node_id);
    //             this.graph.remove(node);
    //             // ---
    //             this.changeOverviewDataAfterNodeRemoving(changedEntityData.entity_name, node_id);
    //             // ---
    //         });
    //         this.notVisibleNodesByEntities.set(changedEntityData.entity_name, this.graphVisibleNodesByEntities.get(changedEntityData.entity_name)!);
    //         this.graphVisibleNodesByEntities.set(changedEntityData.entity_name, new Set());
    //     }
    // };

    /**
     * Just return {@link ShapeNodeStyle}
     */
    private nodeStyleProvider = (entity_name: string): ShapeNodeStyle => {
        return this.svgNodesStyles.get(entity_name)!;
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

    private createWebGLShapeNodeStyle (entity_color: string): WebGL2ShapeNodeStyle {
        return new WebGL2ShapeNodeStyle({
            
        });
    };

    private initializeWebGLNodesStyles () {
        this.entities_data.every_entity_data.forEach((entityData: IEntityData) => {
            this.webGL2NodesStyles.set(entityData.entity_name, this.createWebGLShapeNodeStyle(entityData.entity_color));
        });
    };

    // /**
    //  * Just return {@link INodeStyle}
    //  */
    // nodeStyleProvider = (node: INode, graph: IGraph): ShapeNodeStyle => {
    //     const styleType: number = node.tag.style_type;
    //     return this.svgNodeStyles[0];
    // };

    // /**
    //  * Just return {@link IEdgeStyle}
    //  */
    // edgeStyleProvider = (edge: IEdge): IEdgeStyle => {
    //     return this.graph.edgeDefaults.getStyleInstance()
    // };

    public getGraphType (): EGraphType {
        return this.graphType;
    };

    public getEntitiesData (): Map<string, IEntityData> {
        return this.entities_data.every_entity_data;
    };

    public getEntitiesNames (): string[] {
        return this.entities_data.entitie_names;
    };

    public getLegend (): Map<string, {level_type: EEntityLevelType;  visibility: boolean;}> {
        return this.legend;
    };

    public getNodesSchemes (): Map<string, Set<string>> {
        return this.nodesSchemes;
    };

    public getNotVisibleNodesByEntities (): Map<string, Set<string>> {
        return this.notVisibleNodesByEntities;
    };

    public getGraphVisibleNodesByEntities (): Map<string, Set<string>> {
        return this.graphVisibleNodesByEntities;
    };

    public getGraphINodesById (): Set<string> {
        return this.graphNodesById;
    };

    public getRepititiveNodesFromNodesSchemes (): Map<string, number> {
        return this.repititiveNodesFromNodesSchemes;
    };

    public getSelectedEntitiesNodes (): Map<string, {entity_name: string; nodes_id: string[];}> {
        return this.selectedEntitiesNodes;
    };

    public getMainEntity (): string | null {
        return this.mainEntity;
    };

    public getSelectedEntity (): string {
        return this.selectedEntity;
    };

    public setSelectedEntity (selectedEntity: string): void {
        this.selectedEntity = selectedEntity;
    };

    public getTableNodesDataById (): Map<string, any> {
        return this.tableNodesDataById;
    };

    public getSelectedCategory (): string | null {
        return this.selected_category;
    };

    public setSelectedCategory (selected_category: string | null): void {
        this.selected_category = selected_category;
    }

    public getGraphName (): string {
        return this.graph_name;
    };

    public getNotSavedCategoryElements (): Map<string, {node_label: string, node_id: string, amount_of_repeats: number, is_save_in_categoty: boolean}> {
        return this.not_saved_category_elements;
    };

    public getSelectedCategoryNames (): string[] {
        return this.selected_category_names;
    };

    public setSelectedCategoryNames (selected_category_names: string[]): void {
        this.selected_category_names = selected_category_names;
    }

    public setGraphComponent (graphComponent: GraphComponent): void {
        this.graphComponent = graphComponent;
    };

    public getGraph (): IGraph {
        return this.graph;
    };

};