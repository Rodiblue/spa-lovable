import React, { useState } from 'react';
import styles from './impactSelectBox.module.scss';
import { _t } from '../../../../../../localization';
import ArrowDownIcon from '../../../../../../assets/icons/arrow-down.svg?react';

interface ImpactSelectBoxProps<T> {
  elements: T[];
  getValue: (element: T) => string | number;
  getLabel: (element: T) => string;
  onChange: (element: T) => void;
}

export const ImpactSelectBox = <T,>(props: ImpactSelectBoxProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<T | null>(null);

  const handleSelect = (option: T) => {
    setSelected(option);
    props.onChange(option);
    setIsOpen(false);
  };

  return (
    <div className={styles['selectContainer']}>
      <div 
        className={`${styles['selectTrigger']} ${isOpen ? styles['active'] : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selected ? props.getLabel(selected) : _t('select_tab')}</span>
        <div className={`${styles['arrow']} ${isOpen ? styles['open'] : ''}`}>
            <ArrowDownIcon/>
        </div>
      </div>

      {isOpen && props.elements.length > 0 && (
        <div className={styles['dropdown']}>
          {props.elements.map((option, index) => (
            <div
              key={props.getValue(option)}
              className={`${styles['option']} ${selected === option ? styles['selected'] : ''}`}
              onClick={() => handleSelect(option)}
            >
              {props.getLabel(option)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};