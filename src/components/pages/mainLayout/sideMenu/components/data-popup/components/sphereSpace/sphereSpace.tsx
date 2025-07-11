import React from 'react';
import styles from './sphereSpace.module.scss';
import LayersIcon from './../../../../../../../../assets/sideMenu/layers.svg';
import RemoveIcon from './../../../../../../../../assets/sideMenu/remove-16.svg';
import InformationIcon from './../../../../../../../../assets/sideMenu/information-16.svg';
import PlusIcon from './../../../../../../../../assets/sideMenu/plus-20.svg';
import SearchIcon from './../../../../../../../../assets/sideMenu/search-02-24.svg';
import GridIcon from './../../../../../../../../assets/sideMenu/grid-16.svg';
import ListIcon from './../../../../../../../../assets/sideMenu/list-16.svg';
import OutlineIcon from './../../../../../../../../assets/sideMenu/outline-24.svg';
import { MynrButton } from '../../../../../../../templates/mynrButton/mynrButton';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../../../../redux/reducers';
import { IProject, IWorkspace } from '../../../../../../../../models';
import { projectActions } from '../../../../../../../../redux/actions/project.action';
import { fileManagerActions } from '../../../../../../../../redux/actions/fileManager.action';
import { EPageContentType, EPopupContentType } from '../../../../sideMenu';
import DefaultIcon from './../../../../../../../../assets/sideMenu/card_picture.svg';
import { dataGraphActions, workspaceActions } from '../../../../../../../../redux/actions';
import { useNavigate } from 'react-router-dom';
import { ReactSVG } from 'react-svg';

interface ISphereSpaceProps {
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
    setPopupContentType: (popupContentType: EPopupContentType) => void;
    setPageContentType: (pageContentType: EPageContentType) => void;
}

const enum ECardsType {
    GRID,
    LIST
}

export const SphereSpace: React.FC<ISphereSpaceProps> = (props) => {
    const navigate = useNavigate();
    // REDUX
    const dispatch = useDispatch();
    const projects: IProject[] = useSelector((state: RootState) => state.appData.projects);
    const selectedProject: IProject | undefined = useSelector((state: RootState) => state.appData.selectedProject);
    const selectProject = (project: IProject) => {
        dispatch(projectActions.selectProject(project));
    }
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    const selectWorkspace = (project: IProject, workspace: IWorkspace) => {
        dispatch(workspaceActions.selectWorkspace(project, workspace));
    }
    const getDataGraphInstances = (workspaceId: string, showMessage: boolean = false) => {
        dispatch(dataGraphActions.getDataGraphInstances(workspaceId, showMessage));
    }
    const loadFilesAsync = (projectId: string, showMessage: boolean = false) => {
        dispatch(fileManagerActions.loadFilesAsync(projectId, showMessage));
    }
    // STATE
    const [selectedProjectOnStart] = React.useState<IProject | undefined>(selectedProject);
    const [cardsType, setCardsType] = React.useState<ECardsType>(ECardsType.GRID);
    const [searchText, setSearchText] = React.useState<string>('');
    const [filteringProjects, setFilteringProjects] = React.useState<IProject[]>([]);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(event.target.value);
    };

    const OnSelectProjectClick = (project: IProject) => {
        selectProject(project);
        loadFilesAsync(project.id);
    };

    const getSphereComponents = (): JSX.Element[] => {
        const sphereComponents: JSX.Element[] = [];
        filteringProjects.forEach((project: IProject, index: number) => {
            let solutionsAmount: number = 0;
            project.workspaces.forEach((solution: IWorkspace) => {
                if (!solution.isSolution) {
                    solutionsAmount++;
                }
            });
            sphereComponents.push(
                <div className={styles['card']}
                    key={index}
                >
                    <div className={styles['card-content']}>
                        <div className={styles['image-container']}>
                            {
                                project.imageData !== null ?
                                <img
                                    src={project.imageData}
                                    alt="Wrong Link"
                                />
                                :
                                <div className={styles['icon-container']}>
                                    <ReactSVG src={DefaultIcon}/>
                                </div>
                            }
                        </div>
                        <div className={styles['info-container']}>
                            <div className={styles['title-row']}>
                                <div className={styles['title']}>{project.name}</div>
                                {cardsType === ECardsType.GRID ?
                                    <button className={styles['edit-button']}>
                                        <ReactSVG src={OutlineIcon}/>
                                    </button>
                                    :
                                    <></>
                                }
                            </div>
                            <div className={styles['info-row']}>
                                <div className={styles['data-column']}>
                                    <div className={styles['title']}>Created</div>
                                    <div className={styles['text']}>2 month ago</div>
                                </div>
                                <div className={styles['data-column']}>
                                    <div className={styles['title']}>Analyses</div>
                                    <div className={styles['text']}>{solutionsAmount}</div>
                                </div>
                            </div>
                            {cardsType === ECardsType.GRID ?
                                <div className={styles['split-row']}></div>
                                :
                                <></>
                            }
                        </div>
                        <div className={styles['buttons-container']}>
                            {cardsType === ECardsType.LIST ?
                                <button className={styles['edit-button']}>
                                    <ReactSVG src={OutlineIcon}/>
                                </button>
                                :
                                <></>
                            }
                            <MynrButton
                                onClick={(e: any) => {OnSelectProjectClick(project)}}
                                text={selectedProject !== undefined && selectedProject === project ? 'Selected' : 'Launch'}
                                buttonSize={cardsType === ECardsType.LIST ? 'XS' : 'small'}
                                buttonStyle='tertiary'
                                buttonColor='primary-color'
                                width='100%'
                            />
                        </div>
                    </div>
                </div>
            );
        });
        return sphereComponents;
    };

    // const getCommonSolutionsAmount = (): number => {
    //     let commonSolutionsAmount: number = 0;
    //     projects.forEach((project: IProject) => {
    //         project.workspaces.forEach((solution: IWorkspace) => {
    //             if (!solution.isSolution) {
    //                 commonSolutionsAmount++;
    //             }
    //         })
    //     });
    //     return commonSolutionsAmount;
    // };

    const getStringWithoutSpace = (value: string): string => {
        let stringWithoutSpace: string = '';
        value.split(' ').forEach((element: string, index: number) => {index > 0 ? stringWithoutSpace = stringWithoutSpace + '_' + element : stringWithoutSpace = stringWithoutSpace + element})
        return stringWithoutSpace;
    };
    
    React.useEffect(() => {
        let newFilteringProjects: IProject[] = [];
        projects.forEach((project: IProject) => {
            if (project.name.toLowerCase().startsWith(searchText.toLowerCase())) {
                newFilteringProjects.push(project);
            }
        });
        if (searchText === '') {
            newFilteringProjects = projects;
        }
        setFilteringProjects(newFilteringProjects);
    }, [searchText, projects]);

    React.useEffect(() => {
        console.log(selectedProject)
        if (selectedProject !== undefined && selectedProjectOnStart !== selectedProject) {
            let newSelectedSolution: IWorkspace | undefined = undefined;
            selectedProject.workspaces.forEach((solution: IWorkspace) => {
                if (!solution.isSolution) {
                    newSelectedSolution = solution;
                }
            })
            if (newSelectedSolution !== undefined) {
                selectWorkspace(selectedProject!, newSelectedSolution)
                getDataGraphInstances((newSelectedSolution as IWorkspace).id);
                props.setPageContentType(EPageContentType.WORKPLACE_PAGE);
                props.setIsDataPopupOpened(false);
                props.setPopupContentType(EPopupContentType.NONE);
                navigate(`/sphere/${selectedProject !== undefined ? getStringWithoutSpace(selectedProject.name) : 'NoSphere'}/analysis/${selectedWorkspace !== undefined ? getStringWithoutSpace(selectedWorkspace.name) : 'NoAnalysis'}/workplace`);
            }
        }
    }, [selectedProject]);

    return (
        <div className={styles['sphere-space']}>
            <div className={styles['header']}>
                <div className={styles['before-part']}>
                    <div className={styles['section-icon-container']}>
                        <ReactSVG src={LayersIcon}/>
                    </div>
                    <div className={styles['text-container']}>
                        <div className={styles['title']}>Sphere space</div>
                        <div className={styles['description']}>Manage your workspace spheres and analysis</div>
                    </div>
                </div>
                <div className={styles['after-part']}>
                    <button className={styles['close-button']}
                        onClick={(e: any) => {selectedProject !== undefined ? props.setIsDataPopupOpened(false) : null}}
                    >
                        <ReactSVG src={RemoveIcon}/>
                    </button>
                </div>
            </div>
            <div className={styles['tools-row-one']}>
                <div className={styles['before-part']}>
                    <div className={styles['info-card']}>
                        <div className={styles['icon-container']}>
                            <ReactSVG src={InformationIcon}/>
                        </div>
                        <div className={styles['text']}>Spheres</div>
                        <div className={styles['value']}>{projects.length}</div>
                    </div>
                    {/* <div className={styles['info-card']}>
                        <div className={styles['icon-container']}>
                            <InformationIcon/>
                        </div>
                        <div className={styles['text']}>Analyses</div>
                        <div className={styles['value']}>{getCommonSolutionsAmount()}</div>
                    </div> */}
                </div>
                <div className={styles['after-part']}>
                    <MynrButton
                        buttonSize='XS'
                        buttonColor='primary-color'
                        buttonStyle='secondary'
                        text={'Add new'}
                        icon={<ReactSVG src={PlusIcon}/>}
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
                                        <ReactSVG src={GridIcon}/>
                                    </div>
                                    <div className={styles['text']}>Grid</div>
                                </button>
                                <button className={`${styles['grid-button']}`}
                                    onClick={(e: any) => {setCardsType(ECardsType.LIST)}}
                                >
                                    <div className={styles['icon-container']}>
                                        <ReactSVG src={ListIcon}/>
                                    </div>
                                    <div className={styles['text']}>List</div>
                                </button>
                                <div className={`${styles['black-type-container']}${cardsType === ECardsType.LIST ? ` ${styles['list-type']}` : ''}`}>
                                    <div className={styles['container']}>
                                        <div className={styles['black-type']}>
                                            <button className={`${styles['grid-button-black-theme']}`}>
                                                <div className={styles['icon-container']}>
                                                    <ReactSVG src={GridIcon}/>
                                                </div>
                                                <div className={styles['text']}>Grid</div>
                                            </button>
                                            <button className={`${styles['grid-button-black-theme']}`}>
                                                <div className={styles['icon-container']}>
                                                    <ReactSVG src={ListIcon}/>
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
                                    <ReactSVG src={SearchIcon}/>
                                </div>
                                <input type={'text'}
                                    id={'sphere-search-panel'}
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
                {getSphereComponents()}
            </div>
        </div>
    );
};