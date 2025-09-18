import React from 'react';
import styles from './selectBox.module.scss';

interface ISelectBoxProps {}

export const SelectBox: React.FC<ISelectBoxProps> = () => {



    return (
        <div className={styles['select-box']}>
            <button className={styles['selected-element']}
                aria-expanded={false}
                aria-controls={'aria'}
                id={'btn-1'}
            ></button>
            <div className={styles['content']} id={'aria'} aria-labelledby={'btn-1'}>
                {/* <ul>
                    <li><a href='#'>1</a></li>
                    <li><a href='#'>2</a></li>
                    <li><a href='#'>3</a></li>
                </ul> */}
            </div>
        </div>
    );
}