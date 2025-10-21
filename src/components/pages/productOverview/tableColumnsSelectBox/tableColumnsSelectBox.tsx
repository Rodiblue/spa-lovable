import React from 'react';
import styles from './tableColumnsSelectBox.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import FadersIcon from './../../../../assets/icons/Faders-20.svg?react';
import CloseIcon from './../../../../assets/sideMenu/remove-16.svg?react';

interface ITableColumnsSelectBoxProps {};

export const TableColumnsSelectBox: React.FC<ITableColumnsSelectBoxProps> = () => {
    // STATE
    const [isTableColumnsPopupOpened, setIsTableColumnsPopupOpened] = React.useState<boolean>(false);

    // METHODS

    const onApplyButtonClick = () => {

    };

    const changeTableColumnsPopupVisibility = () => {
        setIsTableColumnsPopupOpened(prevState => !prevState);
    };

    return (
        <div className={styles['table-columns-select-box']}>
            <MynrButton
                text='Columns'
                buttonStyle='primary'
                buttonColor='primary-color'
                onClick={changeTableColumnsPopupVisibility}
                icon={<FadersIcon/>}
                buttonSize='small'
            />
            {isTableColumnsPopupOpened &&
                <div className={styles['table-columns-popup']}>
                    <div className={styles['table-columns-popup-content']}>
                        <div className={styles['header']}>
                            <div className={styles['before-part']}>
                                <div className={styles['title']}>Customize Table Columns</div>
                                <div className={styles['description']}>Select which columns to display in the table and reorder them as needed.</div>
                            </div>
                            <div className={styles['after-part']}>
                                <button className={styles['close-button']}
                                    onClick={changeTableColumnsPopupVisibility}
                                >
                                    <CloseIcon/>
                                </button>
                            </div>
                        </div>
                        <div className={styles['body']}>
                        </div>
                        <div className={styles['footer']}>
                            <MynrButton
                                text='Apply'
                                buttonStyle='primary'
                                buttonColor='primary-color'
                                onClick={onApplyButtonClick}
                                buttonSize='small'
                            />
                        </div>
                    </div>
                </div>
            }
        </div>
    );
};