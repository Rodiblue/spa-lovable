import React from 'react';
import styles from './sphereSpace.module.scss';
import LayersIcon from './../../../../../../../../assets/sideMenu/layers.svg';
import RemoveIcon from './../../../../../../../../assets/sideMenu/remove-16.svg';
import InformationIcon from './../../../../../../../../assets/sideMenu/information-16.svg';
import PlusIcon from './../../../../../../../../assets/sideMenu/plus-20.svg';
import SearchIcon from './../../../../../../../../assets/sideMenu/search-02-24.svg';
import GridIcon from './../../../../../../../../assets/sideMenu/grid-16.svg';
import ListIcon from './../../../../../../../../assets/sideMenu/list-16.svg';
import { MynrButton } from '../../../../../../../templates/mynrButton/mynrButton';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../../../redux/reducers';
import { Button, DataGrid } from 'devextreme-react';

interface ISphereSpaceProps {
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
}

const enum ECardsType {
    GRID,
    LIST
}

export const SphereSpace: React.FC<ISphereSpaceProps> = (props) => {
    // REDUX
    const isAiAssistentPopupVisible: boolean = useSelector((state: RootState) => state.aiAssistentPage.isAiAssistentPopupVisible);
    // STATE
    const [cardsType, setCardsType] = React.useState<ECardsType>(ECardsType.GRID);
    const [searchText, setSearchText] = React.useState<string>('');

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(event.target.value);
    };

    const getSpheresComponents = (): JSX.Element[] => {
        return [];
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
                        <div className={styles['value']}>0</div>
                    </div>
                    <div className={styles['info-card']}>
                        <div className={styles['icon-container']}>
                            <InformationIcon/>
                        </div>
                        <div className={styles['text']}>Analyses</div>
                        <div className={styles['value']}>0</div>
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
            </div>
        </div>
    );
};