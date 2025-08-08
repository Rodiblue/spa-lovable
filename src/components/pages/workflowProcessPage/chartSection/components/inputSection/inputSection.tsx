import React from 'react';
import styles from './inputSection.module.scss';
import { MynrButton } from '../../../../../templates/mynrButton/mynrButton';
import DataModelIcon from './../../../../../../assets/sideMenu/FediverseLogo-20.svg?react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../../redux/reducers';
import { workflowProcessPageActions } from '../../../../../../redux/actions';
import { IWorkspace } from '../../../../../../models';
import { dataService } from '../../../../../../services';

interface IInputSectionProps {}

export const InputSection: React.FC<IInputSectionProps> = () => {
    // REDUX
    const dispatch = useDispatch();
    const testValue: {value: string} = useSelector((state: RootState) => state.workflowProcessPage.testValue);
    function updateTestValue (testValue: {value: string}) {
        dispatch(workflowProcessPageActions.updateTestValue(testValue));
    };
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    // STATE
    const [supportingData] = React.useState<{
        textBoxComponent: HTMLElement | null
    }>({
        textBoxComponent: null
    });
    const [inputText, setInputText] = React.useState<string | null>(null);
    const [testTwo] = React.useState<{value: string}>({value: 'testTwo'});
    
    const onTextBoxFocusChange = () => {
        if (inputText === null) {
            setInputText('');
        }
    };

    const testFunc = async () => {
        console.log(testValue.value)
        console.log(testTwo)
        testTwo.value = '-----';
        updateTestValue({value: 'test new'});
        let testTable: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'prototype_agentic_workflow_routing');
        testTable = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'prototype_agentic_workflow_routing');
        testTable = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'prototype_agentic_workflow_routing');
        testTable = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'prototype_agentic_workflow_routing');
        testTable = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'prototype_agentic_workflow_routing');
        testTable = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'prototype_agentic_workflow_routing');
        testTable = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'prototype_agentic_workflow_routing');
        console.log(testTable);
        setTimeout(() => {
            console.log('await')
        }, 3000);
        
        console.log(testValue)
        console.log(testTwo);
        testTwo.value = 'testTwo';
        updateTestValue({value: ''});
    };

    const keyUpHandler = () => {
        setInputText(supportingData.textBoxComponent!.textContent);
        testFunc();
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
                        onClick={() => {setInputText(null); supportingData.textBoxComponent!.textContent = '';}}
                        buttonColor={'primary-color'}
                        text={'Send'}
                        icon={<DataModelIcon/>}
                    /> 
                </div>
            </div>
        </div>
    );
};