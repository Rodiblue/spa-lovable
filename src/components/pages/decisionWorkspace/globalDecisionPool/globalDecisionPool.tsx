import React from 'react';
import styles from './globalDecisionPool.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import ExportIcon from './../../../../assets/icons/export-20.svg?react';
import { SelectBox as CustomSelectBox } from './components/selectBox/selectBox';

interface IGlobalDecisionPoolProps {};

export const GlobalDecisionPool: React.FC<IGlobalDecisionPoolProps> = () => {
    return (
        <div className={styles['global-decision-pool']}>
            <div className={styles['tools-section']}>
                <div className={styles['info-row']}>
                    <div className={styles['before-part']}>
                        <div className={styles['title']}>Data filters</div>
                        <div className={styles['total-elements-counter']}>
                            <div className={styles['text']}>Total items:</div>
                            <div className={styles['count']}>0</div>
                        </div>
                    </div>
                    <div className={styles['after-part']}>
                        <MynrButton
                            text='Export'
                            buttonStyle='secondary'
                            buttonColor='primary-color'
                            onClick={() => {}}
                            icon={<ExportIcon/>}
                            iconPosition='after'
                            buttonSize='XS'
                        />
                    </div>
                </div>
                <div className={styles['filtering-row']}>
                    <div className={styles['before-part']}>
                        <div className={styles['select-box-container']}>
                            <div className={styles['text']}>{`Categories (3)`}</div>
                            <div className={styles['select-box']}>
                            </div>
                        </div>
                        <div className={styles['select-box-container']}>
                            <div className={styles['text']}>{`Workflows (3)`}</div>
                            <CustomSelectBox/>
                        </div>
                    </div>
                    <div className={styles['after-part']}>
                    </div>
                </div>
            </div>
        </div>
    );
};