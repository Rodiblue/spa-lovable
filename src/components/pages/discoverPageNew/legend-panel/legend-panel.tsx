import React from 'react';
import styles from './legend-panel.module.scss';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/reducers';
import ParentGraph, { IGraphEntityInfo } from '../../discover-page-components/graphs/parentGraph';
// import { ReactComponent as TestIcon } from './../../../assets/icons-categories/default-icons/empty-user-icon.svg';
import { ReactComponent as OpenEyeIcon } from './../../../assets/icons-categories/default-icons/open-eye-icon.svg';
import { ReactComponent as CloseEyeIcon } from './../../../assets/icons-categories/default-icons/disable-eye-icon.svg';
//
import { ReactComponent as OneIcon } from './../../../assets/icons-categories/legend-icons/one-icon.svg';
import { ReactComponent as TwoIcon } from './../../../assets/icons-categories/legend-icons/two-icon.svg';
import { ReactComponent as ThreeIcon } from './../../../assets/icons-categories/legend-icons/three-icon.svg';
import { ReactComponent as FourIcon } from './../../../assets/icons-categories/legend-icons/four-icon.svg';
import { ReactComponent as FiveIcon } from './../../../assets/icons-categories/legend-icons/five-icon.svg';
import { ReactComponent as SixIcon } from './../../../assets/icons-categories/legend-icons/six-icon.svg';
import { ReactComponent as SevenIcon } from './../../../assets/icons-categories/legend-icons/seven-icon.svg';
import { ReactComponent as EightIcon } from './../../../assets/icons-categories/legend-icons/eight-icon.svg';


interface ILegendPanelProps {

}

export const LegendPanel: React.FC<ILegendPanelProps> = (props) => {
    // REDUX
    const is_edit_mode_active: boolean = useSelector((state: RootState) => state.discoverGraphs.is_edit_mode_active);
    // const control_type: EControlType = useSelector((state: RootState) => state.discoverGraphs.control_type);
    // const multi_level_filter_mode: EMultiLevelFilterMode = useSelector((state: RootState) => state.discoverGraphs.multi_level_filter_mode);
    const selected_graph: {data: ParentGraph | undefined} = useSelector((state: RootState) => state.discoverGraphs.selected_graph);
    const graph_nodes_info_by_entities: Map<string, IGraphEntityInfo> = useSelector((state: RootState) => state.discoverGraphs.graph_nodes_info_by_entities);
    // STATE
    const [is_legend_opened, set_is_legend_opened] = React.useState<boolean>(true);
    const [number_of_nodes, set_number_of_nodes] = React.useState<number>(0);
    const [number_of_edges, set_number_of_edges] = React.useState<number>(0);

    const getLegendIconSvg = (icon_id: string, entity_color: string) => {
        switch (icon_id) {
            case '0':
                return <OneIcon/>
            case '1':
                return <TwoIcon/>
            case '2':
                return <ThreeIcon/>
            case '3':
                return <FourIcon/>
            case '4':
                return <FiveIcon/>
            case '5':
                return <SixIcon/>
            case '6':
                return <SevenIcon/>
            case '7':
                return <EightIcon/>
            default:
                return <div className={styles['no-image-icon']}
                    style={{backgroundColor: `${entity_color}`}}
                ></div>
        }
    };

    const onChangeVisibilityClick = (entity_name: string) => {
        selected_graph.data?.updateEntityVisibility(entity_name);
    };

    const renderLegendElements = () => {
        const legend_elements: any[] = [];
        graph_nodes_info_by_entities.forEach((entity_info: IGraphEntityInfo, key: string) => {
            legend_elements.push(
                <div key={key}
                    className={styles['legend-element']}
                >
                    <div className={styles['left-part']}>
                        <div className={styles['icon-container']}>
                            {getLegendIconSvg(entity_info.entity_icon_id, entity_info.entity_color)}
                            <div className={styles['color-container']}
                                style={{backgroundColor: selected_graph.data?.getEntitiesData().every_entity_data.get(key)?.entity_color}}
                            />
                        </div>
                        <div className={styles['text-info-container']}>
                            <div className={styles['entity-name']}>{key}</div>
                            <div className={styles['number-of-entity-elements']}>Number of objects: {entity_info.nodes_info_by_id.size}</div>
                        </div>
                    </div>
                    <div className={styles['right-part']}>
                        <button className={styles['entity-visibility-button']}
                            onClick={(e: any) => {onChangeVisibilityClick(key)}}
                        >
                            <div className={styles['icon-container']}>
                                {entity_info.is_visible ?
                                    <OpenEyeIcon/>
                                    :
                                    <CloseEyeIcon/>
                                }
                            </div>
                        </button>
                    </div>
                </div>
            );
        })
        return legend_elements;
    };

    React.useEffect(() => {
        if (selected_graph.data !== undefined) {
            set_number_of_nodes(selected_graph.data.getGraphComponent().graph.nodes.size);
            set_number_of_edges(selected_graph.data.getGraphComponent().graph.edges.size);
        }
    }, [graph_nodes_info_by_entities]);

    return (
        <>
            <div className={is_legend_opened ? `${styles['legend-panel']} ${styles['opened']}` : styles['legend-panel']}
                draggable="false"
                id={'legend-panel'}
            >
                <div className={styles['one-row']}>
                    <div className={styles['nodes-amount']}>Nodes: {number_of_nodes}</div>
                    <div className={styles['edges-amount']}>Edges: {number_of_edges}</div>
                </div>
                <button className={styles['legend-button']}
                    onClick={(e: any) => {set_is_legend_opened(!is_legend_opened)}}
                >
                    <div className={styles['text']}>LEGEND</div>
                </button>
                <div className={styles['elements-container']}>
                    {renderLegendElements()}
                </div>
                <div className={styles['edit-mode-panel']}
                    id={'legend-panel-edit-mode'}
                    draggable="false"
                    style={is_edit_mode_active ? {visibility: 'visible'} : {visibility: 'hidden'}}
                ></div>
            </div>
        </>
    );
};