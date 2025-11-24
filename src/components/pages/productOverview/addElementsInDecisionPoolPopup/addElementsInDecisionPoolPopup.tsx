import { Popup } from 'devextreme-react';
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/reducers';
// import styles from './addElementsInDecisionPoolPopup.module.scss';
// import { Popup } from 'devextreme-react';

interface IAddElementsInDecisionPoolPopupProps {};

export const AddElementsInDecisionPoolPopup: React.FC<IAddElementsInDecisionPoolPopupProps> = () => {
    // REDUX
    const isAddElementsInDecisionPoolPopupVisible: boolean = useSelector((state: RootState) => (state.productOverview).isAddElementsInDecisionPoolPopupVisible);
    
    
    return (
        <Popup
            visible={isEntitySheetsPopupVisible}
            onHiding={onClose}
            dragEnabled={false}
            showTitle={false}
            width={'calc(100% - 20px)'}
            height={'calc(100% - 20px)'}
            showCloseButton={true}
        ></Popup>
    );
};