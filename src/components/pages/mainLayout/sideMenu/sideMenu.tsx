import React from 'react';
import styles from './sideMenu.module.scss';
import { DataPopup } from './components/data-popup/data-popup';
import { useNavigate } from 'react-router-dom';
import LogoGrayIcon from './../../../../assets/MYNR-01 1.svg?react';
import LogoDarkIcon from './../../../../assets/MYNR-01 2.svg?react';
import OperationalWorkflowIcon from './../../../../assets/sideMenu/brainIcon-20.svg?react';
import ArrowIcon from './../../../../assets/sideMenu/Arrow_right-20.svg?react';
import SphereIcon from './../../../../assets/sideMenu/Stack-20.svg?react';
// import AnalysisIcon from './../../../../assets/sideMenu/GitMerge-20.svg';
import WorkplaceIcon from './../../../../assets/sideMenu/CirclesFour-20.svg?react';
import SteeringCockpitIcon from './../../../../assets/sideMenu/ChartLine-20.svg?react';
import DecisionPoolIcon from './../../../../assets/sideMenu/BoxArrowDown-20.svg?react';
import DataModelIcon from './../../../../assets/sideMenu/FediverseLogo-20.svg?react';
import ConnectIcon from './../../../../assets/sideMenu/Database-20.svg?react';
import UserIcon from './../../../../assets/sideMenu/User-20.svg?react';
import { IProject, IUser, IWorkspace } from '../../../../models';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/reducers';
import { ThemeContext } from '../../../../providers/ThemeProvider';
import { useLocalStorage } from '../../../../hooks/useLocalStorage';

interface ISideMenuProps {
}

export enum EPopupContentType {
    SPHERE_SPACE,
    ANALYSIS_SPACE,
    ACCOUNT_SETTINGS,
    NONE
}

export enum EPageContentType {
    WORKPLACE_PAGE,
    STEERING_COCKPIT_PAGE,
    DECISION_POOL_PAGE,
    WORKFLOW_PROCESS_PAGE,
    EMPTY_SPACE
}

export const SideMenu: React.FC<ISideMenuProps> = () => {
    const [theme] = React.useContext(ThemeContext);
    const navigate = useNavigate();
    // REDUX
    const selectedProject: IProject | undefined = useSelector((state: RootState) => state.appData.selectedProject);
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    const user: IUser = useSelector((state: RootState) => state.authentication.user);
    // STATE
    const [isSideMenuOpened, setIsSideMenuOpened] = React.useState<boolean>(true);
    const [isDataPopupOpened, setIsDataPopupOpened] = React.useState<boolean>(true);
    const [popupContentType, setPopupContentType] = React.useState<EPopupContentType>(EPopupContentType.SPHERE_SPACE);
    const [pageContentType, setPageContentType] = React.useState<EPageContentType>(EPageContentType.EMPTY_SPACE);
    //
    const [usersSettings] = useLocalStorage("users-settings", '[]');
    // const [userSettings, setUserSettings] = React.useState<any>(null);

    // Method to toggle side menu
    const handleSideMenuContentClick = () => {
        setIsSideMenuOpened(!isSideMenuOpened);
    };

    const getStringWithoutSpace = (value: string): string => {
        let stringWithoutSpace: string = '';
        value.split(' ').forEach((element: string, index: number) => {index > 0 ? stringWithoutSpace = stringWithoutSpace + '_' + element : stringWithoutSpace = stringWithoutSpace + element})
        return stringWithoutSpace;
    };

    // Method for button click (stops propagation and toggles data popup)
    const handleButtonClick = (type: string) => (e: any) => {
        e.stopPropagation();
        if (type === 'sphere') {
            let newIsDataPopupOpened: boolean = true;
            if (isDataPopupOpened && popupContentType === EPopupContentType.SPHERE_SPACE) {
                if (selectedProject !== undefined) {
                    newIsDataPopupOpened = false;
                }
            }
            setIsDataPopupOpened(newIsDataPopupOpened);
            setPopupContentType(EPopupContentType.SPHERE_SPACE);
        } 
        // else if (type === 'analysis') {
        //     let newIsDataPopupOpened: boolean = true;
        //     let newPopupContentType: EPopupContentType = EPopupContentType.ANALYSIS_SPACE;
        //     if (isDataPopupOpened && popupContentType === EPopupContentType.ANALYSIS_SPACE) {
        //         newIsDataPopupOpened = false;
        //         newPopupContentType = EPopupContentType.NONE;
        //     }
        //     setIsDataPopupOpened(newIsDataPopupOpened);
        //     setPopupContentType(newPopupContentType);
        // } 
        else if (type === 'workplace') {
            setPageContentType(EPageContentType.WORKPLACE_PAGE);
            navigate(`/sphere/${selectedProject !== undefined ? getStringWithoutSpace(selectedProject.name) : 'NoSphere'}/analysis/${selectedWorkspace !== undefined ? getStringWithoutSpace(selectedWorkspace.name) : 'NoAnalysis'}/workplace`);
        }else if (type === 'workflow-process') {
            setPageContentType(EPageContentType.WORKFLOW_PROCESS_PAGE);
            navigate(`/sphere/${selectedProject !== undefined ? getStringWithoutSpace(selectedProject.name) : 'NoSphere'}/analysis/${selectedWorkspace !== undefined ? getStringWithoutSpace(selectedWorkspace.name) : 'NoAnalysis'}/workflow-process`);
        } else if (type === 'steering-cockpit') {
            setPageContentType(EPageContentType.STEERING_COCKPIT_PAGE);
            navigate(`/sphere/${selectedProject !== undefined ? getStringWithoutSpace(selectedProject.name) : 'NoSphere'}/analysis/${selectedWorkspace !== undefined ? getStringWithoutSpace(selectedWorkspace.name) : 'NoAnalysis'}/steering-cockpit`);
        } else if (type === 'decision-pool') {
            setPageContentType(EPageContentType.DECISION_POOL_PAGE);
            // navigate('/decisionpool');
        } else if (type === 'account-settings') {
            let newIsDataPopupOpened: boolean = true;
            if (isDataPopupOpened && popupContentType === EPopupContentType.ACCOUNT_SETTINGS) {
                if (selectedProject !== undefined) {
                    newIsDataPopupOpened = false;
                }
            }
            setIsDataPopupOpened(newIsDataPopupOpened);
            setPopupContentType(EPopupContentType.ACCOUNT_SETTINGS);
        }
    };
    
    React.useEffect(() => {
        const parse_users_settings: any = JSON.parse(usersSettings);
        if (parse_users_settings.length !== 0) {
            parse_users_settings.forEach((user_one: any) => {
                if (user_one.id === user.id) {
                    // setUserSettings(user_one);
                }
            });
        }
    }, []);

    return (
        <div className={`${styles['side-menu']}${isSideMenuOpened ? ` ${styles['opened']}` : ''}`}
        >
            <div className={styles['content']}
                onClick={handleSideMenuContentClick}
            >
                <div className={styles['header']}>
                    <div className={styles['logo-image-comtainer']}>
                        {theme === 'gray' ?
                            <LogoGrayIcon/>
                            :
                            <LogoDarkIcon/>
                        }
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
                        <button className={`${styles['navigate-button']}${popupContentType === EPopupContentType.SPHERE_SPACE && isDataPopupOpened ? ` ${styles['selected-popup']}` : ''}`}
                            onClick={handleButtonClick('sphere')}
                        >
                            <div className={styles['icon-container']}>
                                <SphereIcon/>
                            </div>
                            <div className={styles['text']}>{selectedProject === undefined ? 'Spheres' : selectedProject.name}</div>
                            <div className={styles['arrow-container']}><ArrowIcon/></div>
                        </button>
                    </div>
                    {/* <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${popupContentType === EPopupContentType.ANALYSIS_SPACE ? ` ${styles['selected-popup']}` : ''}`}
                            onClick={handleButtonClick('analysis')}
                        >
                            <div className={styles['icon-container']}>
                                <AnalysisIcon/>
                            </div>
                            <div className={styles['text']}>Analysis 1</div>
                            <div className={styles['arrow-container']}><ArrowIcon/></div>
                        </button>
                    </div> */}
                </div>
                <div className={styles['section']}>
                    <div className={styles['title']}>Navigation</div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${pageContentType === EPageContentType.WORKPLACE_PAGE ? ` ${styles['selected-page']}` : ''}`}
                            onClick={handleButtonClick('workplace')}
                        >
                            <div className={styles['icon-container']}>
                                <WorkplaceIcon/>
                            </div>
                            <div className={styles['text']}>Workplace</div>
                        </button>
                    </div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${pageContentType === EPageContentType.STEERING_COCKPIT_PAGE ? ` ${styles['selected-page']}` : ''}`}
                            onClick={handleButtonClick('steering-cockpit')}
                        >
                            <div className={styles['icon-container']}>
                                <SteeringCockpitIcon/>
                            </div>
                            <div className={styles['text']}>Steering Cockpit</div>
                        </button>
                    </div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${pageContentType === EPageContentType.DECISION_POOL_PAGE ? ` ${styles['selected-page']}` : ''}`}
                            onClick={handleButtonClick('decision-pool')}
                        >
                            <div className={styles['icon-container']}>
                                <DecisionPoolIcon/>
                            </div>
                            <div className={styles['text']}>Decision Pool</div>
                        </button>
                    </div>
                </div>
                <div className={styles['section']}>
                    <div className={styles['title']}>{selectedWorkspace !== undefined ? selectedWorkspace.name : 'Operational Workflow'}</div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${pageContentType === EPageContentType.WORKFLOW_PROCESS_PAGE ? ` ${styles['selected-page']}` : ''}`}
                            onClick={handleButtonClick('workflow-process')}
                        >
                            <div className={styles['icon-container']}>
                                <OperationalWorkflowIcon/>
                            </div>
                            <div className={styles['text']}>Workflow process</div>
                        </button>
                    </div>
                </div>
                <div className={styles['empty-space']}></div>
                <div className={styles['section']}>
                    <div className={styles['title']}>Core</div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${false ? ` ${styles['selected-popup']}` : ''}`}>
                            <div className={styles['icon-container']}>
                                <DataModelIcon/>
                            </div>
                            <div className={styles['text']}>Data model</div>
                        </button>
                    </div>
                    <div className={styles['button-container']}>
                        <button className={`${styles['navigate-button']}${false ? ` ${styles['selected-popup']}` : ''}`}>
                            <div className={styles['icon-container']}>
                                <ConnectIcon/>
                            </div>
                            <div className={styles['text']}>Connect</div>
                        </button>
                    </div>
                </div>
                <div className={`${styles['account-settings-section']}${popupContentType === EPopupContentType.ACCOUNT_SETTINGS ? ` ${styles['selected-popup']}` : ''}`}>
                    <div className={styles['user-container']}
                        onClick={handleButtonClick('account-settings')}
                    >
                        <div className={styles['user-icon']}>
                            <UserIcon/>
                            {/* {userSettings !== null ?
                                <img
                                    style={{objectFit: userSettings.object_fit_type, left: `${userSettings.left}px`, top: `${userSettings.top}px`}}
                                    src={userSettings.url} width={userSettings.size} height={userSettings.size}
                                ></img>
                                :
                                <></>
                            } */}
                        </div>
                        <div className={styles['user-name']}>{user.firstname + ' ' + user.lastname}</div>
                    </div>
                </div>
            </div>
            <DataPopup
                isDataPopupOpened={isDataPopupOpened}
                setIsDataPopupOpened={setIsDataPopupOpened}
                popupContentType={popupContentType}
                setPopupContentType={setPopupContentType}
                setPageContentType={setPageContentType}
            />
        </div>
    );
};