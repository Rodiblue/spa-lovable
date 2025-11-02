import React from 'react';
import styles from './toolsPanel.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import SeeRelationsIcon from './../../../../assets/icons/TreeStructure.svg?react';
import { EProductOverviewContentType, IProductOverviewState } from '../../../../redux/reducers/productOverview.reducer';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/reducers';
import PlusIcon from './../../../../assets/icons/plusIcon.svg?react';

interface IToolsPanelProps {};

export const ToolPanel: React.FC<IToolsPanelProps> = () => {
    // REDUX
    const selectedElements: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).selectedElements);
    const contentType: EProductOverviewContentType = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).contentType);
    
    const onSeeRelationsClick = (e: any) => {
        e.stopPropagation();
    };

    const onAddToDecisiomPoolClick = (e: any) => {
        e.stopPropagation();
    };

    return (
        <div className={styles['tools-panel']}>
            <div className={styles['tools-panel-border']}>
                <div className={styles['content']}>
                    <div className={styles['selected-elements-amount']}>{selectedElements[contentType].length} selected</div>
                    <MynrButton
                        text='See Relations'
                        buttonStyle='secondary'
                        buttonColor='primary-color'
                        onClick={onSeeRelationsClick}
                        iconPainting='fill-icon'
                        icon={<SeeRelationsIcon/>}
                        buttonSize='XS'
                    />
                    <MynrButton
                        text='Add to Decision Pool'
                        buttonStyle='secondary'
                        buttonColor='primary-color'
                        onClick={onAddToDecisiomPoolClick}
                        icon={<PlusIcon/>}
                        buttonSize='XS'
                    />
                </div>
            </div>
        </div>
    );
};