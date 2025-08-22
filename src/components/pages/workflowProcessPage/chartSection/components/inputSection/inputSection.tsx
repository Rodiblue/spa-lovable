import React from 'react';
import styles from './inputSection.module.scss';
import { MynrButton } from '../../../../../templates/mynrButton/mynrButton';
import DataModelIcon from './../../../../../../assets/sideMenu/FediverseLogo-20.svg?react';
import { useDispatch } from 'react-redux';
import { workflowProcessPageActions } from '../../../../../../redux/actions';

interface IInputSectionProps {}

export const InputSection: React.FC<IInputSectionProps> = () => {
    // REDUX
    const dispatch = useDispatch();
    const updateRequestTexts = (text: string) => {
        dispatch(workflowProcessPageActions.updateRequestText(text));
    };
    // STATE
    const [supportingData] = React.useState<{
        textBoxComponent: HTMLElement | null
    }>({
        textBoxComponent: null
    });
    const [inputText, setInputText] = React.useState<string | null>(null);
    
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
                        onClick={() => {setInputText(null); supportingData.textBoxComponent!.textContent = ''; inputText !== null ? updateRequestTexts(inputText) : updateRequestTexts('');}}
                        buttonColor={'primary-color'}
                        text={'Send'}
                        icon={<DataModelIcon/>}
                    /> 
                </div>
            </div>
        </div>
    );
};