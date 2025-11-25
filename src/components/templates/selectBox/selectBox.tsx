import React from 'react';
import styles from './selectBox.module.scss';
import DirectionDownIcon from '../../../assets/icons/direction-down.svg?react';

// Constants
const ELEMENT_HEIGHT = 24;
const MAX_ELEMENTS_VISIBLE = 5; // Maximum number of elements visible in dropdown
const MAX_DROPDOWN_HEIGHT = ELEMENT_HEIGHT * MAX_ELEMENTS_VISIBLE;

interface SelectBoxProps<T> {
  /** Array of data items to display in the dropdown */
  elements: T[];
  /** Function to get the value/key for each element */
  getValue: (element: T) => string | number;
  /** Function to get the display label for each element */
  getLabel: (element: T) => string;
  /** Currently selected element */
  selectedValue?: T | null;
  /** Callback function called when selection changes */
  onChange: (selectedElement: T) => void;
  /** Placeholder text when no element is selected */
  placeholder?: string;
  /** Whether the select box is disabled */
  disabled?: boolean;
  /** Additional CSS class name */
  className?: string;
  /** Optional label text to display above the select box */
  label?: string;
}

/**
 * Custom hook to manage dropdown state and calculations
 */
const useDropdownState = <T,>(elements: T[]) => {
    const [isOneElement, setIsOneElement] = React.useState<boolean>(false);
    const [isOpen, setIsOpen] = React.useState<boolean>(false);
    const [clickedElementKey, setClickedElementKey] = React.useState<string | null>(null);

    // Update one element state when data changes
    React.useEffect(() => {
        setIsOneElement(elements.length <= 1);
    }, [elements]);

    // Calculate available elements (include selected element, keep original order)
    const availableElements = React.useMemo(() => {
        // Return all elements in their original order, including the selected one
        return elements;
    }, [elements]);

    // Calculate dropdown height (content height + padding: 4px top + 4px bottom = 8px)
    const dropdownHeight = React.useMemo(() => {
        const elementCount = availableElements.length;
        const totalHeight = elementCount * ELEMENT_HEIGHT;
        const contentHeight = Math.min(totalHeight, MAX_DROPDOWN_HEIGHT);
        return contentHeight + 8; // Add 8px for padding (4px top + 4px bottom)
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
        needsScrollbar,
        clickedElementKey,
        setClickedElementKey
    };
};

/**
 * SelectBox component for displaying a dropdown selection interface
 * 
 * @param props - Component props
 * @returns JSX element
 */
export const SelectBox = <T,>(props: SelectBoxProps<T>) => {
    const rootRef = React.useRef<HTMLButtonElement | null>(null);
    const {
        isOneElement,
        isOpen,
        setIsOpen,
        availableElements,
        dropdownHeight,
        needsScrollbar,
        clickedElementKey,
        setClickedElementKey
    } = useDropdownState(props.elements);

    /**
     * Toggles the dropdown open/close on click
     */
    const handleToggleOpen = React.useCallback(() => {
        if (!isOneElement && !props.disabled) {
            setIsOpen((prev) => !prev);
        }
    }, [isOneElement, props.disabled, setIsOpen]);

    /**
     * Handles element selection
     */
    const handleElementSelection = React.useCallback((selectedElement: T) => {
        const elementKey = `${props.getValue(selectedElement)}`;
        setClickedElementKey(elementKey);
        props.onChange(selectedElement);
        
        // Delay closing to show green color briefly
        setTimeout(() => {
            setIsOpen(false);
            // Clear clicked state after dropdown closes
            setTimeout(() => {
                setClickedElementKey(null);
            }, 50);
        }, 150);
    }, [props, setIsOpen, setClickedElementKey]);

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
        return availableElements.map((element: T, index: number) => {
            const elementKey = `${props.getValue(element)}-${index}`;
            const isClicked = clickedElementKey === `${props.getValue(element)}`;
            const elementClasses = [
                styles['select-box_element'],
                isClicked ? styles['select-box_element--clicked'] : ''
            ].filter(Boolean).join(' ');
            
            return (
                <div className={elementClasses} key={elementKey}>
                    <div className={styles['select-box_element-text']}>{props.getLabel(element)}</div>
                    <div className={styles['select-box_element-free-space']}></div>
                    <div 
                        className={styles['select-box_element-active-glass']}
                        onMouseDown={() => handleElementSelection(element)}
                        role="button"
                        tabIndex={-1}
                    />
                </div>
            );
        });
    }, [availableElements, handleElementSelection, props, clickedElementKey]);

    /**
     * Gets the CSS classes for the select box
     */
    const getSelectBoxClasses = React.useCallback(() => {
        const classes = [styles['select-box']];
        if (props.className) {
            classes.push(props.className);
        }
        if (isOneElement) {
            classes.push(styles['select-box--one-element']);
        }
        if (isOpen) {
            classes.push(styles['select-box--open']);
        }
        if (props.disabled) {
            classes.push(styles['select-box--disabled']);
        }
        return classes.join(' ');
    }, [isOneElement, isOpen, props.className, props.disabled]);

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

    const selectBoxButton = (
        <button 
            ref={rootRef}
            className={getSelectBoxClasses()}
            onClick={handleToggleOpen}
            onBlur={handleBlur}
            disabled={props.disabled}
        >
            <div className={styles['select-box_selected-element']}>
                <div className={styles['select-box_text']}>
                    {props.selectedValue ? props.getLabel(props.selectedValue) : (props.placeholder || 'Select an option')}
                </div>
                <div className={styles['select-box_arrow-icon']}>
                    <DirectionDownIcon/>
                </div>
                <div className={styles['select-box_blocking-glass']} />
            </div>
            <div 
                className={getElementsContainerClasses()}
                style={getElementsContainerStyles()}
                onMouseDown={(e) => e.preventDefault()}
            >
                <div className={styles['select-box_elements-scroll-container']}>
                    {renderElementsList()}
                </div>
            </div>
        </button>
    );

    // If label is provided, wrap in group container
    if (props.label) {
        return (
            <div className={styles['select-box-group']}>
                <label className={`${styles['select-box-label']} h8`}>
                    {props.label}
                </label>
                {selectBoxButton}
            </div>
        );
    }

    return selectBoxButton;
};
