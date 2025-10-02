import React from 'react';
import styles from './selectBox.module.scss';
import ArrowDownIcon from './../../../../../../assets/sideMenu/arrow-down-24.svg?react';

interface ISelectBoxProps {
    id: string;
    selectedElement: string;
    elements: string[];
    onSelectedElementChange: (element: string) => void;
    isWorkflowType?: boolean;
}

export const SelectBox: React.FC<ISelectBoxProps> = (props) => {
    // STATE 
    const [isOpen, setIsOpen] = React.useState<boolean>(false);
    const [supportingData] = React.useState<{isOpen: boolean;}>({isOpen: false});

    const getFilteringSelectedWorkflow = (element: string): string => {
        if (props.isWorkflowType) {
            let splitedSelectedWorkflow: string[] = element.split('   ');
            if (splitedSelectedWorkflow.length > 1) {
                return splitedSelectedWorkflow[1];
            };
        }
        return element;
    };

    const contentElements = () => {
        const contentElements: JSX.Element[] = [];
        props.elements.forEach((element: string) => {
            if (element === props.selectedElement) {
                return;
            }
            if (contentElements.length !== 0 ) {
                contentElements.push(
                    <div className={styles['split-line']} key={`split-line-${contentElements.length * 2 + 1}`}></div>
                );
            }
            contentElements.push(
                <button className={styles['content-element']}
                    key={contentElements.length * 2}
                    onClick={() => {
                        props.onSelectedElementChange(element);
                    }}
                    title={getFilteringSelectedWorkflow(element)}
                >
                    {getFilteringSelectedWorkflow(element)}
                </button>
            );
        });
        return contentElements;
    };

    const selectedElementText = () => {
        let selectedElementText = getFilteringSelectedWorkflow(props.selectedElement);
        if (props.selectedElement === '' && props.elements.length === 0) {
            selectedElementText = 'No data'
        }
        else if (props.selectedElement === '' && props.elements.length !== 0) {
            selectedElementText = 'Select category...';
        }
        return selectedElementText;
    };

    const handleClick = (e: MouseEvent) => {
        if ((e.target as Element).id === props.id) {
            supportingData.isOpen = !supportingData.isOpen;
            setIsOpen(supportingData.isOpen);
        }
        else {
            supportingData.isOpen = false;
            setIsOpen(false);
        }
    };

    React.useEffect(() => {
        document.addEventListener('click', handleClick);
        return () => {
            document.removeEventListener('click', handleClick);
        };
    }, []);

    return (
        <div className={styles['select-box']}>
            <button className={`${styles['selected-element']} ${isOpen ? ` ${styles['open']}` : ''}`}
                id={props.id}
                disabled={props.elements.length === 0}
                title={selectedElementText()}
            >
                <span>{selectedElementText()}</span>
                <div className={styles['icon-container']}>
                    <ArrowDownIcon/>
                </div>
            </button>
            {isOpen ?
                <div className={styles['content']}>
                    <div className={styles['content-container']}>
                        {contentElements()}
                    </div>
                </div>
                :
                <></>
            }
        </div>
    );
}