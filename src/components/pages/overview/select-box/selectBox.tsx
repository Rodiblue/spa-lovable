import React from 'react';
import styles from './selectBox.module.scss';
import ArrowDownIcon from '../../../../assets/overview/direction-down-arrow-24-icon.svg?react';

// Constants
const ELEMENT_HEIGHT = 36;
const MAX_ELEMENTS_VISIBLE = 5; // Maximum number of elements visible in dropdown
const MAX_DROPDOWN_HEIGHT = ELEMENT_HEIGHT * MAX_ELEMENTS_VISIBLE;

interface ISelectBoxProps {
    /** Array of data items to display in the dropdown */
    data: any[];
    /** Currently selected element */
    selectedElement: any;
    /** Callback function called when selection changes */
    onSelectionChanged: (selectedElement: any) => void;
}

/**
 * Custom hook to manage dropdown state and calculations
 */
const useDropdownState = (data: any[], selectedElement: any) => {
    const [isOneElement, setIsOneElement] = React.useState<boolean>(false);
    const [isOpen, setIsOpen] = React.useState<boolean>(false);

    // Update one element state when data changes
    React.useEffect(() => {
        setIsOneElement(data.length <= 1);
    }, [data]);

    // Calculate available elements (excluding selected)
    const availableElements = React.useMemo(() => {
        return data.filter(element => element !== selectedElement);
    }, [data, selectedElement]);

    // Calculate dropdown height
    const dropdownHeight = React.useMemo(() => {
        const elementCount = availableElements.length;
        const totalHeight = elementCount * ELEMENT_HEIGHT;
        return Math.min(totalHeight, MAX_DROPDOWN_HEIGHT);
    }, [availableElements]);

    // Check if scrolling is needed
    const needsScrollbar = React.useMemo(() => {
        const elementCount = availableElements.length;
        const totalHeight = elementCount * ELEMENT_HEIGHT;
        return totalHeight > MAX_DROPDOWN_HEIGHT;
    }, [availableElements]);

    return {
        isOneElement,
        isOpen,
        setIsOpen,
        availableElements,
        dropdownHeight,
        needsScrollbar
    };
};

/**
 * SelectBox component for displaying a dropdown selection interface
 * 
 * @param props - Component props
 * @returns JSX element
 */
export const SelectBox: React.FC<ISelectBoxProps> = (props) => {
    const rootRef = React.useRef<HTMLButtonElement | null>(null);
    const {
        isOneElement,
        isOpen,
        setIsOpen,
        availableElements,
        dropdownHeight,
        needsScrollbar
    } = useDropdownState(props.data, props.selectedElement);

    /**
     * Toggles the dropdown open/close on click
     */
    const handleToggleOpen = React.useCallback(() => {
        if (!isOneElement) {
            setIsOpen((prev) => !prev);
        }
    }, [isOneElement, setIsOpen]);

    /**
     * Handles element selection
     */
    const handleElementSelection = React.useCallback((selectedElement: any) => {
        props.onSelectionChanged(selectedElement);
        setIsOpen(false);
    }, [props, setIsOpen]);

    // Removed auto-open on focus to avoid click-open immediately closing due to focus/click order

    /**
     * Handles blur event on the select box
     */
    const handleBlur = React.useCallback(() => {
        // Defer to allow click/mousedown to set activeElement first
        setTimeout(() => {
            const container = rootRef.current;
            const active = document.activeElement as Node | null;
            if (container && (!active || !container.contains(active))) {
                setIsOpen(false);
            }
        }, 0);
    }, [setIsOpen]);

    /**
     * Renders the list of available elements
     */
    const renderElementsList = React.useCallback((): JSX.Element[] => {
        return availableElements.map((element: any, index: number) => (
            <div className={styles['select-box_element']} key={`${element}-${index}`}>
                <div className={styles['select-box_element-text']}>{element}</div>
                <div className={styles['select-box_element-free-space']}></div>
                <div 
                    className={styles['select-box_element-active-glass']}
                    onMouseDown={() => handleElementSelection(element)}
                    role="button"
                    tabIndex={-1}
                />
            </div>
        ));
    }, [availableElements, handleElementSelection]);

    /**
     * Gets the CSS classes for the select box
     */
    const getSelectBoxClasses = React.useCallback(() => {
        const classes = [styles['select-box']];
        if (isOneElement) {
            classes.push(styles['select-box--one-element']);
        }
        if (isOpen) {
            classes.push(styles['select-box--open']);
        }
        return classes.join(' ');
    }, [isOneElement, isOpen]);

    /**
     * Gets the CSS classes for the elements container
     */
    const getElementsContainerClasses = React.useCallback(() => {
        const baseClasses = [styles['select-box_elements-container']];
        
        if (isOpen) {
            baseClasses.push(styles['select-box_elements-container--open']);
        }
        
        if (isOpen && needsScrollbar) {
            baseClasses.push(styles['select-box_elements-container--scrollable']);
        }
        
        return baseClasses.join(' ');
    }, [isOpen, needsScrollbar]);

    /**
     * Gets the inline styles for the elements container
     */
    const getElementsContainerStyles = React.useCallback((): React.CSSProperties => {
        return isOpen 
            ? { '--dropdown-height': `${dropdownHeight}px` } as React.CSSProperties 
            : {};
    }, [isOpen, dropdownHeight]);

    return (
        <button 
            ref={rootRef}
            className={getSelectBoxClasses()}
            onClick={handleToggleOpen}
            onBlur={handleBlur}
        >
            <div className={styles['select-box_selected-element']}>
                <div className={styles['select-box_text']}>{props.selectedElement}</div>
                <div className={styles['select-box_arrow-icon']}>
                    <ArrowDownIcon/>
                </div>
                <div className={styles['select-box_blocking-glass']} />
            </div>
            <div 
                className={getElementsContainerClasses()}
                style={getElementsContainerStyles()}
                onMouseDown={(e) => e.preventDefault()}
            >
                {renderElementsList()}
            </div>
        </button>
    );
};