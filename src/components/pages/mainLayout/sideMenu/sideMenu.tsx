import React from 'react';
import styles from './sideMenu.module.scss';
import { DataPopup } from './components/data-popup/data-popup';
import { useNavigate } from 'react-router-dom';
import LogoGrayIcon from './../../../../assets/MYNR-01 1.svg?react';
import LogoDarkIcon from './../../../../assets/MYNR-01 2.svg?react';
import OperationalWorkflowIcon from './../../../../assets/sideMenu/brainIcon-20.svg?react';
import ArrowIcon from './../../../../assets/sideMenu/Arrow_right-20.svg?react';
import SphereIcon from './../../../../assets/sideMenu/Stack-20.svg?react';
import WorkplaceIcon from './../../../../assets/sideMenu/CirclesFour-20.svg?react';
import SteeringCockpitIcon from './../../../../assets/sideMenu/ChartLine-20.svg?react';
import DecisionWorkspaceIcon from './../../../../assets/icons/aim-icon-20.svg?react';
import DataModelIcon from './../../../../assets/sideMenu/FediverseLogo-20.svg?react';
import ConnectIcon from './../../../../assets/sideMenu/Database-20.svg?react';
import UserIcon from './../../../../assets/sideMenu/User-20.svg?react';
import ProductOverviewIcon from './../../../../assets/sideMenu/BagIcon-20.svg?react';
import { IProject, IUser, IWorkspace } from '../../../../models';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/reducers';
import { ThemeContext } from '../../../../providers/ThemeProvider';
import { EPageContentType } from '../../../../redux/reducers/mainLayout.reducer';
import { mainLayoutActions } from '../../../../redux/actions';
import { IChartSectionElement } from '../../../../redux/reducers/workflowProcessPage.reducer';
//import { IEntitySheetsState } from '../../../../redux/reducers/entitySheets.reducer';
// import CubeIcon from './../../../../assets/icons/Cube.svg?react';
// import { entitySheetsActions } from '../../../../redux/actions/entitySheets.action';

interface ISideMenuProps {}

export enum EPopupContentType {
    SPHERE_SPACE,
    ACCOUNT_SETTINGS,
    NONE
}

enum EButtonType {
    WORKPLACE_PAGE = 'workplace',
    PRODUCT_OVERVIEW_PAGE = 'product-overview',
    STEERING_COCKPIT_PAGE = 'steering-cockpit',
    DECISION_WORKSPACE_PAGE = 'decision-workspace',
    WORKFLOW_PROCESS_PAGE = 'workflow-process',
    EMPTY_SPACE = 'empty-space',
    SPHERE_SPACE = 'sphere',
    ACCOUNT_SETTINGS = 'account-settings',
    NONE = 'none'
}

type NavButtonProps = {
    selected?: boolean;
    onClick: React.MouseEventHandler<HTMLButtonElement>;
    icon: React.ReactNode;
    text: string;
    arrow?: boolean;
};

export const SideMenu: React.FC<ISideMenuProps> = () => {
    const [theme] = React.useContext(ThemeContext);
    const navigate = useNavigate();
    // REDUX
    const dispatch = useDispatch();
    const selectedProject: IProject | undefined = useSelector((state: RootState) => state.appData.selectedProject);
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    const user: IUser = useSelector((state: RootState) => state.authentication.user);
    const pageContentType: EPageContentType = useSelector((state: RootState) => state.mainLayout.pageContentType);
    const updatePageContentType = (pageContentType: EPageContentType) => {
        dispatch(mainLayoutActions.updatePageContentType(pageContentType));
    };
    // const isEntitySheetsPopupVisible: boolean = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).isPopupVisible);
    const chartSectionData: IChartSectionElement[] = useSelector((state: RootState) => state.workflowProcessPage.chartSectionData);
    // STATE
    const [isSideMenuOpened, setIsSideMenuOpened] = React.useState<boolean>(true);
    const [isDataPopupOpened, setIsDataPopupOpened] = React.useState<boolean>(true);
    const [popupContentType, setPopupContentType] = React.useState<EPopupContentType>(EPopupContentType.SPHERE_SPACE);
    // const [pageContentType, setPageContentType] = React.useState<EPageContentType>(EPageContentType.EMPTY_SPACE);

    // Method to toggle side menu
    const handleSideMenuContentClick = () => {
        setIsSideMenuOpened(!isSideMenuOpened);
    };

    const getStringWithoutSpace = (value: string): string => {
        let stringWithoutSpace: string = '';
        value.split(' ').forEach((element: string, index: number) => {index > 0 ? stringWithoutSpace = stringWithoutSpace + '_' + element : stringWithoutSpace = stringWithoutSpace + element})
        return stringWithoutSpace;
    };

    const selectSphereSpacePopup = () => {
        setPopupContentType(EPopupContentType.SPHERE_SPACE);
    };

    // const changeEntitySheetsPopupVisibility = (e: any) => {
    //     e.stopPropagation();
    //     dispatch(entitySheetsActions.updateIsPopupVisible(!isEntitySheetsPopupVisible));
    // };

    // Method for button click (stops propagation and toggles data popup)
    const handleButtonClick = (type: EButtonType) => (e: any) => {
        e.stopPropagation();
        switch (type) {
            case EButtonType.SPHERE_SPACE: {
                let newIsDataPopupOpened = true;
                if (isDataPopupOpened && popupContentType === EPopupContentType.SPHERE_SPACE && selectedProject) {
                    newIsDataPopupOpened = false;
                }
                setIsDataPopupOpened(newIsDataPopupOpened);
                setPopupContentType(EPopupContentType.SPHERE_SPACE);
                break;
            }
            case EButtonType.WORKPLACE_PAGE:
                updatePageContentType(EPageContentType.WORKPLACE_PAGE);
                navigate(`/sphere/${selectedProject ? getStringWithoutSpace(selectedProject.name) : 'NoSphere'}/analysis/${selectedWorkspace ? getStringWithoutSpace(selectedWorkspace.name) : 'NoAnalysis'}/workplace`);
                break;
            case EButtonType.PRODUCT_OVERVIEW_PAGE:
                updatePageContentType(EPageContentType.PRODUCT_OVERVIEW_PAGE);
                navigate(`/sphere/${selectedProject ? getStringWithoutSpace(selectedProject.name) : 'NoSphere'}/analysis/${selectedWorkspace ? getStringWithoutSpace(selectedWorkspace.name) : 'NoAnalysis'}/product-overview`);
                break;
            case EButtonType.WORKFLOW_PROCESS_PAGE:
                updatePageContentType(EPageContentType.WORKFLOW_PROCESS_PAGE);
                navigate(`/sphere/${selectedProject ? getStringWithoutSpace(selectedProject.name) : 'NoSphere'}/analysis/${selectedWorkspace ? getStringWithoutSpace(selectedWorkspace.name) : 'NoAnalysis'}/workflow-process`);
                break;
            case EButtonType.STEERING_COCKPIT_PAGE:
                updatePageContentType(EPageContentType.STEERING_COCKPIT_PAGE);
                navigate(`/sphere/${selectedProject ? getStringWithoutSpace(selectedProject.name) : 'NoSphere'}/analysis/${selectedWorkspace ? getStringWithoutSpace(selectedWorkspace.name) : 'NoAnalysis'}/steering-cockpit`);
                break;
            case EButtonType.DECISION_WORKSPACE_PAGE:
                updatePageContentType(EPageContentType.DECISION_WORKSPACE_PAGE);
                navigate(`/sphere/${selectedProject ? getStringWithoutSpace(selectedProject.name) : 'NoSphere'}/analysis/${selectedWorkspace ? getStringWithoutSpace(selectedWorkspace.name) : 'NoAnalysis'}/decision-workspace`);
                break;
            case EButtonType.ACCOUNT_SETTINGS: {
                let newIsDataPopupOpened = true;
                if (isDataPopupOpened && popupContentType === EPopupContentType.ACCOUNT_SETTINGS && selectedProject) {
                    newIsDataPopupOpened = false;
                }
                setIsDataPopupOpened(newIsDataPopupOpened);
                setPopupContentType(EPopupContentType.ACCOUNT_SETTINGS);
                break;
            }
            default:
                break;
        }
    };

    const NavButton: React.FC<NavButtonProps> = ({ selected, onClick, icon, text, arrow }) => (
        <div className={styles['button-container']}>
            <button
                className={`${styles['navigate-button']}${selected ? ` ${styles['selected']}` : ''}`}
                onClick={onClick}
                type="button"
            >
                <div className={styles['icon-container']}>{icon}</div>
                <div className={styles['text']}>{text}</div>
                {arrow && <div className={styles['arrow-container']}><ArrowIcon /></div>}
            </button>
        </div>
    );

    // const ProductOverviewNavButton: React.FC<NavButtonProps> = ({ selected, onClick, icon, text, arrow }) => (
    //     <div className={styles['button-container']}>
    //         <button
    //             className={`${styles['navigate-button']}${selected ? ` ${styles['selected']}` : ''}`}
    //             onClick={onClick}
    //             type="button"
    //         >
    //             <div className={styles['icon-container']}>{icon}</div>
    //             <div className={styles['text']}>{text}</div>
    //             {arrow && <div className={styles['arrow-container']}><ArrowIcon /></div>}
    //         </button>
    //         <button
    //             className={`${styles['navigate-button']} ${styles['second-level-navigate-button']}${isEntitySheetsPopupVisible ? ` ${styles['selected']}` : ''}`}
    //             onClick={changeEntitySheetsPopupVisibility}
    //             type="button"
    //         >
    //             <div className={styles['icon-container']}><CubeIcon/></div>
    //             <div className={styles['text']}>Entity Sheets</div>
    //             {arrow && <div className={styles['arrow-container']}><ArrowIcon /></div>}
    //         </button>
    //     </div>
    // );

    const HeaderImgComponent: JSX.Element = React.useMemo(() => {
        return theme === 'gray' ? <LogoGrayIcon /> : <LogoDarkIcon />;
    }, [theme]);

    const userIcomComponent: JSX.Element = React.useMemo(() => {
        return <UserIcon />;
    }, []);

    return (
        <div className={`${styles['side-menu']}${isSideMenuOpened ? ` ${styles['opened']}` : ''}`}
            id={'side-menu-1040391'}
        >
            <div className={styles['content']}
                onClick={handleSideMenuContentClick}
            >
                <div className={styles['header']}>
                    <div className={styles['logo-image-comtainer']}>
                        {HeaderImgComponent}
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
                    <NavButton
                        selected={popupContentType === EPopupContentType.SPHERE_SPACE && isDataPopupOpened}
                        onClick={handleButtonClick(EButtonType.SPHERE_SPACE)}
                        icon={<SphereIcon />}
                        text={selectedProject ? selectedProject.name : 'Spheres'}
                        arrow
                    />
                </div>
                {
                    selectedProject && (
                        <div className={styles['section']}>
                            <div className={styles['title']}>Navigation</div>
                            <NavButton
                                selected={pageContentType === EPageContentType.WORKPLACE_PAGE}
                                onClick={handleButtonClick(EButtonType.WORKPLACE_PAGE)}
                                icon={<WorkplaceIcon />}
                                text="Workplace"
                            />
                            <NavButton
                                selected={pageContentType === EPageContentType.PRODUCT_OVERVIEW_PAGE}
                                onClick={handleButtonClick(EButtonType.PRODUCT_OVERVIEW_PAGE)}
                                icon={<ProductOverviewIcon />}
                                text="Product Overview"
                            />
                            <NavButton
                                selected={pageContentType === EPageContentType.STEERING_COCKPIT_PAGE}
                                onClick={handleButtonClick(EButtonType.STEERING_COCKPIT_PAGE)}
                                icon={<SteeringCockpitIcon />}
                                text="Steering Cockpit"
                            />
                            <NavButton
                                selected={pageContentType === EPageContentType.DECISION_WORKSPACE_PAGE}
                                onClick={handleButtonClick(EButtonType.DECISION_WORKSPACE_PAGE)}
                                icon={<DecisionWorkspaceIcon />}
                                text="Decision Workspace"
                            />
                        </div>
                    )
                }
                {selectedWorkspace && (
                        <div className={styles['section']}>
                            <div className={styles['title']}>{selectedWorkspace !== undefined ? selectedWorkspace.name : 'Operational Workflow'}</div>
                            {chartSectionData.length > 0 &&
                                <NavButton
                                    selected={pageContentType === EPageContentType.WORKFLOW_PROCESS_PAGE}
                                    onClick={handleButtonClick(EButtonType.WORKFLOW_PROCESS_PAGE)}
                                    icon={<OperationalWorkflowIcon />}
                                    text="Workflow process"
                                />
                            }
                        </div>
                    )
                }
                <div className={styles['empty-space']}></div>
                {selectedWorkspace && (
                        <div className={styles['section']}>
                            <div className={styles['title']}>Core</div>
                            <NavButton
                                selected={false}
                                onClick={() => {}}
                                icon={<DataModelIcon />}
                                text="Data model"
                            />
                            <NavButton
                                selected={false}
                                onClick={() => {}}
                                icon={<ConnectIcon />}
                                text="Connect"
                            />
                        </div>
                    )
                }
                <div className={`${styles['account-settings-section']}${popupContentType === EPopupContentType.ACCOUNT_SETTINGS ? ` ${styles['selected-popup']}` : ''}`}>
                    <div className={styles['user-container']}
                        onClick={handleButtonClick(EButtonType.ACCOUNT_SETTINGS)}
                    >
                        <div className={styles['user-icon']}>
                            {userIcomComponent}
                        </div>
                        <div className={styles['user-name']}>{user.firstname + ' ' + user.lastname}</div>
                    </div>
                </div>
            </div>
            {isDataPopupOpened && (
                <DataPopup
                    setIsDataPopupOpened={setIsDataPopupOpened}
                    popupContentType={popupContentType}
                    setPopupContentType={setPopupContentType}
                    updatePageContentType={updatePageContentType}
                    selectSphereSpacePopup={selectSphereSpacePopup}
                />
            )}
        </div>
    );
};