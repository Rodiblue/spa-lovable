import React from 'react';
import styles from './function-loading-popup.module.scss'
import ImpactFunctionLoaderIcon from '../../../../../../assets/impact-page/impact-function-loader-icon.svg?react';
import { RootState } from '../../../../../../redux/reducers';
import { useSelector } from 'react-redux';

interface IFunctionLoadingPopup {
}

export const FunctionLoadingPopup: React.FC<IFunctionLoadingPopup> = (props) => {
    // REDUX
    const impact_function_loading: boolean = useSelector((state: RootState) => state.csFunctions.impact_function_loading);
    // actions

    return (
        <>
            <div className={styles['function-loading-popup-background']}
                style={impact_function_loading ? {visibility: 'visible'} : {visibility: 'hidden'}}
            >
                <div className={styles['function-loading-popup']}>
                    <div className={styles['content']}>
                        <div className={styles['title']}>
                            <div className={styles['header']}>The Impact function is</div>
                            <div className={styles['header-description']}>Loading...</div>
                        </div>
                        <div className={styles['loader']}>
                            <div className={styles['loader-icon']}>
                                <ImpactFunctionLoaderIcon/>
                            </div>
                            <div className={styles['loeader-description']}>Please wait for a few seconds</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}