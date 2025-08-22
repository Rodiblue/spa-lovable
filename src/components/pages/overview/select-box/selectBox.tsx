import React from 'react';
import styles from './selectBox.module.scss';
import ArrowDownIcon from '../../../../assets/overview/direction-down-arrow-24-icon.svg?react';

interface ISelectBoxProps {
    data: any[];
    selectedElement: any;
    onSelectionChanged: (selected_element: any) => void;
}

export const SelectBox: React.FC<ISelectBoxProps> = (props) => {
    // STATE
    const [isOneElement, setIsOneElement] = React.useState<boolean>(false);
    const [isOpen, setIsOpen] = React.useState<boolean>(false);

    const getElementsList = (): JSX.Element[] => {
        const elementsList: JSX.Element[] = [];
        props.data.forEach((element: any, index: number) => {
            if (element !== props.selectedElement) {
                elementsList.push(
                    <div className={styles.element} key={`${element}-${index}`}>
                        <div className={styles.text}>{element}</div>
                        <div className={styles.freeSpace}></div>
                        <input className={styles.activeGlass}
                            onMouseDown={(e: any) => {changeSelectedElement(element)}}
                        ></input>
                    </div>
                );
            }
        });
        return elementsList;
    };

    const changeSelectedElement = (selected_element: any) => {
        props.onSelectionChanged(selected_element);
        setIsOpen(false); // Close dropdown after selection
    };

    // Calculate the exact height needed for the dropdown
    const getDropdownHeight = (): number => {
        const elementCount = props.data.filter(element => element !== props.selectedElement).length;
        const elementHeight = 36; // Each element is 36px
        const totalHeight = elementCount * elementHeight;
        const maxHeight = 180; // Max height from CSS
        return Math.min(totalHeight, maxHeight);
    };

    // Check if scrolling is needed
    const needsScrollbar = (): boolean => {
        const elementCount = props.data.filter(element => element !== props.selectedElement).length;
        const elementHeight = 36; // Each element is 36px
        const totalHeight = elementCount * elementHeight;
        const maxHeight = 180; // Max height from CSS
        return totalHeight > maxHeight;
    };

    const handleFocus = () => {
        if (!isOneElement) {
            setIsOpen(true);
        }
    };

    const handleBlur = () => {
        setIsOpen(false);
    };

    React.useEffect(() => {
        if (props.data.length > 1) {
            setIsOneElement(false);
        }
        else {
            setIsOneElement(true);
        }
    }, [props.data]);

    return (
        <button 
            className={isOneElement ? `${styles.selectBox} ${styles.oneElement}` : styles.selectBox}
            onFocus={handleFocus}
            onBlur={handleBlur}
        >
            <div className={styles.selectedElement}>
                <div className={styles.text}>{props.selectedElement}</div>
                <div className={styles.arrowIcon}>
                    <ArrowDownIcon/>
                </div>
                <button className={styles.blockingGlass}></button>
            </div>
            <div 
                className={`${styles.elementsContainer} ${isOpen ? styles.open : ''} ${isOpen && needsScrollbar() ? styles.scrollable : ''}`}
                style={isOpen ? { '--dropdown-height': `${getDropdownHeight()}px` } as React.CSSProperties : {}}
            >
                {getElementsList()}
            </div>
        </button>
    );
};