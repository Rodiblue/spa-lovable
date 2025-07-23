import React from 'react';
import styles from './chartSection.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import DataModelIcon from './../../../../assets/sideMenu/FediverseLogo-20.svg?react';
import { dataService } from '../../../../services';
import { RootState } from '../../../../redux/reducers';
import { useSelector } from 'react-redux';
import { IWorkspace } from '../../../../models';

interface IChartSectionProps {
}

export const ChartSection: React.FC<IChartSectionProps> = () => {
    // STATE
    const [supportingData] = React.useState<{
        textBoxComponent: HTMLElement | null
    }>({
        textBoxComponent: null
    });
    const [inputText, setInputText] = React.useState<string | null>(null);
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);

    const test = async () => {
        const testTable: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'prototype_agentic_workflow_routing');
        console.log(selectedWorkspace!.id);
        console.log(testTable);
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

    return (
        <div className={styles['chart-section']}>
            <div className={styles['chart-communication-section']}>
            </div>
            <div className={styles['chat-input-section']}>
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
                            onClick={() => {setInputText(null); supportingData.textBoxComponent!.textContent = ''; test();}}
                            buttonColor={'primary-color'}
                            text={'Send'}
                            icon={<DataModelIcon/>}
                        /> 
                    </div>
                </div>
            </div>
        </div>
    );
};