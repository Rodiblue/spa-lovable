import {
    IEdge,
    IEdgeStyle,
    IGraph,
    IInputModeContext,
    INode,
    INodeStyle,
    Point,
    Rect,
    WebGL2IconNodeStyle,
    WebGL2PolylineEdgeStyle,
    WebGL2ShapeNodeStyle
  } from 'yfiles'
  
  /**
   * Aggregates providers, configuration, graph generation etc. for one demo configuration
   */
  export abstract class Сonfiguration {
  
    /**
     * The zoom threshold to switch between WebGL2 and SVG rendering
     */
    abstract svgThreshold: number
  
    /**
     * Provides an {@link INodeStyle} for SVG rendering
     */
    abstract nodeStyleProvider: (node: INode, graph: IGraph) => INodeStyle
  
    /**
     * Provides an {@link IEdgeStyle} for SVG rendering
     */
    abstract edgeStyleProvider: (edge: IEdge, graph: IGraph) => IEdgeStyle
  
    /**
     * Provides a {@link WebGL2ShapeNodeStyle} or {@link WebGL2IconNodeStyle} for WebGL2 rendering
     */
    abstract webGL2NodeStyleProvider: (
      node: INode,
      graph: IGraph
    ) => WebGL2ShapeNodeStyle | WebGL2IconNodeStyle
  
    /**
     * Provides a {@link WebGL2PolylineEdgeStyle} for WebGL2 rendering
     */
    abstract webGL2EdgeStyleProvider: (edge: IEdge, graph: IGraph) => WebGL2PolylineEdgeStyle
  
    /**
     * Creates a new node.
     */
    abstract nodeCreator:
      | ((
          context: IInputModeContext,
          graph: IGraph,
          location: Point,
          parent: INode | null
        ) => INode | null)
      | null
  
    /**
     * Initializes the desired styles for the graph.
     */
    abstract initializeStyleDefaults(graph: IGraph): Promise<void>
  
    /**
     * Creates a new node for the specified data.
     */
    protected abstract createNode(graph: IGraph, id: any, layout: Rect, nodeData: any): INode
  }