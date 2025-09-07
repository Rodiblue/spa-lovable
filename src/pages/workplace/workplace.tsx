import React from 'react';
import styles from './workplace.module.scss';
import { MynrButton } from '../../components/templates/mynrButton/mynrButton';
import DataModelIcon from './../../assets/sideMenu/FediverseLogo-20.svg?react';

import PhaseOutIcon from './../../assets/sideMenu/Cube-24.svg?react';
import PricingOptimizIcon from './../../assets/sideMenu/CurrencyCircleDollar-24.svg?react';
import CrossSellingAnalysisIcon from './../../assets/sideMenu/LinkSimpleHorizontal-24.svg?react';
import ModularizationApproachIcon from './../../assets/sideMenu/SquaresFour-24.svg?react';
import PortfolioSimplificationIcon from './../../assets/sideMenu/BagSimple-24.svg?react';
import { OperationalWorkflowsSection } from '../../components/pages/workplacePage/operationalWorkflowwSection/operationalWorkflowsSection';
import { mainLayoutActions, workflowProcessPageActions } from '../../redux/actions/index';
import { useDispatch, useSelector } from 'react-redux';
import { EPageContentType } from '../../redux/reducers/mainLayout.reducer';
import { useNavigate } from 'react-router-dom';
import { IProject, IWorkspace } from '../../models';
import { RootState } from '../../redux/reducers';

import { useNavigate, useParams } from 'react-router-dom';

interface IWorkplacePageProps {
}

const promptList: {icon: JSX.Element; text: string;}[] = [
    {icon: <PhaseOutIcon/>, text: 'Phase out case'},
    {icon: <PricingOptimizIcon/>, text: 'Pricing optimization'},
    {icon: <CrossSellingAnalysisIcon/>, text: 'Cross Selling Analysis'},
    {icon: <ModularizationApproachIcon/>, text: 'Modularization Approach'},
    {icon: <PortfolioSimplificationIcon/>, text: 'Portfolio Simplification'},
];

export const WorkplacePage: React.FC<IWorkplacePageProps> = () => {
    const navigate = useNavigate();
    const textBoxComponent = React.useRef<HTMLDivElement>(null);
    // REDUX
    const dispatch = useDispatch();
    const selectedProject: IProject | undefined = useSelector((state: RootState) => state.appData.selectedProject);
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    const updateRequestTexts = (text: string) => {
        dispatch(workflowProcessPageActions.updateRequestText(text));
    };
    const updatePageContentType = (pageContentType: EPageContentType) => {
        dispatch(mainLayoutActions.updatePageContentType(pageContentType));
    };
    const updateIsChartCreated = (isChartCreted: boolean) => {
        dispatch(workflowProcessPageActions.updateIsChartCreated(isChartCreted));
    };
    // STATE
    const [inputText, setInputText] = React.useState<string | null>(null);
    const [selectedPrompt, setSelectedPrompt] = React.useState<string>('');

    const changeSelectedPrompt = (prompt: string) => {
        if (prompt === selectedPrompt) {
            setSelectedPrompt('');
            textBoxComponent.current!.textContent = null;
            setInputText(null);
        }
        else {
            setSelectedPrompt(prompt);
            textBoxComponent.current!.textContent = prompt;
            setInputText(prompt);
        }
    };

    const getpromptComponents = (): JSX.Element[] => {
        const promptComponents: JSX.Element[] = [];
        promptList.forEach((element: {icon: JSX.Element; text: string;}, index: number) => {
            promptComponents.push(
                <div className={selectedPrompt === element.text ? `${styles['prompt']} ${styles['selected']}` : styles['prompt']}
                    key={index}
                    onClick={() => changeSelectedPrompt(element.text)}
                >
                    <div className={styles['icon-container']}>
                        {element.icon}
                    </div>
                    <div className={styles['text']}>{element.text}</div>
                </div>
            );
        });
        return promptComponents;
    };

    const getStringWithoutSpace = (value: string): string => {
        let stringWithoutSpace: string = '';
        value.split(' ').forEach((element: string, index: number) => {index > 0 ? stringWithoutSpace = stringWithoutSpace + '_' + element : stringWithoutSpace = stringWithoutSpace + element})
        return stringWithoutSpace;
    };

    const onTextBoxFocusChange = () => {
        if (inputText === null) {
            setInputText('');
        }
    };

    const onCreateChatButtonClick = () => {
        setInputText(null);
        setSelectedPrompt('');
        updateIsChartCreated(false);
        if (typeof textBoxComponent.current!.textContent === 'string') {
            updateRequestTexts(textBoxComponent.current!.textContent);
        }
        textBoxComponent.current!.textContent = '';
        updatePageContentType(EPageContentType.WORKFLOW_PROCESS_PAGE);
        navigate(`/sphere/${selectedProject ? getStringWithoutSpace(selectedProject.name) : 'NoSphere'}/analysis/${selectedWorkspace ? getStringWithoutSpace(selectedWorkspace.name) : 'NoAnalysis'}/workflow-process`);
    };

    const keyUpHandler = () => {
        setInputText(textBoxComponent.current!.textContent);
    };

    const operationalWorkflowsSectionComponent = React.useMemo(() => {
        return (<OperationalWorkflowsSection/>);
    }, []);
    

    React.useEffect(() => {
        document.addEventListener("keyup", keyUpHandler);
        return () => {
            document.removeEventListener("keyup", keyUpHandler);
        }
    }, []);

    const navigate = useNavigate();
    const { sphere_name, analysis_name } = useParams();

    return (
        <div className={styles['workplace-page']}>
            <div className={styles['content']}>
                <div className={styles['header']}>
                    <MynrButton
                        onClick={() => navigate(`/sphere/${sphere_name}/analysis/${analysis_name}/overview`)}
                        text="Go to Overview"
                        buttonColor="primary-color"
                    />
                    <div className={styles['loader']}>
                        <div className={styles['loading-line']}></div>
                    </div>
                    <div className={styles['title']}>What challenge are you facing today?</div>
                    <div className={styles['description']}>Describe your business challenge and get AI-powered insights, recommendations, and actionable strategies tailored to your specific needs.</div>
                </div>
                <div className={styles['input-area']}>
                    <span role={"textbox"}
                        onFocus={onTextBoxFocusChange}
                        id={`prompt-iptup-box-8293873`}
                        ref={textBoxComponent}
                        contentEditable
                        className={styles['text-area']}
                    ></span>
                    {inputText === null ?
                        <div className={styles['start-text']}>Describe your problem here</div>
                        :
                        <></>
                    }
                    <div className={styles['button-container']}>
                        <MynrButton
                            onClick={onCreateChatButtonClick}
                            buttonColor={'primary-color'}
                            text={'Solve it'}
                            icon={<DataModelIcon/>}
                        /> 
                    </div>
                </div>
                <div className={styles['prompt-section']}>
                    <div className={styles['title']}>Or choose a predefined path:</div>
                    <div className={styles['prompt-container']}>
                        {getpromptComponents()}
                    </div>
                </div>
                {operationalWorkflowsSectionComponent}
            </div>
        </div>
    );
};