import React from 'react';
import styles from './selected-entity-select-box.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../../../redux/reducers';
import { ReactComponent as ArrowBottomIcon } from './../../../../../../../assets/icons-categories/default-icons/arrow-bottom-icon.svg';
import { discoverGraphsActions } from '../../../../../../../redux/actions';
import ModeOffGraph from '../../../../../../discover-page-components/graphs/modeOffGraph';

interface ISelectedEntitySelectBoxProps {

}

export const SelectedEntitySelectBox: React.FC<ISelectedEntitySelectBoxProps> = (props) => {
    // REDUX
    const mode_off_graph: ModeOffGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_off_graph);
        const selected_entity: string = useSelector((state: RootState) => state.discoverGraphs.selected_entity);
    // STATE
    const [selected_entities_list, set_selected_entities_list] = React.useState<string[]>([]);
    // ACTION
    const dispatch = useDispatch();
    const updateSelectedEntity = (selected_entity: string) => {
        dispatch(discoverGraphsActions.updateSelectedEntity(selected_entity));
    };

    const onButtonClick = (entity: any) => {
        if (mode_off_graph!.getSelectedEntity() !== entity) {
            mode_off_graph!.setSelectedEntity(entity);
            updateSelectedEntity(entity);
            const new_selected_entities_list: string[] = [];
            new_selected_entities_list.push(entity);
            mode_off_graph!.getEntitiesData().entitie_names.forEach((entity_one: string) => {
                if (mode_off_graph!.getSelectedEntity() !== entity_one) {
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
        if (mode_off_graph !== undefined) {
            new_selected_entities_list.push(mode_off_graph!.getSelectedEntity());
            mode_off_graph.getEntitiesData().entitie_names.forEach((entity: string) => {
                if (mode_off_graph!.getSelectedEntity() !== entity) {
                    new_selected_entities_list.push(entity);
                }
            });
        }
        set_selected_entities_list(new_selected_entities_list);
    }, [selected_entity]);
    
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