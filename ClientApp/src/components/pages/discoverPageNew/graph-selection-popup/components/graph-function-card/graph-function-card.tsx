import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ICsFunction, IDataGraphInstance, IWorkspace } from '../../../../../models';
import { RootState } from '../../../../../redux/reducers';
import styles from './graph-function-card.module.scss';
import NoGraphImg from './../../../../../assets/icons-categories/image-icons/no-graph-image.png';
import { ReactComponent as RightArrowIcon } from './../../../../../assets/icons-categories/default-icons/launch-3-icon.svg';
import { csFunctionActions, discoverGraphsActions } from '../../../../../redux/actions';
import { csTaskService } from '../../../../../services';
import { ReactComponent as ErrorStatusIcon } from './../../../../../assets/icons-categories/default-icons/error-status-icon.svg';
import { ReactComponent as InProgressStatusIcon } from './../../../../../assets/icons-categories/default-icons/in-progress-status.svg';
import { ReactComponent as SuccessStatusIcon } from './../../../../../assets/icons-categories/default-icons/success-status-icon.svg';

interface IGraphFunctionCardProps {
    dataGraphInstance: IDataGraphInstance;
    selected__discover_function_card: ICsFunction | undefined;
    set_selected_discover_function_card: Function;
}

export const GraphFunctionCard: React.FC<IGraphFunctionCardProps> = (props) => {
    // REDUX
    // reducers
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    const dataGraphInstances: IDataGraphInstance[] | undefined = useSelector((state: RootState) => state.dataGraph.dataGraphInstances);
    // const dataGraphInstance: IDataGraphInstance | undefined = useSelector((state: RootState) => state.dataGraph.dataGraphInstance);
    const graph_data_loading: {loading: boolean; graph_function_id: string} = useSelector((state: RootState) => state.discoverGraphs.graph_data_loading);
    const selectedGraphFunction: {value: ICsFunction | undefined} = useSelector((state: RootState) => state.csFunctions.selectedGraphFunction);
    const csWsFunctions: ICsFunction[] = useSelector((state: RootState) => state.csFunctions.csWsFunctions);
    // actions
    const dispatch = useDispatch();
    // const setDataGraphInstance: (graphInstance: IDataGraphInstance) => void = ((graphInstance: IDataGraphInstance) => {
    //     const getFunction = dataGraphActions.setDataGraphInstance(graphInstance);
    //     getFunction(dispatch);
    // }); 
    const updateSelectedGraphFunction: (selectedGraphFunction: {value: ICsFunction | undefined}) => void = ((selectedGraphFunction: {value: ICsFunction | undefined}) => {
        const getFunction = csFunctionActions.updateSelectedGraphFunction(selectedGraphFunction);
        getFunction(dispatch);
    });
    const updateGraphDataLoading: (graph_data_loading: {loading: boolean; graph_function_id: string}) => void = ((graph_data_loading: {loading: boolean; graph_function_id: string}) => {
        const getFunction = discoverGraphsActions.updateGraphDataLoading(graph_data_loading);
        getFunction(dispatch);
    });
    const updateIsGraphSelectionPopupVisible = ((is_graph_selection_popup_visible: boolean) => {
        const getFunction = discoverGraphsActions.updateIsGraphSelectionPopupVisible(is_graph_selection_popup_visible);
        getFunction(dispatch);
    })
    const cleanDiscoverGraphsData: () => void = (() => {
        const getFunction = discoverGraphsActions.refreshAllData();
        getFunction(dispatch);
    });
    // const removeDataGraphInstance: (dataGraphInstance: IDataGraphInstance, showMessage: boolean) => void = ((dataGraphInstance: IDataGraphInstance, showMessage: boolean) => {
    //     const getFunction = dataGraphActions.removeDataGraphInstance(dataGraphInstance, showMessage);
    //     getFunction(dispatch);
    // });
    // STATE
    const [graph_function, set_graph_function] = React.useState<ICsFunction | undefined>(undefined);
    const [function_status, set_function_status] = React.useState<number>(4);


    React.useEffect(() => {
        getCustomDataGridStore();
    }, []);

    React.useEffect(() => {
        let new_graph_function: ICsFunction | undefined = undefined;
        csWsFunctions.forEach((csWsFunction: ICsFunction) => {
            if (props.dataGraphInstance.functionId === csWsFunction.id) {
                new_graph_function = csWsFunction;
            }
        });
        set_graph_function(new_graph_function);

    }, [csWsFunctions]);

    const getCustomDataGridStore = async () => {
        let customDataGridStoreA: any[] = [];
        // const entries = this.state.functionsTasks;
        // const functionTasks = await csTaskService.getCsTaskList({ workspaceId: this.props.selectedWorkspace?.id });
        const functionTaskss = await csTaskService.getCsTaskList({ workspaceId: selectedWorkspace?.id });
        const entries = functionTaskss.data;
        const csWsFunctionsV = csWsFunctions;
        csWsFunctionsV.forEach((func: any) => {
            if (func.id === props.dataGraphInstance.functionId) {
                const functionsTasks = entries.filter((task: any) => task.operationId === func.id);
                let calculationStatus = 0;
                if (functionsTasks.length !== 0) {
                    const task: any = functionsTasks[0];
                    if (task.csTaskStatusName === 'finished') {
                        calculationStatus = 1;
                    }
                    else if (task.csTaskStatusName === 'canceled') {
                        calculationStatus = 2;
                    }
                }
                const customFunc = {...func, calculationStatus: calculationStatus};
                customDataGridStoreA.push(customFunc);
                set_function_status(calculationStatus);
            }
        });
    };

    const onLaunchClick = (e: any) => {
        updateIsGraphSelectionPopupVisible(false);
    };
    
    const onStopClick = (e: any) => {
        updateGraphDataLoading({loading: false, graph_function_id: ''});
    };

    const onLoadClick = (e: any) => {
        if (function_status === 1) {
            selectedGraphFunction.value = graph_function;
            updateSelectedGraphFunction({value: graph_function});
            cleanDiscoverGraphsData();
            updateGraphDataLoading({loading: true, graph_function_id: graph_function!.id});
        }
    };

    const onCardClick = (e: any) => {
        if (selectedGraphFunction.value === undefined || selectedGraphFunction.value.id !== graph_function!.id) {
            // setDataGraphInstance(props.dataGraphInstance);
            // selectedGraphFunction.value = graph_function;
            // updateSelectedGraphFunction({value: graph_function});
            props.set_selected_discover_function_card(graph_function); 
        }
        console.debug(dataGraphInstances);
        // if (props.dataGraphInstance !== dataGraphInstance) {
        //     setDataGraphInstance(props.dataGraphInstance);
        // }
    };

    return (
        <>
            <div className={(props.selected__discover_function_card !== undefined && props.selected__discover_function_card.id === props.dataGraphInstance.functionId) ? `${styles['function-card']} ${styles['focused']}` : styles['function-card']}
                onClick={onCardClick}
            >
                <div className={styles['image-box']}>
                    <img className={styles['graph-image']} src={NoGraphImg} alt="Graph Image"/>
                </div>
                <div className={styles['section-two']}>
                    <div className={styles['function-name-box']}>
                        <div className={styles['function-name']}>{graph_function !== undefined ? graph_function.name : 'Loading...'}</div>
                    </div>
                    <div className={styles['function-status']}>
                            {function_status === 0
                                ?
                                <InProgressStatusIcon/>
                                :
                                function_status === 1
                                ?
                                <SuccessStatusIcon/>
                                :
                                function_status === 2
                                ?
                                <ErrorStatusIcon/>
                                :
                                null
                            }
                            {/* <div className={`${styles['status-icon']} ${function_status === 0 ? styles['status-in-progress'] : function_status === 1 ? styles['status-success'] : function_status === 2 ? styles['status-error'] : ''}`}></div> */}
                        </div>
                </div>
                <div className={styles['information-section']}>
                    <div className={styles['information-part']}>
                        <div className={styles['last-seen-container']}>
                            <div className={styles['last-seen-title-container']}>
                                <div className={styles['last-seen-title']}>last seen</div>
                            </div>
                            <div className={styles['last-seen-data-container']}>
                                <div className={styles['last-seen-data']}>Yesterday</div>
                            </div>
                        </div>
                    </div>
                    <div className={styles['buttons-part']}>
                        {graph_data_loading.loading && graph_function !== undefined && graph_function.id === graph_data_loading.graph_function_id
                            ?
                            <div className={styles['loading-icon-container']}>
                                <div className='dx-icon-refresh'></div>
                            </div>
                            :
                            <></>
                        }
                        {!graph_data_loading.loading && graph_function !== undefined && graph_function.id === graph_data_loading.graph_function_id
                            ?
                            <button className={`${styles['button']} ${styles['launch']}`}
                                onClick={onLaunchClick}
                                disabled={graph_function === undefined}
                            >
                                <div className={styles['button-text']}>Launch</div>
                                <div className={styles['button-icon-container']}>
                                    <RightArrowIcon/>
                                </div>
                            </button>
                            :
                            <></>
                        }
                        {!graph_data_loading.loading && graph_function !== undefined && graph_function.id !== graph_data_loading.graph_function_id
                            ?
                            <button className={`${styles['button']} ${styles['launch']}`}
                                onClick={onLoadClick}
                                disabled={function_status !== 1}
                            >
                                <div className={styles['button-text']}>Load</div>
                                <div className={styles['button-icon-container']}>
                                    <RightArrowIcon/>
                                </div>
                            </button>
                            :
                            <></>
                        }
                        {graph_data_loading.loading && graph_function !== undefined && graph_function.id === graph_data_loading.graph_function_id
                            ?
                            <button className={`${styles['button']} ${styles['launch']}`}
                                onClick={onStopClick}
                                disabled={graph_function === undefined}
                            >
                                <div className={styles['button-text']}>Stop</div>
                                <div className={styles['button-icon-container']}>
                                    <RightArrowIcon/>
                                </div>
                            </button>
                            :
                            <></>
                        }
                        {graph_data_loading.loading && graph_function !== undefined && graph_function.id !== graph_data_loading.graph_function_id
                            ?
                            <button className={`${styles['button']} ${styles['launch']}`}
                                onClick={onLoadClick}
                                disabled={graph_function === undefined}
                            >
                                <div className={styles['button-text']}>Load</div>
                                <div className={styles['button-icon-container']}>
                                    <RightArrowIcon/>
                                </div>
                            </button>
                            :
                            <></>
                        }
                    </div>
                </div>
            </div>
        </>
    );
}