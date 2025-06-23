import { DefaultGraph, DefaultLabelStyle, GraphComponent, HierarchicLayout, IEdge, IGraph, INode, InteriorLabelModel, OrganicLayout, Rect, ShapeNodeStyle, WebGL2ShapeNodeStyle } from "yfiles";
import { NodeObject } from "../../../models/product-miner/nodeObject";
import { CustomEdgeStyle } from "../../product-miner/test/custom-edge-style";
import CustomeGraph from "./customeGraph";
import { EEntityLevelType, EGraphType, ELayoutTypes, IEntityData } from "./primalGraph";

export default class SchemeGraph extends CustomeGraph {
    
    private tableNodesDataById: Map<string, any>;
    private tableEdgesData: any[];
    private entities_data: {entitie_names: string[], every_entity_data: Map<string, IEntityData>};
    private graphComponent: GraphComponent;

    private graph: IGraph;
    private graphType: EGraphType;
    private legend: Map<string, {visibility: boolean;}>;
    private layoutType: ELayoutTypes;
    private updateOverviewTabCharts: ((overview_tab_charts: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}[]) => void);

    private graphNodesById: Set<string>;
    private graphNodesByEntities: Map<string, Set<string>>;
    private graphEdgesData: {node_one_entity: string; node_two_entity: string; width: number;}[];

    /**
     * Node styles used in WebGL2 rendering
     */
    private webGL2NodesStyles: Map<string, WebGL2ShapeNodeStyle>;
    // private webGL2EdgeStyle: WebGL2PolylineEdgeStyle;
    /**
     * Node styles used in SVG rendering
     */
    private svgNodesStyles: Map<string, ShapeNodeStyle>;
    private maxNodeSize: number;
    private minNodeSize: number;
    private maxEdgeWidth: number= 1000000;
    private minEdgeWidth: number = 0;
    constructor (
        tableNodesDataById: Map<string, any>,
        tableEdgesData: any[],
        entities_data: {entitie_names: string[], every_entity_data: Map<string, IEntityData>},
        graphComponent: GraphComponent,
        overviewCharts: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}[],
        updateOverviewTabCharts: ((overview_tab_charts: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}[]) => void)
    ) {
        super(overviewCharts);
        this.tableNodesDataById = tableNodesDataById;
        this.tableEdgesData = tableEdgesData;
        this.entities_data = entities_data;
        this.graphComponent = graphComponent;
        
        this.graph = new DefaultGraph({tag: {name: 'scheme'}});
        this.graphType = EGraphType.SCHEME;
        this.legend = new Map<string, {visibility: boolean;}>();
        this.layoutType = ELayoutTypes.HIERARCHICAL;
        this.updateOverviewTabCharts = updateOverviewTabCharts;

        this.graphNodesById = new Set();
        this.graphNodesByEntities = new Map<string, Set<string>>();
        this.graphEdgesData = [];

        this.webGL2NodesStyles = new Map();
        this.svgNodesStyles = new Map();
        // this.webGL2EdgeStyle = new WebGL2PolylineEdgeStyle({ targetArrow: WebGL2ArrowType.NONE });
        this.maxNodeSize = 0;
        this.minNodeSize = 1000000;
        this.maxEdgeWidth = 0;
        this.minEdgeWidth = 1000000;

        this.initializeNodesStyles();
        this.initializeWebGLNodesStyles();
        this.initGraphData();
        this.initGraph();
    }

    private initGraphData () {
        this.entities_data.every_entity_data.forEach((entityData: IEntityData) => {
            this.legend.set(entityData.entity_name, {visibility: true});
            if (this.maxNodeSize < entityData.nodes_id.length) {
                this.maxNodeSize = entityData.nodes_id.length;
            }
            if (this.minNodeSize > entityData.nodes_id.length) {
                this.minNodeSize = entityData.nodes_id.length;
            }
        });
        const graphEdgesData: {node_one_entity: string; node_two_entity: string; width: number;}[] = [];
        this.tableEdgesData.forEach((edge: any, edgeIndex: number) => {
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
                        graphEdgesData[i].width++;
                        counter = 1;
                        break;
                    }
                }
                if (counter === 0) {
                    if (oneEntity !== null && twoEntity !== null) {
                        graphEdgesData.push({node_one_entity: oneEntity, node_two_entity: twoEntity, width: 1});
                    }
                }
            }
            else {
                if (oneEntity !== null && twoEntity !== null) {
                    graphEdgesData.push({node_one_entity: oneEntity, node_two_entity: twoEntity, width: 1});
                }
            }
        });
        const dataForRelationsChart: {axisX: string; axisY: number;}[] = [];
        graphEdgesData.forEach((edgeData: {node_one_entity: string; node_two_entity: string; width: number;}) => {
            if (this.maxEdgeWidth < edgeData.width) {
                this.maxEdgeWidth = edgeData.width;
            }
            if (this.minEdgeWidth > edgeData.width) {
                this.minEdgeWidth = edgeData.width;
            }
            dataForRelationsChart.push({axisX: `${edgeData.node_one_entity}-${edgeData.node_two_entity}`, axisY: 1});
        });
        console.log(graphEdgesData);
        this.graphEdgesData = graphEdgesData;
        this.numberOfRelationsChart = {chartName: 'Number of relations', dataForChart: dataForRelationsChart, totalCount: graphEdgesData.length}
    };

    private initGraph () {
        const dataForObjectsChart: {axisX: string; axisY: number;}[] = [];
        const dataForRelationsChart: {axisX: string; axisY: number;}[] = [];
        //let relationsTotalCount: number = 0;
        let objectsTotalCount: number = 0;
        this.overviewCharts.forEach((chart_data: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}) => {
            if (chart_data.chartName === 'Number of relations') {
                chart_data.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
                    dataForRelationsChart.push({axisX: data.axisX, axisY: 0});
                })
            }
        });
        let counter: number = 0;
        this.entities_data.every_entity_data.forEach((entity_data: IEntityData) => {
            let nodeSize: number = 100 + 200 * ((entity_data.nodes_id.length - this.minNodeSize) / (this.maxNodeSize - this.minNodeSize));
            const nodeName: string = entity_data.entity_name;
            const nodeEntity: string = entity_data.entity_name;
            const properties: {propertyName: string; data: any;}[] = [];
            const nodeTag = new NodeObject(`${counter}`, nodeName, '', nodeEntity, properties);
            const nodeStyle: ShapeNodeStyle = this.nodeStyleProvider(nodeEntity);
            const node = this.graph.createNode(new Rect(200, 200, nodeSize, nodeSize), nodeStyle);
            this.graphNodesById.add(`${counter}`);
            this.graphNodesByEntities.set(nodeEntity, new Set<string>([`${counter}`]));
            counter++;
            node.tag = nodeTag;
            this.graph.addLabel(node, `${nodeEntity}
${entity_data.nodes_id.length}`, InteriorLabelModel.CENTER, new DefaultLabelStyle({textSize: 20, textFill: '#333333', verticalTextAlignment: 'center', horizontalTextAlignment: 'center'}));

            dataForObjectsChart.push({axisX: entity_data.entity_name, axisY: 1});
            objectsTotalCount++;
        });
        console.log(this.graphNodesById);
        console.log(this.graphNodesByEntities);
        this.graphEdgesData.forEach((edgeData: {node_one_entity: string; node_two_entity: string; width: number;}) => {
            let oneNode: INode | null = null;
            let twoNode: INode | null = null;
            let edgeWidth = 2 + 8 * ((edgeData.width - this.minEdgeWidth) / (this.maxEdgeWidth - this.minEdgeWidth));
            this.graph.nodes.forEach((node: INode) => {
                if (node.tag.entity === edgeData.node_one_entity) {
                    oneNode = node;
                }
                if (node.tag.entity === edgeData.node_two_entity) {
                    twoNode = node;
                }
            });
            if (oneNode !== null && twoNode !== null) {
                console.log('----------');
                console.log(oneNode);
                console.log(twoNode);
                dataForRelationsChart.forEach((data: {axisX: string; axisY: number;}) => {
                    const entity_names: string[] = data.axisX.split('-');
                    if ((entity_names[0] === oneNode?.tag.entity && entity_names[1] === twoNode?.tag.entity)
                        || entity_names[1] === oneNode?.tag.entity && entity_names[0] === twoNode?.tag.entity) {
                            data.axisY = data.axisY + 1;
                            //relationsTotalCount++;
                    }
                });
                this.graph.createEdge(oneNode, twoNode, new CustomEdgeStyle(edgeWidth));
            }
        });
        // ---
        this.numberOfObjectsChart = {chartName: 'Number of objects', dataForChart: dataForObjectsChart, totalCount: objectsTotalCount};
        //this.numberOfRelationsChart = {chartName: 'Number of relations', dataForChart: dataForRelationsChart, totalCount: relationsTotalCount};
        this.updateOverviewTabCharts([this.numberOfObjectsChart, this.numberOfRelationsChart!]);
    };

    public onEntityVisibilityChanged (entity_name: string, visibility: boolean): void {
        if (visibility) {
            const entity_data: IEntityData = this.entities_data.every_entity_data.get(entity_name)!;
            let nodeSize: number = 100 + 200 * ((entity_data.nodes_id.length - this.minNodeSize) / (this.maxNodeSize - this.minNodeSize));
            const nodeName: string = entity_data.entity_name;
            const nodeEntity: string = entity_data.entity_name;
            const properties: {propertyName: string; data: any;}[] = [];
            const nodeTag = new NodeObject('', nodeName, '', nodeEntity, properties);
            const nodeStyle: ShapeNodeStyle = this.nodeStyleProvider(nodeEntity);
            const node = this.graph.createNode(new Rect(200, 200, nodeSize, nodeSize), nodeStyle);
            node.tag = nodeTag;
            this.graph.addLabel(node, `${nodeEntity}
${entity_data.nodes_id.length}`, InteriorLabelModel.CENTER, new DefaultLabelStyle({textSize: 20, textFill: '#333333', verticalTextAlignment: 'center', horizontalTextAlignment: 'center'}));
            this.graphEdgesData.forEach((edgeData: {node_one_entity: string; node_two_entity: string; width: number;}) => {
                let oneNode: INode | null = null;
                let twoNode: INode | null = null;
                let edgeWidth = 2 + 8 * ((edgeData.width - this.minEdgeWidth) / (this.maxEdgeWidth - this.minEdgeWidth));
                if (node.tag.entity === edgeData.node_one_entity) {
                    oneNode = node;
                    this.graph.nodes.forEach((nodeTwo: INode) => {
                        if (edgeData.node_two_entity === nodeTwo.tag.entity) {
                            twoNode = nodeTwo;
                        }
                    });
                }
                if (node.tag.entity === edgeData.node_two_entity) {
                    twoNode = node;
                    this.graph.nodes.forEach((nodeTwo: INode) => {
                        if (edgeData.node_one_entity === nodeTwo.tag.entity) {
                            oneNode = nodeTwo;
                        }
                    });
                }
                if (oneNode !== null && twoNode !== null) {
                    this.graph.createEdge(oneNode, twoNode, new CustomEdgeStyle(edgeWidth));
                }
            });
            this.numberOfObjectsChart!.totalCount = this.numberOfObjectsChart?.totalCount! + 1;
            this.numberOfObjectsChart!.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
                console.log('------');
                console.log(data.axisX);
                console.log(entity_name);
                if (data.axisX === entity_name) {
                    data.axisY = data.axisY + 1;
                }
            });
            this.numberOfRelationsChart?.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
                const entity_names: string[] = data.axisX.split('-');
                if (entity_names[0] === entity_name || entity_names[1] === entity_name) {
                        data.axisY = data.axisY + 1;
                        this.numberOfRelationsChart!.totalCount = this.numberOfRelationsChart!.totalCount + 1;
                }
            });
            // this.graph.nodes.forEach((nodeTwo: INode) => {
            //     if (nodeTwo.tag.entity !== entity_name) {

            //     }
            // });
        }
        else {
            let nodeToRemove: INode | undefined = undefined;
            this.graph.nodes.forEach((node: INode) => {
                if (node.tag.entity === entity_name) {
                    nodeToRemove = node;
                }
            });
            if (nodeToRemove !== undefined) {
                this.numberOfObjectsChart!.totalCount = this.numberOfObjectsChart?.totalCount! - 1;
                this.numberOfObjectsChart!.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
                    console.log('------');
                    console.log(data.axisX);
                    console.log(nodeToRemove?.tag.entity);
                    if (data.axisX === nodeToRemove?.tag.entity) {
                        data.axisY = data.axisY - 1;
                    }
                });
                this.graph.edgesAt(nodeToRemove).forEach((edge: IEdge) => {
                    let sourceNode: INode = nodeToRemove!;
                    let targetNode: INode | undefined = undefined
                    if (edge.sourceNode !== nodeToRemove) {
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
                this.graph.remove(nodeToRemove);
            }
        }
        this.legend.set(entity_name, {visibility: visibility});
        this.setSelectedLayout();
        console.log(this.numberOfObjectsChart);
        console.log(this.numberOfRelationsChart);
        this.updateOverviewTabCharts([this.numberOfObjectsChart!, this.numberOfRelationsChart!]);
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

    setHierarchicalLayout =() => {
        let layout = new HierarchicLayout();
        let newDistance = 20;
        layout.minimumLayerDistance = newDistance;
        this.graphComponent.morphLayout(layout, '1s');
    };

    setOrganicLayout = () => {
        let layout = new OrganicLayout();
        let newDistance = 20;
        layout.minimumNodeDistance = newDistance;
        this.graphComponent.morphLayout(layout, '1s');
    };

    public onLegendFilterEntityVisibilityChanged (changedEntityData: {entity_name: string; visibility: boolean;}) {
        // if (changedEntityData.visibility) {
        //     this.notVisibleNodesByEntities.get(changedEntityData.entity_name)!.forEach((node_id: number) => {
        //         this.addNode(node_id);
        //     });
        //     this.notVisibleNodesByEntities.set(changedEntityData.entity_name, new Set());
        //     this.setSelectedLayout();
        // }
        // else {
        //     this.graphVisibleNodesByEntities.get(changedEntityData.entity_name)?.forEach((node_id: number) => {
        //         const node: INode = this.graphVisibleINodesById.get(node_id)!;
        //         this.graphVisibleINodesById.delete(node_id);
        //         this.graph.remove(node);
        //     });
        //     this.notVisibleNodesByEntities.set(changedEntityData.entity_name, this.graphVisibleNodesByEntities.get(changedEntityData.entity_name)!);
        //     this.graphVisibleNodesByEntities.set(changedEntityData.entity_name, new Set());
        // }
    };

    public selectThisGraph () {
        this.graphComponent.graph = this.graph;
        this.updateOverviewTabCharts([this.numberOfObjectsChart!, this.numberOfRelationsChart!]);
        this.setSelectedLayout();
    };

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

    public getLegend (): Map<string, {level_type: EEntityLevelType;  visibility: boolean;}> | Map<string, {visibility: boolean;}> {
        return this.legend;
    };

    public getGraphINodesById (): Set<string> {
        return this.graphNodesById;
    };

    public getGraphNodesByEntities (): Map<string, Set<string>> {
        return this.graphNodesByEntities;
    };

    public setGraphComponent (graphComponent: GraphComponent): void {
        this.graphComponent = graphComponent;
    };

    public getGraph (): IGraph {
        return this.graph;
    };
};