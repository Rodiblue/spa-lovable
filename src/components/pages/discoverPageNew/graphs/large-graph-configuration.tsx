import {
    DefaultLabelStyle,
    ExteriorLabelModel,
    ExteriorLabelModelPosition,
    IEdge,
    IEdgeStyle,
    IGraph,
    IInputModeContext,
    ImageNodeStyle,
    INode,
    INodeStyle,
    Point,
    Rect,
    Size,
    WebGL2IconNodeStyle,
    WebGL2PolylineEdgeStyle,
    WebGL2ShapeNodeStyle
  } from 'yfiles'
  import { Сonfiguration } from './configuration'
  
  export abstract class LargeGraphConfiguration extends Сonfiguration {
    svgThreshold = 0.5
  
    // Node styles used in WebGL2 rendering
    webGL2NodeStyles: (WebGL2ShapeNodeStyle | WebGL2IconNodeStyle)[] = []
    // Node styles used in SVG rendering
    imageNodeStyles: ImageNodeStyle[] = []
  
    private webGL2EdgeStyle = new WebGL2PolylineEdgeStyle({ targetArrow: 'default' })
  
    /**
     * Creates a random integer in the range [0, upper[.
     */
    private getRandomInt = (upper: number) => Math.floor(Math.random() * upper)
  
    webGL2EdgeStyleProvider = (edge: IEdge, graph: IGraph): WebGL2PolylineEdgeStyle => {
      return this.webGL2EdgeStyle
    }
  
    webGL2NodeStyleProvider = (node: INode, graph: IGraph) => {
      return this.webGL2NodeStyles[this.getIndex(node)]
    }
  
    nodeStyleProvider = (node: INode, graph: IGraph): INodeStyle => {
        return this.imageNodeStyles[this.getIndex(node)]
    }
  
    edgeStyleProvider = (edge: IEdge, graph: IGraph): IEdgeStyle => {
      return graph.edgeDefaults.getStyleInstance()
    }
  
    nodeCreator = (
      context: IInputModeContext,
      graph: IGraph,
      location: Point,
      parent: INode | null
    ): INode | null => {
      const node = graph.createNode(
        parent,
        Rect.fromCenter(location, graph.nodeDefaults.size),
        null,
        {
          id: graph.nodes.size,
          type: this.getRandomInt(this.webGL2NodeStyles.length)
        }
      )
      graph.setStyle(node, this.imageNodeStyles[this.getIndex(node)])
      return node
    }
  
    /**
     * Sets default styles for nodes and labels
     */
    async initializeStyleDefaults(graph: IGraph) {
  
      graph.nodeDefaults.size = new Size(50, 50)
  
      graph.nodeDefaults.labels.layoutParameter = new ExteriorLabelModel({
        insets: [0, 0, 5, 0]
      }).createParameter(ExteriorLabelModelPosition.SOUTH)
  
      graph.nodeDefaults.labels.style = new DefaultLabelStyle({
        backgroundFill: '#dfff'
      })
    }
  
    protected createNode(graph: IGraph, id: any, layout: Rect, nodeData: any) {
      const node = graph.createNode({
        layout: layout,
        tag: { id, type: this.getRandomInt(this.webGL2NodeStyles.length) }
      })
      graph.setStyle(node, this.imageNodeStyles[this.getIndex(node)])
      graph.addLabel(node, `Item ${id}`)
      return node
    }
  
    private getIndex(node: INode) {
      const type = typeof node.tag?.type === 'number' ? node.tag?.type : 0
      return Math.max(0, Math.min(type, this.webGL2NodeStyles.length - 1))
    }
  }