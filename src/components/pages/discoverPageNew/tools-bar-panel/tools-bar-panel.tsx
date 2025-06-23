import React from 'react';
import styles from './tools-bar-panel.module.scss';
import { GraphComponent, HierarchicLayout, ICommand, OrganicLayout } from 'yfiles';
import { ReactComponent as ZoomPlusIcon } from './../../../assets/icons-categories/tools-bar-icons/zoom+.svg';
import { ReactComponent as ZoomMinusIcon } from './../../../assets/icons-categories/tools-bar-icons/zoom-.svg';
import { ReactComponent as ResizeIcon } from './../../../assets/icons-categories/tools-bar-icons/resize-icon.svg';
import { ReactComponent as FullScreenIcon } from './../../../assets/icons-categories/tools-bar-icons/full-screen-icon.svg';
import { ReactComponent as StartViewIcon } from './../../../assets/icons-categories/tools-bar-icons/ph_graph-light.svg';
import { ReactComponent as TreeViewIcon } from './../../../assets/icons-categories/tools-bar-icons/ph_tree-view-light.svg';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/reducers';
import { discoverGraphsActions } from '../../../redux/actions';
import ParentGraph, { ELayoutTypes } from '../../discover-page-components/graphs/parentGraph';

interface IToolsBarPanelProps {
}

export const ToolsBarPanel: React.FC<IToolsBarPanelProps> = (props) => {
    // REDUX
    const is_edit_mode_active: boolean = useSelector((state: RootState) => state.discoverGraphs.is_edit_mode_active);
    const graphComponent: GraphComponent | undefined = useSelector((state: RootState) => state.discoverGraphs.graphComponent);
    const selected_graph: {data: ParentGraph | undefined} = useSelector((state: RootState) => state.discoverGraphs.selected_graph);
    const layoutType: ELayoutTypes = useSelector((state: RootState) => state.discoverGraphs.layoutType);
    // ACTIONS
    const dispatch = useDispatch();
    const updateLayoutType = (layoutType: ELayoutTypes) => {
        dispatch(discoverGraphsActions.updateLayoutType(layoutType));
    };
    

    const setHierarchicalLayout =() => {
        updateLayoutType(ELayoutTypes.HIERARCHICAL);
        selected_graph.data?.setHierarchicalLayout();
        let layout = new HierarchicLayout();
        let newDistance = 20;
        layout.minimumLayerDistance = newDistance;
        graphComponent!.morphLayout(layout, '1s');
    };

    const setOrganicLayout = () => {
        updateLayoutType(ELayoutTypes.ORGANIC);
        selected_graph.data?.setOrganicLayout();
        let layout = new OrganicLayout();
        let newDistance = 20;
        layout.minimumNodeDistance = newDistance;
        graphComponent!.morphLayout(layout, '1s');
    };

    return (
        <>
            <div id={'tools-bar-panel'}
                className={styles['tools-bar-panel']}
                draggable="false"
            >
                <button className={styles['tools-bar-button']}
                    title="Zoom In"
                    onClick = {(): void => ICommand.INCREASE_ZOOM.execute(null, graphComponent)}
                >
                    <ZoomPlusIcon/>
                </button>
                <button className={styles['tools-bar-button']}
                    title="Reset Zoom"
                    onClick = {(): void => ICommand.ZOOM.execute(1.0, graphComponent)}
                >
                    <ResizeIcon/>
                </button>
                <button className={styles['tools-bar-button']}
                    title="Zoom Out"
                    onClick = {(): void => ICommand.DECREASE_ZOOM.execute(null, graphComponent)}
                >
                    <ZoomMinusIcon/>
                </button>
                <button className={styles['tools-bar-button']}
                    title="Fit Diagram"
                    onClick = {(): void => ICommand.FIT_GRAPH_BOUNDS.execute(null, graphComponent)}
                >
                    <FullScreenIcon/>
                </button>
                <button className={layoutType === ELayoutTypes.ORGANIC ? `${styles['tools-bar-button']} ${styles['active']}` : styles['tools-bar-button']}
                    title="Hierarchical Layout"
                    onClick = {setOrganicLayout}
                >
                    <StartViewIcon/>
                </button>
                <button className={layoutType === ELayoutTypes.HIERARCHICAL ? `${styles['tools-bar-button']} ${styles['active']}` : styles['tools-bar-button']}
                    title="Organic Layout"
                    onClick = {setHierarchicalLayout}
                >
                    <TreeViewIcon/>
                </button>
                <div className={styles['edit-mode-panel']}
                    id={'tools-bar-panel-edit-mode'}
                    draggable="false"
                    style={is_edit_mode_active ? {visibility: 'visible'} : {visibility: 'hidden'}}
                ></div>
            </div>
        </>
    );
};