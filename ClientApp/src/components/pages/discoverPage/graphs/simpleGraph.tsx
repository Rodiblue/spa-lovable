import { DefaultGraph, GraphComponent, HierarchicLayout, IEdge, IGraph, ILabel, INode, OrganicLayout, Rect, ShapeNodeStyle,
    WebGL2ShapeNodeStyle } from "yfiles";
import { NodeObject } from "../../../models/product-miner/nodeObject";
import { CustomEdgeStyle } from "../../product-miner/test/custom-edge-style";
import CustomeGraph from "./customeGraph";
import { EEntityLevelType, EGraphType, ELayoutTypes, IEntityData } from "./primalGraph";

export default class SimpleGraph extends CustomeGraph {

    private tableNodesDataById: Map<string, any>;
    private tableEdgesDataById: Map<string, Map<string, any>>;
    private tableEdgesData: any[];
    private entities_data: {entitie_names: string[], every_entity_data: Map<string, IEntityData>};
    private graphComponent: GraphComponent;

    private graph: IGraph;
    private graphType: EGraphType;
    private legend: Map<string, {visibility: boolean;}>;
    private entitiesLabels: Map<string, string | null>;
    private layoutType: ELayoutTypes;
    private updateOverviewTabCharts: ((overview_tab_charts: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}[]) => void);

    private notVisibleNodesByEntities: Map<string, Set<string>>;
    private graphVisibleNodesByEntities: Map<string, Set<string>>;
    private graphVisibleINodesById: Map<string, INode>;
    private graphNodesById: Set<string>;
    private graphNodesByEntities: Map<string, Set<string>>;
    private selectedEntitiesNodes: Map<string, {entity_name: string; nodes_id: string[];}>;
    private selectedEntity: string | null;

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
        updateOverviewTabCharts: ((overview_tab_charts: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}[]) => void)
    ) {
        super(overviewCharts);
        this.tableNodesDataById = tableNodesDataById;
        this.tableEdgesDataById = tableEdgesDataById;
        this.tableEdgesData = tableEdgesData;
        this.entities_data = entities_data;
        this.graphComponent = graphComponent;
        
        this.graph = new DefaultGraph({tag: {name: 'simple'}});
        this.graphType = EGraphType.SIMPLE;
        this.legend = new Map<string, {visibility: boolean;}>();
        this.entitiesLabels = new Map<string, string | null>();
        this.layoutType = ELayoutTypes.ORGANIC;
        this.updateOverviewTabCharts = updateOverviewTabCharts;

        this.notVisibleNodesByEntities = new Map();
        this.graphVisibleNodesByEntities = new Map();
        this.graphVisibleINodesById = new Map();
        this.graphNodesById = new Set();
        this.graphNodesByEntities = new Map<string, Set<string>>();
        this.selectedEntitiesNodes = new Map();
        this.selectedEntity = null;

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
        this.entities_data.every_entity_data.forEach((entityData: {entity_name: string; entity_color: string}) => {
            this.legend.set(entityData.entity_name, {visibility: true});
            this.entitiesLabels.set(entityData.entity_name, null);

            this.notVisibleNodesByEntities.set(entityData.entity_name, new Set());
            this.graphVisibleNodesByEntities.set(entityData.entity_name, new Set());
            this.selectedEntitiesNodes.set(entityData.entity_name, {entity_name: entityData.entity_name, nodes_id: []});
        
            dataForObjectsChart.push({axisX: entityData.entity_name, axisY: 0});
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
        // ---
        this.numberOfObjectsChart = {chartName: 'Number of objects', dataForChart: dataForObjectsChart, totalCount: 0};
        this.numberOfRelationsChart = {chartName: 'Number of relations', dataForChart: dataForRelationsChart, totalCount: 0};
        this.updateOverviewTabCharts([this.numberOfObjectsChart, this.numberOfRelationsChart]);
    };

    private changeOverviewDataAfterNodeRemoving = (node_entity: string, node_id: string) => {
        this.numberOfObjectsChart!.totalCount = this.numberOfObjectsChart?.totalCount! - 1;
        this.numberOfObjectsChart!.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
            if (data.axisX === node_entity) {
                data.axisY = data.axisY - 1;
            }
        });
        console.log('Start');
        console.log(this.graphVisibleINodesById.get(node_id));
        let i = this.graphVisibleINodesById.get(node_id);
        console.log(this.graph.edgesAt(i as INode));
        this.graph.edgesAt(this.graphVisibleINodesById.get(node_id) as INode).forEach((edge: IEdge) => {
            let sourceNode: INode = this.graphVisibleINodesById.get(node_id)!;
            let targetNode: INode | undefined = undefined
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
            this.updateOverviewTabCharts([this.numberOfObjectsChart!, this.numberOfRelationsChart!]);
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
        this.legend.set(entity_name, {visibility: visibility});
        this.setSelectedLayout();
    };

    // private clearGraph (): void {
    //     this.graph.clear();
    // };

    private addNode (node_id: string, type: boolean = true): void {
        const nodeData: any = this.tableNodesDataById.get(node_id);
        const nodeName: string = nodeData.node_label;
        const nodeEntity: string = nodeData.node_cluster_category;
        const properties: {propertyName: string; data: any;}[] = [];
        // --- Number of Objects
        this.numberOfObjectsChart!.totalCount = this.numberOfObjectsChart!.totalCount + 1;
        this.numberOfObjectsChart!.dataForChart.forEach((chart_data: {axisX: string; axisY: number;}) => {
            if (chart_data.axisX === nodeEntity) {
                chart_data.axisY = chart_data.axisY + 1;
            }
        });
        // ---
        Object.keys(nodeData).forEach((columnName: string) => {
            if (columnName.startsWith('property', 0) && nodeData[`${columnName}`] !== null &&  nodeData[`${columnName}`] !== undefined) {
                const propertyName: string | undefined = columnName.split('_').pop();
                if (propertyName !== undefined) {
                    properties.push({propertyName: propertyName, data: nodeData[`${columnName}`]});
                }
            }
        });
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
        // -------------------------------------------------
        this.graphVisibleINodesById.set(node_id, node);
        this.graphVisibleNodesByEntities.get(nodeEntity)!.add(node_id);
        if (type) {
            this.graphNodesById.add(node_id);
            this.graphNodesByEntities.get(nodeEntity)?.add(node_id);
            this.selectedEntitiesNodes.get(nodeEntity)?.nodes_id.push(node_id);
        }
        // -------------------------------------------------
        this.tableEdgesDataById.get(node_id)!.forEach((edgeData: any, relative_node_id: string) => {
            if (this.graphVisibleINodesById.has(relative_node_id)) {
                const startNode: INode = this.graphVisibleINodesById.get(node_id)!;
                const endNode: INode = this.graphVisibleINodesById.get(relative_node_id)!;
                // --- Number of Relations
                this.numberOfRelationsChart?.dataForChart.forEach((data: {axisX: string; axisY: number;}) => {
                    const entity_names: string[] = data.axisX.split('-');
                    if ((entity_names[0] === startNode.tag.entity && entity_names[1] === endNode?.tag.entity)
                        || entity_names[1] === startNode?.tag.entity && entity_names[0] === endNode?.tag.entity) {
                            data.axisY = data.axisY + 1;
                            this.numberOfRelationsChart!.totalCount = this.numberOfRelationsChart!.totalCount + 1;
                    }
                });
                // ---
                this.graph.createEdge(startNode, endNode, new CustomEdgeStyle(5));
                // const graphModelManager = this.graphComponent.graphModelManager as WebGL2GraphModelManager;
                // graphModelManager.setStyle(edge, this.webGL2EdgeStyle);
            }
        });
    };

    public addNodes (nodes_id: string[]): void {
        console.log(this.entities_data.every_entity_data)
        nodes_id.forEach((node_id: string) => {
            //const entity_name: string = this.tableNodesDataById.get(node_id).node_cluster_category;
            this.addNode(node_id);
        });
        this.updateOverviewTabCharts([this.numberOfObjectsChart!, this.numberOfRelationsChart!]);
        this.setSelectedLayout();
    };

    public removeNodes (nodes_id: string[]): void {
        nodes_id.forEach((node_id: string) => {
            const entity_name: string = this.tableNodesDataById.get(node_id).node_cluster_category;
            this.graphNodesById.delete(node_id);
            this.graphNodesByEntities.get(entity_name)?.add(node_id);
            const new_nodes_id: string[] = this.selectedEntitiesNodes.get(entity_name)?.nodes_id.filter((id: string) => id !== node_id)!;
            this.selectedEntitiesNodes.get(entity_name)!.nodes_id = new_nodes_id;
            if (this.legend.get(entity_name)?.visibility) {
                // ---
                this.changeOverviewDataAfterNodeRemoving(entity_name, node_id);
                // ---
                this.graph.remove(this.graphVisibleINodesById.get(node_id)!);
                this.graphVisibleINodesById.delete(node_id);
                this.graphVisibleNodesByEntities.get(entity_name)?.delete(node_id);
            }
            else {
                this.notVisibleNodesByEntities.get(entity_name)?.delete(node_id);
            }
        });
    };

    public changeGraphLabels (entity_name: string | null, column_label: string | null) {
        if (entity_name !== null) {
            this.entitiesLabels.set(entity_name, column_label);
        }
        this.graph.labels.forEach((label: ILabel) => {
            const label_entity: string = label.owner?.tag.entity;
            console.log(column_label)
            if (label_entity === entity_name) {
                if (column_label === null) {
                    const newLabel: string = '';
                    this.graph.setLabelText(label, newLabel);
                } else if (column_label === 'node_id') {
                    const newLabel: string = label.owner?.tag.id;
                    this.graph.setLabelText(label, newLabel);
                } else if (column_label === 'label') {
                    console.log(column_label)
                    const newLabel: string = label.owner?.tag.name;
                    this.graph.setLabelText(label, newLabel);
                }
                else {
                    const properties: {propertyName: string; data: any;}[] = label.owner?.tag.properties;
                    let newLabel: any = '';
                    // let new_column_label_mas: string[] = column_label.split('_');
                    // let new_column_label: string = new_column_label_mas[new_column_label_mas.length - 1];
                    properties.forEach((property: {propertyName: string; data: any;}) => {
                        const columnName: string = column_label;
                        console.log(property.propertyName);
                        console.log(columnName);
                        if (property.propertyName === columnName) {
                            newLabel = property.data.toString();
                        }
                    });
                    this.graph.setLabelText(label, newLabel);
                }
            }
        });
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

    public getEntitiesNames (): string[] {
        return this.entities_data.entitie_names;
    };

    public getLegend (): Map<string, {level_type: EEntityLevelType;  visibility: boolean;}> | Map<string, {visibility: boolean;}> {
        return this.legend;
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

    public getSelectedEntitiesNodes (): Map<string, {entity_name: string; nodes_id: string[];}> {
        return this.selectedEntitiesNodes;
    };

    public getSelectedEntity (): string | null {
        return this.selectedEntity;
    };

    public setSelectedEntity (selectedEntity: string | null): void {
        this.selectedEntity = selectedEntity;
    };

    public getEntitiesLabels (): Map<string, string | null> {
        return this.entitiesLabels;
    };

    public setGraphComponent (graphComponent: GraphComponent): void {
        this.graphComponent = graphComponent;
    };

    public getGraph (): IGraph {
        return this.graph;
    };
}