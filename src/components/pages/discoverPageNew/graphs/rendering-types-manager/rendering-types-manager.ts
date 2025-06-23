import {
  GraphComponent,
    IEdge,
    IEdgeStyle,
    IGraph,
    IList,
    INode,
    INodeStyle,
    WebGL2PolylineEdgeStyle
  } from 'yfiles'
  import {
    IInputModeContext,
    List,
    Point,
    SelectionIndicatorManager,
    WebGL2GraphModelManager,
    WebGL2GraphModelManagerRenderMode,
    WebGL2IconNodeStyle,
    WebGL2SelectionIndicatorManager,
    WebGL2ShapeNodeStyle
  } from 'yfiles';
import ParentGraph from '../../../discover-page-components/graphs/parentGraph';

export type RenderingType = 'WebGL2' | 'SVG';
export type NodeStyleProvider = (node: INode, graph: IGraph) => INodeStyle;
export type WebGL2NodeStyleProvider = (
  node: INode,
  graph: IGraph
) => WebGL2ShapeNodeStyle | WebGL2IconNodeStyle;
export type EdgeStyleProvider = (edge: IEdge, graph: IGraph) => IEdgeStyle;
export type WebGL2PolylineEdgeStyleProvider = (
  edge: IEdge,
  graph: IGraph
) => WebGL2PolylineEdgeStyle;

export type NodeCreatorProvider = (
  context: IInputModeContext,
  graph: IGraph,
  location: Point,
  parent: INode | null
) => INode | null;

export type RenderingTypeChangedListener = (newValue: RenderingType) => void;

export default class RenderingTypesManager {
    private readonly listeners: IList<RenderingTypeChangedListener>;

    /**
     * Listener for zoom change events. Activates the appropriate
     * rendering method according to the svgThreshold configured,
     * and notifies the rendering changed listeners.
     */
    private readonly zoomChangedListener: () => void;

    private graph_data: {data: ParentGraph | undefined};
    private graphComponent: GraphComponent;

    constructor(
      graphComponent: GraphComponent
    ) {
      this.listeners = new List();
      this.graph_data = {data: undefined},
      this.graphComponent = graphComponent;
  
      // graphComponent.graphModelManager = new WebGL2GraphModelManager({ renderMode: 'web-gl' });
      // graphComponent.selectionIndicatorManager = new WebGL2SelectionIndicatorManager();
      // graphComponent.focusIndicatorManager.enabled = false;
  
      this.zoomChangedListener = () => {
        const isWebGLRendering = this.currentRenderingType === 'WebGL2';
        const zoom = graphComponent.zoom;
        // Make sure to switch only if the threshold is passed
        if (zoom >= this.svgThreshold && isWebGLRendering) {
          this.activateRenderingType('SVG');
          this.fireRenderingTypeChangedEvent();
        } else if (zoom < this.svgThreshold && !isWebGLRendering) {
          this.activateRenderingType('WebGL2');
          this.fireRenderingTypeChangedEvent(); 
        }
      }

      // console.log('RENDER INITED');
      this.zoomChangedListener();
    };
  
    get currentRenderingType(): RenderingType {
      const graphModelManager = this.graphComponent.graphModelManager as WebGL2GraphModelManager;
      return graphModelManager.renderMode == WebGL2GraphModelManagerRenderMode.WEB_GL
        ? 'WebGL2'
        : 'SVG';
    };
  
    /**
     * Sets a new value for the SVG threshold.
     * @param value The new SVG threshold.
     */
    set svgThreshold(value: number) {
      this.graph_data.data!.setSvgThreshold(value);
      this.zoomChangedListener()
    };
  
    /**
     * Gets the value of the SVG threshold.
     * @returns The value of the SVG threshold.
     */
    get svgThreshold() {
      return 0.5;
    }

    public setGraphData(value: {data: ParentGraph | undefined;}) {
      this.graph_data = value;
    };
  
    /**
     * Adds an event listener for zoom changes that switches back and forth between the rendering
     * types when the SVG threshold is passed.
     *
     * @see {@link svgThreshold}
     */
    registerZoomChangedListener(): void {
      // console.log('REGISTED');
      this.graphComponent.addZoomChangedListener(this.zoomChangedListener);
      this.zoomChangedListener();
    };
  
    private unregisterZoomChangedListener(): void {
      this.graphComponent.removeZoomChangedListener(this.zoomChangedListener);
    };
  
    // /**
    //  * Registers the item created listeners. Can _usually_ be called _after_ a large graph has been
    //  * loaded to avoid redundant calls to the configured node and edge creation listeners.
    //  */
    // registerItemCreatedListeners(): void {
    //   const inputMode = this.graphComponent.inputMode
    //   if (!(inputMode instanceof GraphEditorInputMode)) {
    //     return
    //   }
  
    //   inputMode.addNodeCreatedListener(this.nodeCreatedListener)
    //   inputMode.createEdgeInputMode.addEdgeCreatedListener(this.edgeCreatedListener)
  
    //   if (this.nodeCreator) {
    //     inputMode.nodeCreator = this.nodeCreator
    //   }
    // }
  
    // private unregisterItemCreatedListeners(): void {
    //   const inputMode = this.graphComponent.inputMode
    //   if (!(inputMode instanceof GraphEditorInputMode)) {
    //     return
    //   }
  
    //   inputMode.removeNodeCreatedListener(this.nodeCreatedListener)
    //   inputMode.createEdgeInputMode.removeEdgeCreatedListener(this.edgeCreatedListener)
  
    //   if (this.nodeCreator) {
    //     inputMode.nodeCreator = null
    //   }
    // }
  
    /**
     * Must be called before instantiating a new {@link RenderingTypesManager},
     * so that the various listeners are unregistered from the {@link GraphComponent}
     */
    public dispose() {
      // this.unregisterItemCreatedListeners()
      this.unregisterZoomChangedListener();
      this.listeners.clear();
    };
  
    /**
     * Activates the given rendering type for the graph component of this instance
     * by instantiating and switching to appropriate {@link GraphModelManager}
     * @param type The rendering type.
     */
    activateRenderingType(type: RenderingType): void {
      const gmm = this.graphComponent.graphModelManager as WebGL2GraphModelManager;
      if (type === 'WebGL2') {
        this.graphComponent.selectionIndicatorManager = new WebGL2SelectionIndicatorManager();
        gmm.renderMode = WebGL2GraphModelManagerRenderMode.WEB_GL;
      } else {
        this.graphComponent.selectionIndicatorManager = new SelectionIndicatorManager();
        gmm.renderMode = WebGL2GraphModelManagerRenderMode.SVG;
      }
    };
  
    // /**
    //  * Initializes the node styles for WebGL2 rendering.
    //  */
    // initializeWebGL2NodeStyles(): void {
    //   console.log(this.graph_data);
    //   const graph = this.graph_data.data!.getGraphComponent().graph
    //   const graphModelManager = this.graph_data.data!.getGraphComponent().graphModelManager as WebGL2GraphModelManager
    //   if (this.graph_data.data!.webGL2NodeStyleProvider != null) {
    //     graph.nodes.forEach((node: INode) => {
    //       this.setWebGL2NodeStyle(node, graph, graphModelManager);
    //     });
    //   }
    // }
  
    // private setWebGL2NodeStyle(
    //   node: INode,
    //   graph: IGraph,
    //   graphModelManager: WebGL2GraphModelManager
    // ) {
    //   const style = this.graph_data.data!.webGL2NodeStyleProvider!(node, graph)
    //   if (style != null) {
    //     graphModelManager.setStyle(node, style)
    //   }
    // }
  
    // private setWebGL2PolylineEdgeStyle(
    //   edge: IEdge,
    //   graph: IGraph,
    //   graphModelManager: WebGL2GraphModelManager
    // ) {
    //   const style = this.graph_data.data!.webGL2EdgeStyleProvider!(edge, graph)
    //   if (style != null) {
    //     graphModelManager.setStyle(edge, style)
    //   }
    // }
  
    /**
     * Registers a {@link RenderingTypeChangedListener}.
     * @param listener the listener
     */
    addRenderingTypeChangedListener(listener: RenderingTypeChangedListener): void {
      this.listeners.push(listener);
    };
  
    /**
     * Unregisters a {@link RenderingTypeChangedListener}.
     * @param listener the listener
     */
    removeRenderingTypeChangedListener(listener: RenderingTypeChangedListener): void {
      this.listeners.remove(listener);
    };
  
    private fireRenderingTypeChangedEvent(): void {
      this.listeners.forEach((listener: any) => {
        listener(this.currentRenderingType);
      });
    };
}