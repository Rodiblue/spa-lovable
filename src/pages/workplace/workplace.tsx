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
    // STATE
    const [supportingData] = React.useState<{
        textBoxComponent: HTMLElement | null
    }>({
        textBoxComponent: null
    });
    const [inputText, setInputText] = React.useState<string | null>(null);
    const [selectedPrompt, setSelectedPrompt] = React.useState<string>('');

    const changeSelectedPrompt = (prompt: string) => () => {
        if (prompt === selectedPrompt) {
            setSelectedPrompt('');
            supportingData.textBoxComponent!.textContent = null;
            setInputText(null);
        }
        else {
            setSelectedPrompt(prompt);
            supportingData.textBoxComponent!.textContent = prompt;
            setInputText(prompt);
        }
    };

    const getpromptComponents = (): JSX.Element[] => {
        const promptComponents: JSX.Element[] = [];
        promptList.forEach((element: {icon: JSX.Element; text: string;}, index: number) => {
            promptComponents.push(
                <div className={selectedPrompt === element.text ? `${styles['prompt']} ${styles['selected']}` : styles['prompt']}
                    key={index}
                    onClick={changeSelectedPrompt(element.text)}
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

    const onTextBoxFocusChange = () => {
        if (inputText === null) {
            setInputText('');
        }
    };

    const keyUpHandler = () => {
        setInputText(supportingData.textBoxComponent!.textContent);
    };

    React.useEffect(() => {
        supportingData.textBoxComponent = document.getElementById('prompt-iptup-box-8293873')!;
        //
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
                            onClick={() => {setInputText(null); setSelectedPrompt(''); supportingData.textBoxComponent!.textContent = '';}}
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
                <OperationalWorkflowsSection/>
            </div>
        </div>
    );
};