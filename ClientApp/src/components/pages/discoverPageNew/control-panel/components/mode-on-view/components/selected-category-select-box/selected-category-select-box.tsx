import React from 'react';
import styles from './selected-category-select-box.module.scss';
import ModeOnGraph from '../../../../../../discover-page-components/graphs/modeOnGraph';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../../redux/reducers';
import { ReactComponent as ArrowBottomIcon } from './../../../../../../../assets/icons-categories/default-icons/arrow-bottom-icon.svg';
import { IDecisionPoolObject } from '../../../../../../../redux/reducers/decisionPool.reducer';
import { IGraphEntityInfo } from '../../../../../../discover-page-components/graphs/parentGraph';

interface ISelectedCategorySelectBoxProps {

}

export const SelectedCategorySelectBox: React.FC<ISelectedCategorySelectBoxProps> = (props) => {
    // REDUX
    const mode_on_graph: ModeOnGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_on_graph);
    // const selected_category: string = useSelector((state: RootState) => state.discoverGraphs.selected_category);
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    const graph_nodes_info_by_entities: Map<string, IGraphEntityInfo> = useSelector((state: RootState) => state.discoverGraphs.graph_nodes_info_by_entities);
    // STATE
    const [selected_categories_list, set_selected_categories_list] = React.useState<string[]>([]);
    // ACTION
    // const dispatch = useDispatch();
    // const updateSelectedCategory = (selected_category: string) => {
    //     dispatch(discoverGraphsActions.updateSelectedCategory(selected_category));
    // };

    const onButtonClick = (category: string) => {
        if (mode_on_graph!.getSelectedCategory() !== category) {
            mode_on_graph?.changeSelectedCategory(category, decisionPoolData);
            const new_categories_list: string[] = [];
            new_categories_list.push(category);
            mode_on_graph?.getCategoryList().forEach((category_name: string) => {
                if (category !== category_name) {
                    new_categories_list.push(category_name);
                }
            });
            set_selected_categories_list(new_categories_list);
        }
    };

    const selectBoxButtonRender = (category: string, key: number): JSX.Element => {
        return (
            <div key={key} className={styles['select-box-button']}>
                <div className={styles['button-content']}>
                    <div className={styles['text']}>{category === '' ? 'select category' : category}</div>
                    <div className={styles['icon-container']}>
                        <ArrowBottomIcon/>
                    </div>
                </div>
                <input className={styles['blocking-glass']}
                    onMouseDown={(e: any) => {onButtonClick(category)}}
                />
            </div>
        );
    };

    React.useEffect(() => {
        const new_categories_list: string[] = [];
        if (mode_on_graph !== undefined) {
            new_categories_list.push(mode_on_graph!.getSelectedCategory());
            mode_on_graph.getCategoryList().forEach((category_name: string) => {
                if (mode_on_graph!.getSelectedCategory() !== category_name) {
                    new_categories_list.push(category_name);
                }
            });
        }
        set_selected_categories_list(new_categories_list);
    }, [graph_nodes_info_by_entities]);
    
    return (
        <>
            <button className={styles['select-box']}>
                <div className={styles['content']}>
                    {selected_categories_list.map((entity: string, index: number) => {
                        return (
                            selectBoxButtonRender(entity, index)
                        );
                    })}
                </div>
            </button>
        </>
    );
};