import React from 'react';
import styles from './mode-on-view.module.scss';
import { TablesToSelectNodes } from './components/tables-to-select-nodes/tables-to-select-nodes';
import { useDispatch, useSelector } from 'react-redux';
import { discoverGraphsActions } from '../../../../../redux/actions';
import { EMultiLevelFilterMode } from '../../../../../redux/reducers/discoverGraphs.reducer';
import { RootState } from '../../../../../redux/reducers';
// import { ReactComponent as ChartIcon } from './../../../../../assets/icons-categories/default-icons/chart-icon.svg';
import { MainEntitySelectBox } from './components/main-entity-select-box/main-entity-select-box';
import { SelectedEntitySelectBox } from './components/selected-entity-select-box/selected-entity-select-box';
import { ReactComponent as PlusIcon } from './../../../../../assets/icons-categories/default-icons/plus-with-circle-icon.svg';
import { ReactComponent as AddToDecisionPoolIcon } from './../../../../../assets/icons-categories/default-icons/decision-pool-1-icon.svg';
import { ReactComponent as ArrowRightIcon } from './../../../../../assets/icons-categories/default-icons/arrow-right-icon.svg';
import { ReactComponent as ArrowLeftIcon } from './../../../../../assets/icons-categories/default-icons/arrow-left-icon.svg';
import { ReactComponent as RefreshIcon } from './../../../../../assets/icons-categories/default-icons/reload-reverse-icon.svg';
import ModeOnGraph from '../../../../discover-page-components/graphs/modeOnGraph';
import { SelectedCategorySelectBox } from './components/selected-category-select-box/selected-category-select-box';
import { CreateCategoryPopup } from './components/create-category-popup/create-category-popup';
import { SaveDataPopup } from './components/save-data-popup/save-data-popup';
import ModeOffGraph from '../../../../discover-page-components/graphs/modeOffGraph';
import ParentGraph from '../../../../discover-page-components/graphs/parentGraph';
//import { exportDataGrid } from 'devextreme/exporter/exceljs/excelExporter';
import { ExportButton } from './components/export-button/export-button';

interface IModeOnViewProps {

}

export const ModeOnView: React.FC<IModeOnViewProps> = (props) => {
    // REDUX
    const multi_level_filter_mode: EMultiLevelFilterMode = useSelector((state: RootState) => state.discoverGraphs.multi_level_filter_mode);
    const mode_on_graph: ModeOnGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_on_graph);
    const is_selected_nodes_table_main: boolean = useSelector((state: RootState) => state.discoverGraphs.is_selected_nodes_table_main);
    const mode_off_graph: ModeOffGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_off_graph);
    const selected_graph: {data: ParentGraph | undefined} = useSelector((state: RootState) => state.discoverGraphs.selected_graph);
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
    const [is_create_category_popup_visible, set_is_create_category_popup_visible] = React.useState<boolean>(false);
    const [is_save_data_popup_visible, set_is_save_data_popup_visible] = React.useState<boolean>(false);
    const [link_on_table] = React.useState<{link: any;}>({link: {}});
    // const [objUrl, setObjUrl] = React.useState<string>();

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

    const onOpenCreateCategoryPopupClick = (e: any) => {
        set_is_create_category_popup_visible(true);
    }

    const onRefreshButtonClick = (e: any) => {
        mode_on_graph?.clearGraphData();
        updateSelectedCategory('');
    };

    return (
        <>
            <div className={styles['mode-on-view']}>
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
                            onClick={onExportButtonClick}
                            // disabled={true}
                        >
                            <div className={styles['button-icon-container']}>
                                <ChartIcon/>
                                <div className='dx-icon-export'></div>
                            </div>
                            <div className={styles['button-text']}>Export</div>
                        </button> */}
                    </div>
                    <div className={styles['row-two']}>
                        <div className={styles['left-part']}>
                            <div className={styles['select-box-container']}>
                                <div className={styles['select-box-title']}>Main Entity</div>
                                <MainEntitySelectBox/>
                            </div>
                            <div className={styles['select-box-container']}>
                                <div className={styles['select-box-title']}>Selected Entity</div>
                                <SelectedEntitySelectBox/>
                            </div>
                        </div>
                        <div className={styles['right-part']}>
                            <div className={styles['select-box-container']}>
                                <div>
                                    <div className={styles['select-box-title']}>Select category</div>
                                    <SelectedCategorySelectBox/>
                                </div>
                                <button className={styles['open-create-category-popup-button']}
                                    onClick={onOpenCreateCategoryPopupClick}
                                >
                                    <div className={styles['icon-container']}>
                                        <PlusIcon/>
                                    </div>
                                </button>
                            </div>
                        </div>
                        <button className={styles['open-addelement-to-decision-pool-popup-button']}
                            onClick={(e: any) => {set_is_save_data_popup_visible(true)}}
                        >
                            <div className={styles['icon-container']}>
                                <AddToDecisionPoolIcon/>
                            </div>
                        </button>
                    </div>
                    <div className={styles['three-row']}>
                        <div className={styles['checkbox-container-type']}>
                            <label className={`${styles['checkbox']} ${styles['style-e']}`}>
                                <input type="checkbox" disabled={false}
                                    checked={!is_selected_nodes_table_main}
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
                        <div className={styles['buttons-menu']}>
                            <ExportButton/>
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
                </div>
                <div className={styles['tables-part']}>
                    <TablesToSelectNodes
                        link_on_table={link_on_table}
                    />
                </div>
            </div>
            <CreateCategoryPopup
                popupVisible={is_create_category_popup_visible}
                closePopup={set_is_create_category_popup_visible}
            />
            <SaveDataPopup
                popupVisible={is_save_data_popup_visible}
                closePopup={set_is_save_data_popup_visible}
            />
        </>
    );
};