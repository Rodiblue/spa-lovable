import React from 'react';
import styles from './workplaceSpace.module.scss';
import { MynrButton } from '../../../../../../../templates/mynrButton/mynrButton';
import LayersIcon from './../../../../../../../../assets/sideMenu/stack-simple-24.svg';
import RemoveIcon from './../../../../../../../../assets/sideMenu/remove-16.svg';
import PlusIcon from './../../../../../../../../assets/sideMenu/plus-20.svg';
import SearchIcon from './../../../../../../../../assets/sideMenu/search-02-24.svg';
import GridIcon from './../../../../../../../../assets/sideMenu/grid-16.svg';
import ListIcon from './../../../../../../../../assets/sideMenu/list-16.svg';
import OutlineIcon from './../../../../../../../../assets/sideMenu/outline-24.svg';
import { IProject, IWorkspace } from '../../../../../../../../models';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../../../../redux/reducers';
import { workspaceActions } from '../../../../../../../../redux/actions/workspace.action';
import { dataGraphActions } from '../../../../../../../../redux/actions';

interface IWorkplaceSpaceProps {
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
}

const enum ECardsType {
    GRID,
    LIST
}

export const WorkplaceSpace: React.FC<IWorkplaceSpaceProps> = (props) => {
    // REDUX
    const dispatch = useDispatch();
    const selectedProject: IProject | undefined = useSelector((state: RootState) => state.appData.selectedProject);
    const selectWorkspace = (project: IProject, workspace: IWorkspace) => {
        dispatch(workspaceActions.selectWorkspace(project, workspace));
    }
    const getDataGraphInstances = (workspaceId: string, showMessage: boolean = false) => {
        dispatch(dataGraphActions.getDataGraphInstances(workspaceId, showMessage));
    }
    // STATE
    const [cardsType, setCardsType] = React.useState<ECardsType>(ECardsType.GRID);
    const [searchText, setSearchText] = React.useState<string>('');
    const [filteringSolutions, setFilteringSolutions] = React.useState<IWorkspace[]>([]);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(event.target.value);
    };

    const onSelctedWorkplaceClick = (solution: IWorkspace) => {
        if (true) {
            selectWorkspace(selectedProject!, solution)
            getDataGraphInstances(solution.id);
        }
    };

    const getWorkplaceComponents = (): JSX.Element[] => {
        const sphereComponents: JSX.Element[] = [];
        filteringSolutions.forEach((solution: IWorkspace, index: number) => {
            sphereComponents.push(
                <div className={styles['card']}
                    key={index}
                >
                    <div className={styles['card-content']}>
                        <div className={styles['info-container']}>
                            <div className={styles['title-row']}>
                                <div className={styles['before-part']}>
                                    <div className={styles['title']}>{solution.name}</div>
                                    <div className={styles['description']}>{solution.name}</div>
                                </div>
                                <div className={styles['after-part']}>
                                    {cardsType === ECardsType.GRID ?
                                        <button className={styles['edit-button']}>
                                            <OutlineIcon/>
                                        </button>
                                        :
                                        <></>
                                    }
                                </div>
                            </div>
                            {cardsType === ECardsType.GRID ?
                                <div className={styles['split-row']}></div>
                                :
                                <></>
                            }
                        </div>
                        <div className={styles['buttons-container']}>
                            <div className={styles['before-part']}>
                                {cardsType === ECardsType.LIST ?
                                    <button className={styles['edit-button']}>
                                        <OutlineIcon/>
                                    </button>
                                    :
                                    <></>
                                }
                            </div>
                            <div className={styles['after-part']}>
                                <MynrButton
                                    onClick={(e: any) => {onSelctedWorkplaceClick(solution)}}
                                    text='Data pipeline'
                                    buttonSize={cardsType === ECardsType.LIST ? 'XS' : 'small'}
                                    buttonStyle='primary'
                                    buttonColor='primary-color'
                                    // width='100%'
                                />
                                <MynrButton
                                    onClick={(e: any) => {onSelctedWorkplaceClick(solution)}}
                                    text='Launch'
                                    buttonSize={cardsType === ECardsType.LIST ? 'XS' : 'small'}
                                    buttonStyle='tertiary'
                                    buttonColor='primary-color'
                                    // width='100%'
                                />
                            </div>
                        </div>
                    </div>
                </div>
            );
        });
        return sphereComponents;
    };

    React.useEffect(() => {
        let newFilteringSolutions: IWorkspace[] = [];
        if (selectedProject !== undefined) {
            selectedProject.workspaces.forEach((solution: IWorkspace) => {
                if (solution.name.toLowerCase().startsWith(searchText.toLowerCase())) {
                    newFilteringSolutions.push(solution);
                }
            });
            if (searchText === '') {
                newFilteringSolutions = selectedProject.workspaces;
            }
            setFilteringSolutions(newFilteringSolutions);
        }
    }, [searchText, selectedProject]);

    return (
        <div className={styles['workplace-space']}>
            <div className={styles['header']}>
                <div className={styles['before-part']}>
                    <div className={styles['section-icon-container']}>
                        <LayersIcon/>
                    </div>
                    <div className={styles['text-container']}>
                        <div className={styles['title']}>Analysis</div>
                        <div className={styles['description']}>Manage your analyses on the Customer - {selectedProject !== undefined ? selectedProject.name : ''}</div>
                    </div>
                </div>
                <div className={styles['after-part']}>
                    <button className={styles['close-button']}
                        onClick={(e: any) => {props.setIsDataPopupOpened(false)}}
                    >
                        <RemoveIcon/>
                    </button>
                </div>
            </div>
            <div className={styles['tools-row-one']}>
                <div className={styles['before-part']}>
                    <MynrButton
                        buttonSize='XS'
                        buttonColor='primary-color'
                        buttonStyle='secondary'
                        text={'Data Pipeline'}
                        onClick={(e: any) => {}}
                    />
                </div>
                <div className={styles['after-part']}>
                    <MynrButton
                        buttonSize='XS'
                        buttonColor='primary-color'
                        buttonStyle='secondary'
                        text={'Add new'}
                        icon={<PlusIcon/>}
                        onClick={(e: any) => {}}
                    />
                </div>
            </div>
            <div className={styles['tools-row-two']}>
                <div className={styles['content']}>
                    <div className={styles['before-part']}>
                        <div className={styles['view-selection-container']}>
                            <div className={styles['white-type']}>
                                <button className={`${styles['grid-button']}`}
                                    onClick={(e: any) => {setCardsType(ECardsType.GRID)}}
                                >
                                    <div className={styles['icon-container']}>
                                        <GridIcon/>
                                    </div>
                                    <div className={styles['text']}>Grid</div>
                                </button>
                                <button className={`${styles['grid-button']}`}
                                    onClick={(e: any) => {setCardsType(ECardsType.LIST)}}
                                >
                                    <div className={styles['icon-container']}>
                                        <ListIcon/>
                                    </div>
                                    <div className={styles['text']}>List</div>
                                </button>
                                <div className={`${styles['black-type-container']}${cardsType === ECardsType.LIST ? ` ${styles['list-type']}` : ''}`}>
                                    <div className={styles['container']}>
                                        <div className={styles['black-type']}>
                                            <button className={`${styles['grid-button-black-theme']}`}>
                                                <div className={styles['icon-container']}>
                                                    <GridIcon/>
                                                </div>
                                                <div className={styles['text']}>Grid</div>
                                            </button>
                                            <button className={`${styles['grid-button-black-theme']}`}>
                                                <div className={styles['icon-container']}>
                                                    <ListIcon/>
                                                </div>
                                                <div className={styles['text']}>List</div>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={styles['after-part']}>
                        <div className={styles['search-box']}>
                            <div className={styles['search-box-content']}>
                                <div className={styles['icon-container']}>
                                    <SearchIcon/>
                                </div>
                                <input type={'text'}
                                    id={'workplace-search-panel'}
                                    placeholder={'Search by keyword...'}
                                    onChange={handleInputChange}
                                >
                                </input>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`${styles['cards-section']}${cardsType === ECardsType.LIST ? ` ${styles['list-style']}` : ''}`}>
                {getWorkplaceComponents()}
            </div>
        </div>
    );
};