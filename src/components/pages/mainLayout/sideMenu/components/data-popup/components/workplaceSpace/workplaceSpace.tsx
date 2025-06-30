import React from 'react';
import styles from './workplaceSpace.module.scss';
import { MynrButton } from '../../../../../../../templates/mynrButton/mynrButton';
import LayersIcon from './../../../../../../../../assets/sideMenu/layers.svg';
import RemoveIcon from './../../../../../../../../assets/sideMenu/remove-16.svg';
import PlusIcon from './../../../../../../../../assets/sideMenu/plus-20.svg';
import SearchIcon from './../../../../../../../../assets/sideMenu/search-02-24.svg';
import GridIcon from './../../../../../../../../assets/sideMenu/grid-16.svg';
import ListIcon from './../../../../../../../../assets/sideMenu/list-16.svg';
import OutlineIcon from './../../../../../../../../assets/sideMenu/outline-24.svg';
import { IProject, IWorkspace } from '../../../../../../../../models';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../../../redux/reducers';

interface IWorkplaceSpaceProps {
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
}

const enum ECardsType {
    GRID,
    LIST
}

export const WorkplaceSpace: React.FC<IWorkplaceSpaceProps> = (props) => {
    // REDUX
    const selectedProject: IProject | undefined = useSelector((state: RootState) => state.appData.selectedProject);
    // STATE
    const [cardsType, setCardsType] = React.useState<ECardsType>(ECardsType.GRID);
    const [searchText, setSearchText] = React.useState<string>('');
    const [filteringSolutions, setFilteringSolutions] = React.useState<IWorkspace[]>([]);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(event.target.value);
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
                        <div className={styles['title']}>Analyses</div>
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
            {/* <div className={`${styles['cards-section']}${cardsType === ECardsType.LIST ? ` ${styles['list-style']}` : ''}`}>
                {getSphereComponents()}
            </div> */}
        </div>
    );
};