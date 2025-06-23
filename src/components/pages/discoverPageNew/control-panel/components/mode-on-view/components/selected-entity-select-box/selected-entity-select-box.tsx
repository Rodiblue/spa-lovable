import React from 'react';
import styles from './selected-entity-select-box.module.scss';
import ModeOnGraph from '../../../../../../discover-page-components/graphs/modeOnGraph';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../../redux/reducers';
import { ReactComponent as ArrowBottomIcon } from './../../../../../../../assets/icons-categories/default-icons/arrow-bottom-icon.svg';
import { IGraphEntityInfo } from '../../../../../../discover-page-components/graphs/parentGraph';

interface ISelectedEntitySelectBoxProps {

}

export const SelectedEntitySelectBox: React.FC<ISelectedEntitySelectBoxProps> = (props) => {
    // REDUX
    const mode_on_graph: ModeOnGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_on_graph);
    // const selected_entity: string = useSelector((state: RootState) => state.discoverGraphs.selected_entity);
    const graph_nodes_info_by_entities: Map<string, IGraphEntityInfo> = useSelector((state: RootState) => state.discoverGraphs.graph_nodes_info_by_entities);
    // STATE
    const [selected_entities_list, set_selected_entities_list] = React.useState<string[]>([]);
    // ACTION
    // const dispatch = useDispatch();
    // const updateSelectedEntity = (selected_entity: string) => {
    //     dispatch(discoverGraphsActions.updateSelectedEntity(selected_entity));
    // };

    const onButtonClick = (entity: any) => {
        if (mode_on_graph!.getSelectedEntity() !== entity) {
            mode_on_graph!.setSelectedEntity(entity);
            const new_selected_entities_list: string[] = [];
            new_selected_entities_list.push(entity);
            mode_on_graph!.updateGraphNodesInfoByEntitiesMethod();
            mode_on_graph!.getEntitiesData().entitie_names.forEach((entity_one: string) => {
                if (mode_on_graph!.getSelectedEntity() !== entity_one) {
                    new_selected_entities_list.push(entity_one);
                }
            });
            set_selected_entities_list(new_selected_entities_list);
        }
    };

    const selectBoxButtonRender = (entity: string, key: number): JSX.Element => {
        return (
            <div key={key} className={styles['select-box-button']}>
                <div className={styles['button-content']}>
                    <div className={styles['text']}>{entity}</div>
                    <div className={styles['icon-container']}>
                        <ArrowBottomIcon/>
                    </div>
                </div>
                <input className={styles['blocking-glass']}
                    onMouseDown={(e: any) => {onButtonClick(entity)}}
                />
            </div>
        );
    };

    React.useEffect(() => {
        const new_selected_entities_list: string[] = [];
        if (mode_on_graph !== undefined) {
            new_selected_entities_list.push(mode_on_graph!.getSelectedEntity());
            mode_on_graph.getEntitiesData().entitie_names.forEach((entity: string) => {
                if (mode_on_graph!.getSelectedEntity() !== entity) {
                    new_selected_entities_list.push(entity);
                }
            });
        }
        set_selected_entities_list(new_selected_entities_list);
    }, [graph_nodes_info_by_entities]);
    
    return (
        <>
            <button className={styles['select-box']}>
                <div className={styles['content']}>
                    {selected_entities_list.map((entity: string, index: number) => {
                        return (
                            selectBoxButtonRender(entity, index)
                        );
                    })}
                </div>
            </button>
        </>
    );
};