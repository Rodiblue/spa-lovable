import React from 'react';
import styles from './workplace.module.scss';
import { MynrButton } from '../../components/templates/mynrButton/mynrButton';
import DataModelIcon from './../../assets/sideMenu/FediverseLogo-20.svg?react';
import { OperationalWorkflowsSection } from '../../components/pages/workplacePage/operationalWorkflowwSection/operationalWorkflowsSection';
import { mainLayoutActions, workflowProcessPageActions } from '../../redux/actions/index';
import { useDispatch, useSelector } from 'react-redux';
import { EPageContentType } from '../../redux/reducers/mainLayout.reducer';
import { IProject, IWorkspace } from '../../models';
import { RootState } from '../../redux/reducers';

import { useNavigate } from 'react-router-dom';

interface IWorkplacePageProps {
}

export const WorkplacePage: React.FC<IWorkplacePageProps> = () => {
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

    return (
        <div className={styles['workplace-page']}>
            <div className={styles['content']}>
                <div className={styles['header']}>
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
                            buttonStyle='primary'
                            buttonColor={'primary-color'}
                            iconPainting='fill-icon'
                            buttonSize='small'
                            text={'Solve it'}
                            icon={<DataModelIcon/>}
                        /> 
                    </div>
                </div>
                {operationalWorkflowsSectionComponent}
            </div>
        </div>
    );
};