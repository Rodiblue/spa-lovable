import React from 'react';
import styles from './mode-off-view.module.scss';
import { TablesToSelectNodes } from './components/tables-to-select-nodes/tables-to-select-nodes';
import { useDispatch, useSelector } from 'react-redux';
import { discoverGraphsActions } from '../../../../../redux/actions';
import { EMultiLevelFilterMode } from '../../../../../redux/reducers/discoverGraphs.reducer';
import { RootState } from '../../../../../redux/reducers';
// import { ReactComponent as ChartIcon } from './../../../../../assets/icons-categories/default-icons/chart-icon.svg';
import { SelectedEntitySelectBox } from './components/selected-entity-select-box/selected-entity-select-box';
import { ReactComponent as ArrowRightIcon } from './../../../../../assets/icons-categories/default-icons/arrow-right-icon.svg';
import { ReactComponent as ArrowLeftIcon } from './../../../../../assets/icons-categories/default-icons/arrow-left-icon.svg';
import { ReactComponent as RefreshIcon } from './../../../../../assets/icons-categories/default-icons/reload-reverse-icon.svg';
import ModeOffGraph from '../../../../discover-page-components/graphs/modeOffGraph';
import ModeOnGraph from '../../../../discover-page-components/graphs/modeOnGraph';
import ParentGraph from '../../../../discover-page-components/graphs/parentGraph';

interface IModeOffViewProps {

}

export const ModeOffView: React.FC<IModeOffViewProps> = (props) => {
    // REDUX
    const multi_level_filter_mode: EMultiLevelFilterMode = useSelector((state: RootState) => state.discoverGraphs.multi_level_filter_mode);
    const mode_off_graph: ModeOffGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_off_graph);
    const is_selected_nodes_table_main: boolean = useSelector((state: RootState) => state.discoverGraphs.is_selected_nodes_table_main);
    const selected_graph: {data: ParentGraph | undefined} = useSelector((state: RootState) => state.discoverGraphs.selected_graph);
    const mode_on_graph: ModeOnGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_on_graph);
    // ACTIONS
    const dispatch = useDispatch();
    const updateMultiLevelFilterMode = (multi_level_filter_mode: EMultiLevelFilterMode) => {
        dispatch(discoverGraphsActions.updateMultiLevelFilterMode(multi_level_filter_mode));
    };
    const updateIsSelectedNodesTableMain = (is_selected_nodes_table_main: boolean) => {
        dispatch(discoverGraphsActions.updateIsSelectedNodesTableMain(is_selected_nodes_table_main));
    };
    const updateSelectedCategory = (selected_category: string) => {
        dispatch(discoverGraphsActions.updateSelectedCategory(selected_category));
    };
    // STATE

    const onMultiLevelFilterModeChange = (e: any) => {
        if (multi_level_filter_mode === EMultiLevelFilterMode.ON) {
            updateMultiLevelFilterMode(EMultiLevelFilterMode.OFF);
            mode_off_graph?.selectThisGraph();
            selected_graph.data = mode_off_graph;
            mode_off_graph!.updateGraphNodesInfoByEntitiesMethod();
        }
        else {
            updateMultiLevelFilterMode(EMultiLevelFilterMode.ON);
            mode_on_graph?.selectThisGraph();
            selected_graph.data = mode_on_graph;
            mode_on_graph!.updateGraphNodesInfoByEntitiesMethod();
        }
    };

    const onRefreshButtonClick = (e: any) => {
        mode_off_graph?.clearGraphData();
        updateSelectedCategory('');
    };

    return (
        <>
            <div className={styles['mode-off-view']}>
                <div className={styles['tools-part']}>
                    <div className={styles['row-one']}>
                        <div className={styles['checkbox-container-mode-type']}>
                            <label className={`${styles['checkbox']} ${styles['style-e']}`}>
                                <input type="checkbox"
                                    checked={multi_level_filter_mode === EMultiLevelFilterMode.ON ? true : false}
                                    onChange={onMultiLevelFilterModeChange}
                                />
                                <div className={styles['checkbox__checkmark']}></div>
                                <div className={styles['checkbox__body']} style={{}}><span className='text-style-125' style={multi_level_filter_mode === EMultiLevelFilterMode.ON ? {color: '#0ED9A9', fontWeight: '700'} : {}}>Multilevel-Filter-Mode - {multi_level_filter_mode === EMultiLevelFilterMode.ON ? 'ON' : 'OFF'}</span></div>
                            </label>
                        </div>
                        {/* <button className={`${styles['button']} ${styles['overview']}`}
                            // onClick={onLaunchClick}
                            disabled={true}
                        >
                            <div className={styles['button-icon-container']}>
                                <ChartIcon/>
                            </div>
                            <div className={styles['button-text']}>Open Overview</div>
                        </button> */}
                    </div>
                    <div className={styles['row-two']}>
                        <div className={styles['left-part']}>
                            <div className={styles['select-box-container']}>
                                <div className={styles['select-box-title']}>Selected Entity</div>
                                <SelectedEntitySelectBox/>
                            </div>
                        </div>
                        <div className={styles['right-part']}>
                        </div>
                    </div>
                    <div className={styles['three-row']}>
                        <div className={styles['checkbox-container-type']}>
                            <label className={`${styles['checkbox']} ${styles['style-e']}`}>
                                <input type="checkbox" disabled={false}
                                    checked={is_selected_nodes_table_main}
                                    onChange={(e: any) => {updateIsSelectedNodesTableMain(!is_selected_nodes_table_main)}}
                                />
                                <div className={styles['checkbox__body']} style={{}}><span style={is_selected_nodes_table_main ? {color: '#35FCBD', textShadow: '0px 0px 0.5px rgba(0, 0, 0, 0.1)'} : {}}>Selected nodes</span></div>
                                <div className={styles['checkbox__checkmark']}>
                                    <ArrowLeftIcon className={styles['arrow-left-icon-background']}/>
                                    <ArrowRightIcon className={styles['arrow-right-icon-background']}/>
                                    <div className={styles['checkbox__circle']}>
                                        <div className={styles['inside-content']}>
                                            <ArrowLeftIcon className={styles['arrow-left-icon-background']}/>
                                            <ArrowRightIcon className={styles['arrow-right-icon-background']}/>
                                        </div>
                                    </div>
                                </div>
                                <div className={styles['checkbox__body']} style={{}}><span style={!is_selected_nodes_table_main ? {color: '#35FCBD', textShadow: '0px 0px 0.5px rgba(0, 0, 0, 0.1)'} : {}}>Nodes to select</span></div>
                            </label>
                        </div>
                        <button className={styles['refresh-graph-button']}
                            onClick={onRefreshButtonClick}
                            title="Refresh"
                        >
                            <div className={styles['icon-container']}>
                                <RefreshIcon/>
                            </div>
                        </button>
                    </div>
                </div>
                <div className={styles['tables-part']}>
                    <TablesToSelectNodes/>
                </div>
            </div>
        </>
    );
};