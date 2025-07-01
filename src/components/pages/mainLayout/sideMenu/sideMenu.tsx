import React from 'react';
import styles from './sideMenu.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import { DataPopup } from './components/data-popup/data-popup';
import { useNavigate } from 'react-router-dom';
import LogoIcon from './../../../../assets/MYNR-01 1.svg';
import ArrowIcon from './../../../../assets/sideMenu/Arrow_right-20.svg';
import SphereIcon from './../../../../assets/sideMenu/Stack-20.svg';
import AnalysisIcon from './../../../../assets/sideMenu/GitMerge-20.svg';
import WorkplaceIcon from './../../../../assets/sideMenu/CirclesFour-20.svg';
import SteeringCockpitIcon from './../../../../assets/sideMenu/ChartLine-20.svg';
import DecisionPoolIcon from './../../../../assets/sideMenu/BoxArrowDown-20.svg';
import DataModelIcon from './../../../../assets/sideMenu/FediverseLogo-20.svg';
import ConnectIcon from './../../../../assets/sideMenu/Database-20.svg';
import UserIcon from './../../../../assets/sideMenu/User-20.svg';

interface ISideMenuProps {
}

export enum EPopupContentType {
    SPHERE_SPACE,
    WORKPLACE_SPACE
}

export const SideMenu: React.FC<ISideMenuProps> = (props) => {
    // STATE
    const [isSideMenu, setIsSideMenu] = React.useState<boolean>(true);
    const [isDataPopupOpened, setIsDataPopupOpened] = React.useState<boolean>(true);
    const [activePopup, setActivePopup] = React.useState<string | null>(null);
    const navigate = useNavigate();
    const [popupContentType, setPopupContentType] = React.useState<EPopupContentType>(EPopupContentType.SPHERE_SPACE);

    // Method to toggle side menu
    const handleSideMenuContentClick = (e: any) => {
        setIsSideMenu(!isSideMenu);
    };

    // Method to toggle data popup
    const toggleDataPopup = (e: any) => {
        setIsDataPopupOpened(!isDataPopupOpened);
    };

    // Method for button click (stops propagation and toggles data popup)
    const handleButtonClick = (type: string) => (e: any) => {
        e.stopPropagation();
        if (type === 'sphere') {
            setActivePopup(type);
            setIsDataPopupOpened(true);
            setPopupContentType(EPopupContentType.SPHERE_SPACE);
        } else if (type === 'workplace') {
            setActivePopup(type);
            setIsDataPopupOpened(true);
            setPopupContentType(EPopupContentType.WORKPLACE_SPACE);
        } else if (type === 'cockpit') {
            navigate('/cockpit');
        } else if (type === 'decisionpool') {
            navigate('/decisionpool');
        }
    };

    return (
        <div className={`${styles['side-menu']}${isSideMenu ? ` ${styles['opened']}` : ''}`}
        >
            <div className={styles['content']}
                onClick={handleSideMenuContentClick}
            >
                <div className={styles['header']}>
                    <div className={styles['logo-image-comtainer']}>
                        <LogoIcon/>
                    </div>
                    <div className={styles['icon-container']}>
                        {/* <MynrButton
                            onClick={handleButtonClick('sphere')}
                            text='<'
                            buttonSize='small'
                            buttonColor='positive'
                            buttonStyle='tertiary'
                        /> */}
                    </div>
                </div>
                <div className={styles['section']}>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${true ? ` ${styles['selected']}` : ''}`}
                            onClick={handleButtonClick('sphere')}
                        >
                            <div className={styles['icon-container']}>
                                <SphereIcon/>
                            </div>
                            <div className={styles['text']}>Customer -Case G</div>
                            <div className={styles['arrow-container']}><ArrowIcon/></div>
                        </button>
                    </div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${false ? ` ${styles['selected']}` : ''}`}
                            onClick={handleButtonClick('workplace')}
                        >
                            <div className={styles['icon-container']}>
                                <AnalysisIcon/>
                            </div>
                            <div className={styles['text']}>Analysis 1</div>
                            <div className={styles['arrow-container']}><ArrowIcon/></div>
                        </button>
                    </div>
                </div>
                <div className={styles['section']}>
                    <div className={styles['title']}>Navigation</div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${false ? ` ${styles['selected']}` : ''}`}>
                            <div className={styles['icon-container']}>
                                <WorkplaceIcon/>
                            </div>
                            <div className={styles['text']}>Workplace</div>
                        </button>
                    </div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${false ? ` ${styles['selected']}` : ''}`}>
                            <div className={styles['icon-container']}>
                                <SteeringCockpitIcon/>
                            </div>
                            <div className={styles['text']}>Steering Cockpit</div>
                        </button>
                    </div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${false ? ` ${styles['selected']}` : ''}`}>
                            <div className={styles['icon-container']}>
                                <DecisionPoolIcon/>
                            </div>
                            <div className={styles['text']}>Decision Pool</div>
                        </button>
                    </div>
                </div>
                <div className={styles['empty-space']}></div>
                <div className={styles['section']}>
                    <div className={styles['title']}>Core</div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${false ? ` ${styles['selected']}` : ''}`}>
                            <div className={styles['icon-container']}>
                                <DataModelIcon/>
                            </div>
                            <div className={styles['text']}>Data model</div>
                        </button>
                    </div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${false ? ` ${styles['selected']}` : ''}`}>
                            <div className={styles['icon-container']}>
                                <ConnectIcon/>
                            </div>
                            <div className={styles['text']}>Connect</div>
                        </button>
                    </div>
                </div>
                <div className={styles['account-settings-section']}>
                    <div className={styles['user-container']}>
                        <div className={styles['user-icon']}>
                            <UserIcon/>
                        </div>
                        <div className={styles['user-name']}>Account settings</div>
                    </div>
                </div>
            </div>
            <DataPopup
                isDataPopupOpened={isDataPopupOpened}
                setIsDataPopupOpened={setIsDataPopupOpened}
                activePopup={activePopup}
                popupContentType={popupContentType}
                setPopupContentType={setPopupContentType}
            />
        </div>
    );
};