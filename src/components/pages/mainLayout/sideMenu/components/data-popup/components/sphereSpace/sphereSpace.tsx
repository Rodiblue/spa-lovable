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
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../../../redux/reducers';
import { IProject, IWorkspace } from '../../../../../../../../models';

interface ISphereSpaceProps {
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
}

const enum ECardsType {
    GRID,
    LIST
}

export const SphereSpace: React.FC<ISphereSpaceProps> = (props) => {
    // REDUX
    const projects: IProject[] = useSelector((state: RootState) => state.appData.projects);
    const solutions: IWorkspace[] = useSelector((state: RootState) => state.appData.solutions);
    // STATE
    const [cardsType, setCardsType] = React.useState<ECardsType>(ECardsType.GRID);
    const [searchText, setSearchText] = React.useState<string>('');

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(event.target.value);
    };

    const getSphereComponents = (): JSX.Element[] => {
        const sphereComponents: JSX.Element[] = [];
        projects.forEach((project: IProject, index: number) => {
            sphereComponents.push(
                <div className={`${styles['card']}${cardsType === ECardsType.LIST ? ` ${styles['list-style']}` : ''}`}
                    key={index}
                >
                    <div className={styles['card-content']}>
                        <div className={styles['image-container']}></div>
                        <div className={styles['info-container']}>
                            <div className={styles['title-row']}>
                                <div className={styles['title']}>{project.name}</div>
                                <button className={styles['edit-button']}>
                                    <OutlineIcon/>
                                </button>
                            </div>
                            <div className={styles['info-row']}>
                                <div className={styles['data-column']}>
                                    <div className={styles['title']}>Created</div>
                                    <div className={styles['text']}>2 month ago</div>
                                </div>
                                <div className={styles['data-column']}>
                                    <div className={styles['title']}>Analyses</div>
                                    <div className={styles['text']}>{0}</div>
                                </div>
                            </div>
                            <div className={styles['split-row']}></div>
                        </div>
                        <div className={styles['buttons-container']}>
                            <MynrButton
                                onClick={(e: any) => {}}
                                text='Launch'
                                buttonSize='small'
                                buttonStyle='tertiary'
                                buttonColor='primary-color'
                            />
                        </div>
                    </div>
                </div>
            );
        });
        return sphereComponents;
    };

    return (
        <div className={styles['sphere-space']}>
            <div className={styles['header']}>
                <div className={styles['before-part']}>
                    <div className={styles['section-icon-container']}>
                        <LayersIcon/>
                    </div>
                    <div className={styles['text-container']}>
                        <div className={styles['title']}>Sphere space</div>
                        <div className={styles['description']}>Manage your workspace spheres and analyses</div>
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
                    <div className={styles['info-card']}>
                        <div className={styles['icon-container']}>
                            <InformationIcon/>
                        </div>
                        <div className={styles['text']}>Spheres</div>
                        <div className={styles['value']}>{projects.length}</div>
                    </div>
                    <div className={styles['info-card']}>
                        <div className={styles['icon-container']}>
                            <InformationIcon/>
                        </div>
                        <div className={styles['text']}>Analyses</div>
                        <div className={styles['value']}>{solutions.length}</div>
                    </div>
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
            <div className={styles['cards-section']}>
                {getSphereComponents()}
            </div>
        </div>
    );
};