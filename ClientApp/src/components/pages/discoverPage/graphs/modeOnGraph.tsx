import { DefaultGraph, DefaultLabelStyle, ExteriorLabelModel, ExteriorLabelModelPosition, GraphComponent, ICommand, IGraph, ILabel, INode, Rect, ShapeNodeStyle, Size, WebGL2ShapeNodeStyle } from "yfiles";
import { ICsFunction, NodeObject } from "../../../models";
import ParentGraph, { EGraphType, ELayoutTypes, IEntityData, IGraphEntityInfo, IOverviewChartsData } from "./parentGraph";
import { CustomEdgeStyle } from "../../product-miner/test/custom-edge-style";
import { IDecisionPoolObject } from "../../../redux/reducers/decisionPool.reducer";

export default class ModeOnGraph extends ParentGraph {

    private mainEntity: string;
    private selectedEntity: string;
    private selected_category: string;
    private category_list: Set<string>;
    //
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
     * @param key node_id
     * @param value number of copies in schemes
     */
    private repititiveNodesFromNodesSchemesById: Map<string, number>;
    /**
     * @param key main entity node_id
     * @param value = Map<key = node_id, value = {@link INodeInfo}>
     */
    private nodesSchemesById: Map<string, Set<string>>;
    /**
     * Max amount of nodes which can be in graph
     */
    private graph_nodes_limit: number;
    // /**
    //  * @param key entity name
    //  * @param value = {selected_nodes_table: {@link any[]}, nodes_to_select_table: {@link any[]}, nodes_info_by_id: Map<key = node_id, value = {@link INodeInfo}>}
    //  */
    // private graph_nodes_info_by_entities: Map<string, IGraphEntityInfo>;

    private decision_pool_data: IDecisionPoolObject[];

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

        decision_pool_data: IDecisionPoolObject[],

        updateGraphNodesInfoByEntities: (graph_nodes_info_by_entities: Map<string, IGraphEntityInfo>) => void,
        updateLayoutType: (layoutType: ELayoutTypes) => void,
    ) {
        super(
            EGraphType.MODE_ON,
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

        this.graph = new DefaultGraph({tag: {name: 'modeOn'}});
        this.graph.undoEngineEnabled = true;
        if (this.graph.undoEngine) {
            this.graph.undoEngine.clear();
        }
        // this.graphType = EGraphType.MODE_ON;
        this.updateGraphNodesInfoByEntities = updateGraphNodesInfoByEntities;
        //
        this.decision_pool_data = decision_pool_data;
        //
        this.mainEntity = this.entities_data.entitie_names[0];
        this.selectedEntity = this.entities_data.entitie_names[0];
        this.selected_category = '';
        this.category_list = new Set();
        //
        this.repititiveNodesFromNodesSchemesById = new Map();
        this.nodesSchemesById = new Map();
        this.graph_nodes_limit = 10000;
        this.graph_entities_labels = new Map();
        this.entities_data.entitie_names.forEach((entity_name: string) => {
            this.graph_entities_labels.set(entity_name, 'node_label');
        });
        decision_pool_data.forEach((data: IDecisionPoolObject) => {
            // const basket_id_mas: string[] = data.basket_id.split('   ');
            // if (basket_id_mas[0] === this.graph_function.id) {
            //     if (data.source === 'discover') {
            //         this.category_list.add(data.category);
            //     }
            // }
            this.category_list.add(data.category);
        });

        this.webGL2NodesStyles = new Map();
        this.svgNodesStyles = new Map();
        
        this.initializeNodesStyles();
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

    /**
     * Sets default styles for nodes and labels
     */
    async initializeStyleDefaults(graph: IGraph) {
    
      graph.nodeDefaults.size = new Size(50, 50);
    
      graph.nodeDefaults.labels.layoutParameter = new ExteriorLabelModel({
        insets: [0, 0, 5, 0]
      }).createParameter(ExteriorLabelModelPosition.SOUTH)
    
      graph.nodeDefaults.labels.style = new DefaultLabelStyle({
        backgroundFill: '#dfff'
      })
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
        //
    };

    public createNewGraphNodes (nodes_id: string[], selected_nodes_table_ref: any, nodes_to_select_table_ref: any): void {
        console.log(nodes_id)
        // 1 изменение зума
        ICommand.ZOOM.execute(0.69, this.graphComponent);
        // 2 обьявление виртуальных переменных
        const virtual_repititiveNodesFromNodesSchemesById: Map<string, number> = new Map();
        const virtual_nodesSchemesById: Map<string, Set<string>> = new Map();
        // 3 начало создания main nodes
        nodes_id.forEach((node_id: string) => {
            const new_scheme: Set<string> = new Set();
            // 4 LOOKING FOR VIRTUAL SCHEME > START
            if (virtual_repititiveNodesFromNodesSchemesById.has(node_id)) {
                virtual_repititiveNodesFromNodesSchemesById.set(node_id, virtual_repititiveNodesFromNodesSchemesById.get(node_id)! + 1);
            }
            else {
                virtual_repititiveNodesFromNodesSchemesById.set(node_id, 1);
            }
            new_scheme.add(node_id);
            // 5 start searching
            let not_checked_target_nodes_id: Set<string> = new Set();
            let not_checked_source_nodes_id: Set<string> = new Set();
            // 6 Этап где мы найдём все nodes имющие связи с main node -start-
            const new_not_checked_target_nodes_id: Set<string> = new Set();
            const new_not_checked_source_nodes_id: Set<string> = new Set();
            this.targetNodesId.get(node_id)!.forEach((edge_data: any, node_id_one: string) => {
                if (!new_scheme.has(node_id_one)) {
                    new_not_checked_target_nodes_id.add(node_id_one);
                    if (virtual_repititiveNodesFromNodesSchemesById.has(node_id_one)) {
                        virtual_repititiveNodesFromNodesSchemesById.set(node_id_one, virtual_repititiveNodesFromNodesSchemesById.get(node_id_one)! + 1);
                    }
                    else {
                        virtual_repititiveNodesFromNodesSchemesById.set(node_id_one, 1);
                    }
                    new_scheme.add(node_id_one);
                }
            });
            this.sourceNodesId.get(node_id)!.forEach((edge_data: any, node_id_one: string) => {
                if (!new_scheme.has(node_id_one)) {
                    new_not_checked_source_nodes_id.add(node_id_one);
                    if (virtual_repititiveNodesFromNodesSchemesById.has(node_id_one)) {
                        virtual_repititiveNodesFromNodesSchemesById.set(node_id_one, virtual_repititiveNodesFromNodesSchemesById.get(node_id_one)! + 1);
                    }
                    else {
                        virtual_repititiveNodesFromNodesSchemesById.set(node_id_one, 1);
                    }
                    new_scheme.add(node_id_one);
                }
            });
            not_checked_target_nodes_id = new_not_checked_target_nodes_id;
            not_checked_source_nodes_id = new_not_checked_source_nodes_id;
            // 7 -end-
            while (not_checked_target_nodes_id.size !== 0) {
                const new_not_checked_target_nodes_id: Set<string> = new Set();
                not_checked_target_nodes_id.forEach((node_id_one: string) => {
                    this.targetNodesId.get(node_id_one)?.forEach((edge_data: any, node_id_two: string) => {
                        if (!new_scheme.has(node_id_two)) {
                            new_not_checked_target_nodes_id.add(node_id_two);
                            if (virtual_repititiveNodesFromNodesSchemesById.has(node_id_two)) {
                                virtual_repititiveNodesFromNodesSchemesById.set(node_id_two, virtual_repititiveNodesFromNodesSchemesById.get(node_id_two)! + 1);
                            }
                            else {
                                virtual_repititiveNodesFromNodesSchemesById.set(node_id_two, 1);
                            }
                            new_scheme.add(node_id_two);
                        }
                    });
                });
                not_checked_target_nodes_id = new_not_checked_target_nodes_id;
            };
            while (not_checked_source_nodes_id.size !== 0) {
                const new_not_checked_source_nodes_id: Set<string> = new Set();
                not_checked_source_nodes_id.forEach((node_id_one: string) => {
                    this.sourceNodesId.get(node_id_one)?.forEach((edge_data: any, node_id_two: string) => {
                        if (!new_scheme.has(node_id_two)) {
                            new_not_checked_source_nodes_id.add(node_id_two);
                            if (virtual_repititiveNodesFromNodesSchemesById.has(node_id_two)) {
                                virtual_repititiveNodesFromNodesSchemesById.set(node_id_two, virtual_repititiveNodesFromNodesSchemesById.get(node_id_two)! + 1);
                            }
                            else {
                                virtual_repititiveNodesFromNodesSchemesById.set(node_id_two, 1);
                            }
                            new_scheme.add(node_id_two);
                        }
                    });
                });
                not_checked_source_nodes_id = new_not_checked_source_nodes_id;
            };
            // LOOKING FOR VIRTUAL SCHEME > END
            virtual_nodesSchemesById.set(node_id, new_scheme);
        });
        if (this.repititiveNodesFromNodesSchemesById.size + virtual_repititiveNodesFromNodesSchemesById.size <= this.graph_nodes_limit) {
            // console.log('URA');
            virtual_nodesSchemesById.forEach((virtual_nodesScheme: Set<string>, node_id: string) => {
                this.nodesSchemesById.set(node_id, virtual_nodesScheme);
            });
            virtual_repititiveNodesFromNodesSchemesById.forEach((amount: number, node_id: string) => {
                if (this.repititiveNodesFromNodesSchemesById.has(node_id)) {
                    this.repititiveNodesFromNodesSchemesById.set(node_id, this.repititiveNodesFromNodesSchemesById.get(node_id)! + amount);
                }
                else {
                    this.repititiveNodesFromNodesSchemesById.set(node_id, amount);
                }
                const node_entity: string = this.tableNodesDataById.get(node_id).node_cluster_category;
                const node_label: string = this.tableNodesDataById.get(node_id).node_label;
                const node_data: any = this.tableNodesDataById.get(node_id);
                if (this.graph_nodes_info_by_entities.get(node_entity)?.nodes_info_by_id.has(node_id)) {
                    // no logic
                }
                else {
                    const node_info: {
                        node_id: string;
                        node_label: string;
                        node_entity: string;
                        node_obj: INode | undefined;
                        is_node_visible: boolean;
                    } = {
                        node_id: node_id,
                        node_label: node_label,
                        node_entity: node_entity,
                        node_obj: undefined,
                        is_node_visible: true
                    }
                    
                    this.graph_nodes_info_by_entities.get(node_entity)?.nodes_info_by_id.set(node_id, node_info);
                    //
                    if (this.graph_nodes_info_by_entities.get(node_entity)?.is_visible) {
                        this.createGraphNode(node_id);
                        this.createEdgesForGraphNode(node_id);
                    }
                    if (node_entity !== this.mainEntity) {
                        this.graph_nodes_info_by_entities.get(node_entity)?.selected_nodes_table.push(node_data);
                        const new_nodes_to_select_table: any[] = this.graph_nodes_info_by_entities.get(node_entity)!.nodes_to_select_table.filter((element_data) => element_data.node_id !== node_id);
                        this.graph_nodes_info_by_entities.get(node_entity)!.nodes_to_select_table = new_nodes_to_select_table;
                    }
                }
            });
            // update main entity nodes table 
            this.graph_nodes_info_by_entities.get(this.mainEntity)!.selected_nodes_table = [];
            this.nodesSchemesById.forEach((nodeScheme: Set<string>, nodeId: string) => {
                this.graph_nodes_info_by_entities.get(this.mainEntity)!.selected_nodes_table.push(this.tableNodesDataById.get(nodeId));
            });
            const new_nodes_to_select_table: any[] = this.graph_nodes_info_by_entities.get(this.mainEntity)!.nodes_to_select_table.filter((element_data) => !this.nodesSchemesById.has(element_data.node_id));
            this.graph_nodes_info_by_entities.get(this.mainEntity)!.nodes_to_select_table = new_nodes_to_select_table;
            selected_nodes_table_ref._instance.getDataSource().reload();
            nodes_to_select_table_ref._instance.getDataSource().reload();
        }
        this.updateGraphNodesInfoByEntitiesMethod();
        // ICommand.FIT_GRAPH_BOUNDS.execute(null, this.graphComponent);
        if (this.layoutType === ELayoutTypes.HIERARCHICAL) {
            this.setHierarchicalLayout();
        }
        else {
            this.setOrganicLayout();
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
        // if (node_id === 'products_8f9603c3-98e1-4361-b0d1-bd0e5b0c05f5') {
        //     console.log('check node start')
        //     console.log(node_id);
        //     console.log(this.tableEdgesDataById.get(node_id));
        //     console.log(this.targetNodesId.get(node_id))
        //     console.log('end')
        //     this.tableEdgesDataById.get(node_id)!.forEach((edgeData: any, relative_node_id: string) => {
        //         const relative_node_entity: string = this.tableNodesDataById.get(relative_node_id).node_cluster_category;
        //         if (this.graph_nodes_info_by_entities.get(relative_node_entity)?.is_visible) {
        //             console.log(relative_node_id)
        //             if (this.graph_nodes_info_by_entities.get(relative_node_entity)?.nodes_info_by_id.has(relative_node_id)) {
        //                 console.log(relative_node_entity)
        //                 if (this.targetNodesId.has(node_id)) {
        //                     console.log('1')
        //                     if (this.targetNodesId.get(node_id)?.has(relative_node_id)) {
        //                         console.log('2')
        //                     }
        //                 }
        //                 if (this.targetNodesId.has(relative_node_id)) {
        //                     console.log('1')
        //                     if (this.targetNodesId.get(relative_node_id)?.has(node_id)) {
        //                         console.log('2')
        //                     }
        //                 }
        //             }
        //         }
        //     })
        // }
        // if (node_id === 'materials_d023abec-e519-4133-81d6-731542466b65') {
        //     console.log('check node start')
        //     console.log(node_id);
        //     console.log(this.tableEdgesDataById.get(node_id));
        //     console.log(this.targetNodesId.get(node_id))
        //     console.log('end')
        //     this.tableEdgesDataById.get(node_id)!.forEach((edgeData: any, relative_node_id: string) => {
        //         const relative_node_entity: string = this.tableNodesDataById.get(relative_node_id).node_cluster_category;
        //         if (this.graph_nodes_info_by_entities.get(relative_node_entity)?.is_visible) {
        //             console.log(relative_node_id)
        //             if (this.graph_nodes_info_by_entities.get(relative_node_entity)?.nodes_info_by_id.has(relative_node_id)) {
        //                 console.log(relative_node_entity)
        //                 if (this.targetNodesId.has(node_id)) {
        //                     console.log('1')
        //                     if (this.targetNodesId.get(node_id)?.has(relative_node_id)) {
        //                         console.log('2')
        //                     }
        //                 }
        //                 if (this.targetNodesId.has(relative_node_id)) {
        //                     console.log('1')
        //                     if (this.targetNodesId.get(relative_node_id)?.has(node_id)) {
        //                         console.log('2')
        //                     }
        //                 }
        //             }
        //         }
        //     })
        // }
        const node_data: any = this.tableNodesDataById.get(node_id);
        const node_entity: string = node_data.node_cluster_category;
        this.tableEdgesDataById.get(node_id)!.forEach((edgeData: any, relative_node_id: string) => {
            const relative_node_entity: string = this.tableNodesDataById.get(relative_node_id).node_cluster_category;
            if (this.graph_nodes_info_by_entities.get(relative_node_entity)?.is_visible) {
                if (this.graph_nodes_info_by_entities.get(relative_node_entity)?.nodes_info_by_id.has(relative_node_id)) {
                    // console.log(this.graph_nodes_info_by_entities.get(node_entity)!);
                    // console.log(node_id);
                    if (this.targetNodesId.has(node_id)) {
                        if (this.targetNodesId.get(node_id)?.has(relative_node_id)) {
                            // console.log(node_id);
                            // console.log(relative_node_id);
                            const startNode: INode = this.graph_nodes_info_by_entities.get(node_entity)!.nodes_info_by_id.get(node_id)!.node_obj!;
                            const endNode: INode = this.graph_nodes_info_by_entities.get(relative_node_entity)!.nodes_info_by_id.get(relative_node_id)!.node_obj!;
                            this.graph.createEdge(startNode, endNode, new CustomEdgeStyle(5));
                        }
                    }
                    if (this.targetNodesId.has(relative_node_id)) {
                        if (this.targetNodesId.get(relative_node_id)?.has(node_id)) {
                            const startNode: INode = this.graph_nodes_info_by_entities.get(relative_node_entity)!.nodes_info_by_id.get(relative_node_id)!.node_obj!;
                            const endNode: INode = this.graph_nodes_info_by_entities.get(node_entity)!.nodes_info_by_id.get(node_id)!.node_obj!;
                            this.graph.createEdge(startNode, endNode, new CustomEdgeStyle(5));
                        } // 9038920065009 materials_c207013a-18c0-494f-964a-e19bea6a1a36
                    }// start  products_8f9603c3-98e1-4361-b0d1-bd0e5b0c05f5	     9069190080000
                } // materials_d023abec-e519-4133-81d6-731542466b65     9069190080009
            } // materials_702b1fcc-1a2e-4d6f-86a3-bb7f3899e642   9067130080008
        });
    };

    public removeGraphNodes (nodes_id: string[], selected_nodes_table_ref: any, nodes_to_select_table_ref: any): void {
        nodes_id.forEach((node_id: string) => {
            this.nodesSchemesById.get(node_id)?.forEach((node_id_one: string) => {
                const new_value: number = this.repititiveNodesFromNodesSchemesById.get(node_id_one)! - 1;
                this.repititiveNodesFromNodesSchemesById.set(node_id_one, new_value);
                const node_entity_one: string = this.tableNodesDataById.get(node_id_one).node_cluster_category;
                const node_data_one: string = this.tableNodesDataById.get(node_id_one);
                if (new_value === 0) {
                    // 11 START обновление данных таблиц
                    if (node_entity_one === this.mainEntity) {
                        nodes_to_select_table_ref._instance.getDataSource().store().insert(node_data_one).then(() => nodes_to_select_table_ref._instance.getDataSource().reload());
                        selected_nodes_table_ref._instance.getDataSource().store().remove(node_id_one).then(() => selected_nodes_table_ref._instance.getDataSource().reload());
                    }
                    else {
                        this.graph_nodes_info_by_entities.get(node_entity_one)?.nodes_to_select_table.push(node_data_one);
                        const new_selected_nodes_table: any[] = this.graph_nodes_info_by_entities.get(node_entity_one)!.selected_nodes_table.filter((element_data) => element_data.node_id !== node_id_one);
                        this.graph_nodes_info_by_entities.get(node_entity_one)!.selected_nodes_table = new_selected_nodes_table;
                    }
                    // 11 END
                    const iNode: INode | undefined = this.graph_nodes_info_by_entities.get(node_entity_one)!.nodes_info_by_id.get(node_id_one)!.node_obj;
                    if (iNode !== undefined) {
                        this.graph.remove(iNode);
                    }
                    this.graph_nodes_info_by_entities.get(node_entity_one)?.nodes_info_by_id.delete(node_id_one);
                }
                else {
                    if (node_id_one === node_id) {
                        nodes_to_select_table_ref._instance.getDataSource().store().insert(node_data_one).then(() => nodes_to_select_table_ref._instance.getDataSource().reload());
                        selected_nodes_table_ref._instance.getDataSource().store().remove(node_id_one).then(() => selected_nodes_table_ref._instance.getDataSource().reload());
                    }
                }
            });
            this.nodesSchemesById.delete(node_id);
        });
        this.updateGraphNodesInfoByEntitiesMethod();
        if (this.layoutType === ELayoutTypes.HIERARCHICAL) {
            this.setHierarchicalLayout();
        }
        else {
            this.setOrganicLayout();
        }
    };

    public changeMainEntity (main_entity: string, decision_pool_data: IDecisionPoolObject[]): void {
        this.mainEntity = main_entity;
        this.selectedEntity = main_entity;
        // Add data from decision pool
        const selected_category_elements: string[] = [];
        decision_pool_data.forEach((data: IDecisionPoolObject) => {
            if (data.category === this.selected_category) {
                if (data.entity === this.mainEntity) {
                    selected_category_elements.push(data.object_id);
                }
            }
        });
        let new_category_id_data: string[] = [];
        selected_category_elements.forEach((label_name: string) => {
            new_category_id_data.push(this.tableNodesDataByLabel.get(label_name).node_id);
        });
        // CLEAR START
        this.repititiveNodesFromNodesSchemesById.clear();
        this.nodesSchemesById.clear();
        this.graph.clear();
        this.graph_nodes_info_by_entities.forEach((entity_info: IGraphEntityInfo, entity_name: string) => {
            entity_info.nodes_info_by_id.clear();
            entity_info.selected_nodes_table = [];
            entity_info.nodes_to_select_table = this.entities_data.every_entity_data.get(entity_name)?.nodes_data!;
        });
        // CLEAR END
        this.createNewGraphNodesTwoType(new_category_id_data);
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

    public changeSelectedCategory (new_category_name: string, decision_pool_data: IDecisionPoolObject[]): void {
        this.selected_category = new_category_name;
        const new_category_label_data: string[] = [];
        decision_pool_data.forEach((data: IDecisionPoolObject) => {
            if (data.category === this.selected_category) {
                if (data.entity === this.mainEntity) {
                    new_category_label_data.push(data.object_id);
                }
            }
        });
        
        let new_category_id_data: string[] = [];
        new_category_label_data.forEach((label_name: string) => {
            new_category_id_data.push(this.tableNodesDataByLabel.get(label_name).node_id);
        });
        // CLEAR START
        this.repititiveNodesFromNodesSchemesById.clear();
        this.nodesSchemesById.clear();
        this.graph.clear();
        this.graph_nodes_info_by_entities.forEach((entity_info: IGraphEntityInfo, entity_name: string) => {
            entity_info.nodes_info_by_id.clear();
            entity_info.selected_nodes_table = [];
            entity_info.nodes_to_select_table = this.entities_data.every_entity_data.get(entity_name)?.nodes_data!;
        });
        // CLEAR END
        this.createNewGraphNodesTwoType(new_category_id_data);
        //
        this.updateGraphNodesInfoByEntitiesMethod();
        if (this.layoutType === ELayoutTypes.HIERARCHICAL) {
            this.setHierarchicalLayout();
        }
        else {
            this.setOrganicLayout();
        }
    };

    public createNewGraphNodesTwoType (nodes_id: string[]): void {
        ICommand.ZOOM.execute(0.69, this.graphComponent);
        const virtual_repititiveNodesFromNodesSchemesById: Map<string, number> = new Map();
        const virtual_nodesSchemesById: Map<string, Set<string>> = new Map();
        nodes_id.forEach((node_id: string) => {
            const passed_entities: Set<string> = new Set<string>(this.tableNodesDataById.get(node_id).node_cluster_category);
            const new_scheme: Set<string> = new Set();
            // LOOKING FOR VIRTUAL SCHEME > START
            passed_entities.add(this.tableNodesDataById.get(node_id).node_cluster_category);
            if (virtual_repititiveNodesFromNodesSchemesById.has(node_id)) {
                virtual_repititiveNodesFromNodesSchemesById.set(node_id, virtual_repititiveNodesFromNodesSchemesById.get(node_id)! + 1);
            }
            else {
                virtual_repititiveNodesFromNodesSchemesById.set(node_id, 1);
            }
            new_scheme.add(node_id);
            // start searching
            let not_checked_nodes: Set<string> = new Set([node_id]);
            while (not_checked_nodes.size !== 0) {
                const new_passed_entities: Set<string> = new Set<string>();
                const new_not_checked_nodes: Set<string> = new Set();
                not_checked_nodes.forEach((node_id_one: string) => {
                    this.tableEdgesDataById.get(node_id_one)?.forEach((edge_data: any, node_id_two: string) => {
                        if (!passed_entities.has(this.tableNodesDataById.get(node_id_two).node_cluster_category)) {
                            if (!new_scheme.has(node_id_two)) {
                                new_passed_entities.add(this.tableNodesDataById.get(node_id_two).node_cluster_category);
                                new_not_checked_nodes.add(node_id_two);
                                if (virtual_repititiveNodesFromNodesSchemesById.has(node_id_two)) {
                                    virtual_repititiveNodesFromNodesSchemesById.set(node_id_two, virtual_repititiveNodesFromNodesSchemesById.get(node_id_two)! + 1);
                                }
                                else {
                                    virtual_repititiveNodesFromNodesSchemesById.set(node_id_two, 1);
                                }
                                new_scheme.add(node_id_two);
                            }
                        }
                    });
                });
                new_passed_entities.forEach((new_passed_entity: string) => {
                    passed_entities.add(new_passed_entity);
                });
                not_checked_nodes = new_not_checked_nodes;
            };
            // LOOKING FOR VIRTUAL SCHEME > END
            virtual_nodesSchemesById.set(node_id, new_scheme);
        });
        if (this.repititiveNodesFromNodesSchemesById.size + virtual_repititiveNodesFromNodesSchemesById.size <= this.graph_nodes_limit) {
            // console.log('URA');
            virtual_nodesSchemesById.forEach((virtual_nodesScheme: Set<string>, node_id: string) => {
                this.nodesSchemesById.set(node_id, virtual_nodesScheme);
            });
            virtual_repititiveNodesFromNodesSchemesById.forEach((amount: number, node_id: string) => {
                if (this.repititiveNodesFromNodesSchemesById.has(node_id)) {
                    this.repititiveNodesFromNodesSchemesById.set(node_id, this.repititiveNodesFromNodesSchemesById.get(node_id)! + amount);
                }
                else {
                    this.repititiveNodesFromNodesSchemesById.set(node_id, amount);
                }
                const node_entity: string = this.tableNodesDataById.get(node_id).node_cluster_category;
                const node_label: string = this.tableNodesDataById.get(node_id).node_label;
                const node_data: any = this.tableNodesDataById.get(node_id);
                if (this.graph_nodes_info_by_entities.get(node_entity)?.nodes_info_by_id.has(node_id)) {
                    // Если Node уже создан, то нет смысла что-то делать
                }
                else {
                    const node_info: {
                        node_id: string;
                        node_label: string;
                        node_entity: string;
                        node_obj: INode | undefined;
                        is_node_visible: boolean;
                    } = {
                        node_id: node_id,
                        node_label: node_label,
                        node_entity: node_entity,
                        node_obj: undefined,
                        is_node_visible: true
                    }
                    
                    this.graph_nodes_info_by_entities.get(node_entity)?.nodes_info_by_id.set(node_id, node_info);
                    //
                    if (this.graph_nodes_info_by_entities.get(node_entity)?.is_visible) {
                        // 11 START обновление данных таблиц
                        this.graph_nodes_info_by_entities.get(node_entity)?.selected_nodes_table.push(node_data);
                        const new_nodes_to_select_table: any[] = this.graph_nodes_info_by_entities.get(node_entity)!.nodes_to_select_table.filter((element_data) => element_data.node_id !== node_id);
                        this.graph_nodes_info_by_entities.get(node_entity)!.nodes_to_select_table = new_nodes_to_select_table;
                        // 11 END
                        // this.graph_nodes_info_by_entities.get(node_entity)?.nodes_info_by_id.set(node_id, node_info);
                        this.createGraphNode(node_id);
                        this.createEdgesForGraphNode(node_id);
                    }
                    // else {
                    // }
                }
            });
        }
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
        this.repititiveNodesFromNodesSchemesById.clear();
        this.nodesSchemesById.clear();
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
    public getMainEntity (): string {
        return this.mainEntity;
    }
    public getGraph (): IGraph {
        return this.graph;
    };
    public getWebGL2NodesStyles (): Map<string, WebGL2ShapeNodeStyle> {
        return this.webGL2NodesStyles;
    };
    public getRepititiveNodesFromNodesSchemesById (): Map<string, number> {
        return this.repititiveNodesFromNodesSchemesById;
    };
    public getNodesSchemesById (): Map<string, Set<string>> {
        return this.nodesSchemesById;
    };
    public getGraphNodesInfoByEntities (): Map<string, IGraphEntityInfo> {
        return this.graph_nodes_info_by_entities;
    };
    public getSelectedCategory (): string {
        return this.selected_category;
    };
    public getDecisionPoolData (): IDecisionPoolObject[] {
        return this.decision_pool_data;
    };
    public getCategoryList (): Set<string> {
        return this.category_list;
    }

    // SET

    public setSelectedEntity (selected_entity: string) {
        this.selectedEntity = selected_entity;
    };
    public setMainEntity (main_entity: string) {
        this.mainEntity = main_entity;
    }
    public setSelectedCategory (selected_category: string): void {
        this.selected_category = selected_category;
    };
    public setDecisionPoolData ( decision_pool_data: IDecisionPoolObject[]) {
        this.decision_pool_data = decision_pool_data;
    };
    public setCategoryList (category_list: Set<string>) {
        this.category_list = category_list;
    };
};