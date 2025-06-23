import React from 'react';
import styles from './main-entity-select-box.module.scss';
import { ReactComponent as ArrowBottomIcon } from './../../../../../../../assets/icons-categories/default-icons/arrow-bottom-icon.svg';
import { ReactComponent as KeyIcon } from './../../../../../../../assets/icons-categories/default-icons/key-icon.svg';
import ModeOnGraph from '../../../../../../discover-page-components/graphs/modeOnGraph';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../../../redux/reducers';
import { discoverGraphsActions } from '../../../../../../../redux/actions';
import { IDecisionPoolObject } from '../../../../../../../redux/reducers/decisionPool.reducer';

interface ISelectBox {
}

export const MainEntitySelectBox: React.FC<ISelectBox> = (props) => {
    // REDUX
    const mode_on_graph: ModeOnGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_on_graph);
    const main_entity: string = useSelector((state: RootState) => state.discoverGraphs.main_entity);
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    // STATE
    const [main_entities_list, set_main_entities_list] = React.useState<string[]>([]);
    // ACTION
    const dispatch = useDispatch();
    const updateMainEntity = (main_entity: string) => {
        dispatch(discoverGraphsActions.updateMainEntity(main_entity));
    };
    const updateSelectedEntity = (selected_entity: string) => {
        dispatch(discoverGraphsActions.updateSelectedEntity(selected_entity));
    };
    const updateIsSelectedNodesTableMain = (is_selected_nodes_table_main: boolean) => {
        dispatch(discoverGraphsActions.updateIsSelectedNodesTableMain(is_selected_nodes_table_main));
    };

    const onButtonClick = (entity: any) => {
        if (main_entity !== entity) {
            // mode_on_graph!.setMainEntity(entity);
            mode_on_graph?.changeMainEntity(entity, decisionPoolData);
            updateMainEntity(entity);
            updateSelectedEntity(entity);
            updateIsSelectedNodesTableMain(mode_on_graph?.getGraphNodesInfoByEntities().get(entity)!.is_selected_nodes_table_main!);
            const new_main_entities_list: string[] = [];
            new_main_entities_list.push(entity);
            mode_on_graph!.getEntitiesData().entitie_names.forEach((entity_one: string) => {
                if (mode_on_graph!.getMainEntity() !== entity_one) {
                    new_main_entities_list.push(entity_one);
                }
            });
            set_main_entities_list(new_main_entities_list);
        }
    };

    const selectBoxButtonRender = (entity: string, key: number): JSX.Element => {
        return (
            <div key={key} className={styles['select-box-button']}>
                <div className={styles['button-content']}>
                    <div className={styles['icon-container']}>
                        <KeyIcon/>
                    </div>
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
        const new_main_entities_list: string[] = [];
        if (mode_on_graph !== undefined) {
            new_main_entities_list.push(main_entity);
            mode_on_graph.getEntitiesData().entitie_names.forEach((entity: string) => {
                if (main_entity !== entity) {
                    new_main_entities_list.push(entity);
                }
            });
        }
        set_main_entities_list(new_main_entities_list);
    }, [main_entity]);

    return (
        <>
            <button className={styles['select-box']}>
                <div className={styles['content']}>
                    {main_entities_list.map((entity: string, index: number) => {
                        return (
                            selectBoxButtonRender(entity, index)
                        );
                    })}
                </div>
            </button>
        </>
    );
};