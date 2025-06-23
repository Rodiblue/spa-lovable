import React from 'react';
import { useSelector } from 'react-redux';
import styles from './graph-selection-popup.module.scss';
import { GraphFunctionCard } from './components/graph-function-card/graph-function-card'
import { ICsFunction, IDataGraphInstance } from '../../../models';
import { RootState } from '../../../redux/reducers';

interface IGraphSelectionPopupProps {
}

export const GraphSelectionPopup: React.FC<IGraphSelectionPopupProps> = (props) => {
    // REDUX
    // reducers
    const dataGraphInstances: IDataGraphInstance[] | undefined = useSelector((state: RootState) => state.dataGraph.dataGraphInstances);
    
    const is_graph_selection_popup_visible: boolean = useSelector((state: RootState) => state.discoverGraphs.is_graph_selection_popup_visible);
    const selectedGraphFunction: {value: ICsFunction | undefined} = useSelector((state: RootState) => state.csFunctions.selectedGraphFunction);
    // actions
    // STATE
    const [selected__discover_function_card, set_selected_discover_function_card] = React.useState<ICsFunction | undefined>(undefined);

    React.useEffect(() => {
        set_selected_discover_function_card(selectedGraphFunction.value);
    }, []);

    return (
        <>
            <div className={styles['graph-selection-popup']}
                style={is_graph_selection_popup_visible ? {visibility: 'visible'} : {visibility: 'hidden'}}
            >
                <div className={styles['graph-selection-container']}>
                    <div className={styles['header']}>
                        <div className={styles['title-two']}>Select item for the next step</div>
                    </div>
                    <div className={styles['body']}>
                        <div className={styles['functions-card-container']}>
                            {
                                dataGraphInstances !== undefined ? 
                                dataGraphInstances.map((dataGraphInstance: IDataGraphInstance, index: number) => (
                                    <GraphFunctionCard dataGraphInstance={dataGraphInstance} key={index}
                                        selected__discover_function_card={selected__discover_function_card}
                                        set_selected_discover_function_card={set_selected_discover_function_card}
                                    />
                                ))
                                :
                                <div>No Data</div>
                            }
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}