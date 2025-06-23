import React from 'react';
import styles from './control-panel.module.scss';
import { EControlType, EMultiLevelFilterMode } from '../../../redux/reducers/discoverGraphs.reducer';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/reducers';
import { discoverGraphsActions } from '../../../redux/actions';
import { ReactComponent as ArrowRightIcon } from './../../../assets/icons-categories/default-icons/arrow-right-icon.svg';
import { ReactComponent as ArrowLeftIcon } from './../../../assets/icons-categories/default-icons/arrow-left-icon.svg';
import { ModeOnView } from './components/mode-on-view/mode-on-view';
import ModeOnGraph from '../../discover-page-components/graphs/modeOnGraph';
import ModeOffGraph from '../../discover-page-components/graphs/modeOffGraph';
import SchemeGraph from '../../discover-page-components/graphs/schemesGraph';
import ParentGraph from '../../discover-page-components/graphs/parentGraph';
import { ModeOffView } from './components/mode-off-view/mode-off-view';
import { SchemeView } from './components/scheme-view/scheme-view';

interface IConrolPanelProps {

}

export const ControlPanel: React.FC<IConrolPanelProps> = (props) => {
    // REDUX
    const control_type: EControlType = useSelector((state: RootState) => state.discoverGraphs.control_type);
    const multi_level_filter_mode: EMultiLevelFilterMode = useSelector((state: RootState) => state.discoverGraphs.multi_level_filter_mode);
    const mode_on_graph: ModeOnGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_on_graph);
    const mode_off_graph: ModeOffGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_off_graph);
    const scheme_graph: SchemeGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.scheme_graph);
    const is_edit_mode_active: boolean = useSelector((state: RootState) => state.discoverGraphs.is_edit_mode_active);
    const selected_graph: {data: ParentGraph | undefined} = useSelector((state: RootState) => state.discoverGraphs.selected_graph);
    // const rendering_types_manager: RenderingTypesManager | undefined = useSelector((state: RootState) => state.discoverGraphs.rendering_types_manager);
    // ACTIONS
    const dispatch = useDispatch();
    const updateControlType = (control_type: EControlType) => {
        dispatch(discoverGraphsActions.updateControlType(control_type));
    };
    const updateIsEditModeActive = (is_edit_mode_active: boolean) => {
        dispatch(discoverGraphsActions.updateIsEditModeActive(is_edit_mode_active));
    };

    const onIsEditModeActiveChange = (e: any) => {
        updateIsEditModeActive(!is_edit_mode_active);
    };

    const onFilterTabTypeChange = (e: any) => {
        if (control_type === EControlType.SCHEME) {
            updateControlType(EControlType.CONTENT);
            if (multi_level_filter_mode === EMultiLevelFilterMode.ON) {
                mode_on_graph?.selectThisGraph();
                selected_graph.data = mode_on_graph;
                mode_on_graph!.updateGraphNodesInfoByEntitiesMethod();
            }
            else {
                mode_off_graph?.selectThisGraph();
                selected_graph.data = mode_off_graph;
                mode_off_graph!.updateGraphNodesInfoByEntitiesMethod();
            }
        }
        else {
            updateControlType(EControlType.SCHEME);
            scheme_graph?.selectThisGraph();
            selected_graph.data = scheme_graph;
            scheme_graph!.updateGraphNodesInfoByEntitiesMethod();
        }
    };

    return (
        <>
            <div className={styles['control-panel']}
                id={'control-panel'}
            >
                <div id='control-panel-dividing-line' className={styles['control-panel-dividing-line']}></div>
                <div className={styles['content']}>
                    <div className={styles['navigate-row']}>
                        <div className={styles['checkbox-container-type']}>
                            <label className={`${styles['checkbox']} ${styles['style-e']}`}>
                                <input type="checkbox" disabled={false}
                                    checked={control_type === EControlType.CONTENT ? true : false}
                                    onChange={onFilterTabTypeChange}
                                />
                                <div className={styles['checkbox__body']} style={{}}><span style={control_type === EControlType.SCHEME ? {color: '#35FCBD', textShadow: '0px 0px 0.5px rgba(0, 0, 0, 0.1)'} : {}}>Scheme-View</span></div>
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
                                <div className={styles['checkbox__body']} style={{}}><span style={control_type === EControlType.CONTENT ? {color: '#35FCBD', textShadow: '0px 0px 0.5px rgba(0, 0, 0, 0.1)'} : {}}>Content-View</span></div>
                            </label>
                        </div>
                        <div className={styles['checkbox-container-mode-type']}>
                            <label className={`${styles['checkbox']} ${styles['style-e']}`}>
                                <input type="checkbox"
                                    checked={is_edit_mode_active}
                                    onChange={onIsEditModeActiveChange}
                                />
                                <div className={styles['checkbox__checkmark']}></div>
                                <div className={styles['checkbox__body']}>Edit mode</div>
                            </label>
                        </div>
                    </div>
                    { control_type === EControlType.CONTENT ?
                        <div className={styles['content-view']}>
                            {multi_level_filter_mode === EMultiLevelFilterMode.ON ? <ModeOnView/>
                                : <ModeOffView/> }
                        </div>
                        : <SchemeView/>
                    }
                </div>
            </div>
        </>
    );
};