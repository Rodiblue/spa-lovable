import React from 'react';
import styles from './graph-canvas.module.scss';
import { ToolsBarPanel } from '../tools-bar-panel/tools-bar-panel';
import { GraphComponent, GraphViewerInputMode, WebGL2GraphModelManager, WebGL2SelectionIndicatorManager } from 'yfiles';
import { discoverGraphsActions } from '../../../redux/actions';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/reducers';
import ModeOnGraph from '../../discover-page-components/graphs/modeOnGraph';
import RenderingTypesManager from '../graphs/rendering-types-manager/rendering-types-manager';
import ModeOffGraph from '../../discover-page-components/graphs/modeOffGraph';
import SchemeGraph from '../../discover-page-components/graphs/schemesGraph';
import { LegendPanel } from '../legend-panel/legend-panel';
import ParentGraph from '../../discover-page-components/graphs/parentGraph';
import { IDecisionPoolObject } from '../../../redux/reducers/decisionPool.reducer';

interface IGraphCanvasProps {
}

export const GraphCanvas: React.FC<IGraphCanvasProps> = (props) => {
    const graphComponentRef: React.RefObject<HTMLDivElement> = React.useRef(null);
    // REDUX
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    const mode_on_graph: ModeOnGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_on_graph);
    const mode_off_graph: ModeOffGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_off_graph);
    const scheme_graph: SchemeGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.scheme_graph);
    const selected_graph: {data: ParentGraph | undefined} = useSelector((state: RootState) => state.discoverGraphs.selected_graph);
    const rendering_types_manager: RenderingTypesManager | undefined = useSelector((state: RootState) => state.discoverGraphs.rendering_types_manager);
    // actions
    const dispatch = useDispatch();
    const updateGraphComponent = (graphComponent: GraphComponent) => {
        dispatch(discoverGraphsActions.updateGraphComponent(graphComponent));
    };
    const updateRenderingTypesManager = (rendering_types_manager: RenderingTypesManager | undefined) => {
        dispatch(discoverGraphsActions.updateRenderingTypesManager(rendering_types_manager));
    };
    //

    React.useEffect(() => {
        // graph part
        const new_graphComponent = new GraphComponent();
        new_graphComponent.inputMode = new GraphViewerInputMode();
        graphComponentRef.current!.appendChild(new_graphComponent.div);
        new_graphComponent.graphModelManager = new WebGL2GraphModelManager({ renderMode: 'web-gl' });
        new_graphComponent.selectionIndicatorManager = new WebGL2SelectionIndicatorManager();
        new_graphComponent.focusIndicatorManager.enabled = false;
        updateGraphComponent(new_graphComponent);
        const new_rendering_types_manager: RenderingTypesManager = new RenderingTypesManager(new_graphComponent);
        updateRenderingTypesManager(new_rendering_types_manager);
        new_rendering_types_manager.registerZoomChangedListener();
        if (mode_on_graph !== undefined) {
            mode_on_graph.setGraphComponent(new_graphComponent);
        }
        if (mode_off_graph !== undefined) {
            mode_off_graph.setGraphComponent(new_graphComponent);
        }
        if (scheme_graph !== undefined) {
            scheme_graph.setGraphComponent(new_graphComponent);
        }
        if (selected_graph.data !== undefined) {
            selected_graph.data.selectThisGraph();
        }
        // Проверка на новые категории
        var is_need_update: boolean = false;
        decisionPoolData.forEach((data: IDecisionPoolObject) => {
            if (!mode_on_graph?.getCategoryList().has(data.category)) {
                mode_on_graph?.getCategoryList().add(data.category);
                is_need_update = true;
            }
        });
        if (is_need_update || mode_on_graph !== undefined) {
            // mode_on_graph!.updateGraphNodesInfoByEntitiesMethod();
        }
        //
        return () => {
            if (rendering_types_manager) {
                rendering_types_manager.dispose();
            }
        };
    }, []);

    return (
        <>
            <div id='graph-canvas' className={styles['graph-canvas']}>
                <div className={styles["graph-discover-component-container"]} ref={graphComponentRef}>
                </div>
                <ToolsBarPanel/>
                <LegendPanel/>
            </div>
        </>
    );
};