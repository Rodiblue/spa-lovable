import React from 'react';
import styles from './create-category-popup.module.scss';
import { ReactComponent as FolderIcon } from './../../../../../../../assets/icons-categories/default-icons/folder-icon.svg';
import { ReactComponent as CloseIcon } from './../../../../../../../assets/icons-categories/default-icons/x-close-icon.svg';
import { TextBox } from 'devextreme-react';
import ModeOnGraph from '../../../../../../discover-page-components/graphs/modeOnGraph';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../../redux/reducers';
// import { TextBox } from 'devextreme-react';
// import { IDecisionPoolObject } from '../../../../../../redux/reducers/decisionPool.reducer';
// import { useDispatch, useSelector } from 'react-redux';
// import { RootState } from '../../../../../../redux/reducers';
// import { discoverGraphsActions } from '../../../../../../redux/actions';
// import PrimalGraph, { EGraphType } from '../../../../graphs/primalGraph';
// import CustomeGraph from '../../../../graphs/customeGraph';

interface ICreateCategoryPopupProps {
    popupVisible: boolean;
    closePopup: Function;
}

export const CreateCategoryPopup: React.FC<ICreateCategoryPopupProps> = (props) => {
    // REDUX
    const mode_on_graph: ModeOnGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_on_graph);
    // const category_list: Set<string> = useSelector((state: RootState) => state.discoverGraphs.category_list);
    // const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    // ACTIONS
    // const dispatch = useDispatch();
    // const updateCategoryList = (category_list: Set<string>) => {
    //     dispatch(discoverGraphsActions.updateCategoryList(category_list));
    // };
    // const updateSelectedCategory = (selected_category: string) => {
    //     dispatch(discoverGraphsActions.updateSelectedCategory(selected_category));
    // };

    // const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    // const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    // const dispatch = useDispatch();
    // const setDecisionPoolData = (decisionPoolData: IDecisionPoolObject[]) => {
    //     dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA, decisionPoolData});
    // };
    // const dispatch = useDispatch();
    // const setDecisionPoolData = (decisionPoolData: IDecisionPoolObject[]) => {
    //     dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA, decisionPoolData});
    // };
    // const updateCategoryNames = (category_names: string[]) => {
    //     dispatch(discoverGraphsActions.updateCategoryNames(category_names));
    // };
    // STATE
    const [new_category_name, set_new_category_name] = React.useState<string | undefined>(undefined);
    const [is_created_copy_category, set_created_copy_category] = React.useState<boolean>(false);

    const onTextChanged = (e: any) => {
        set_new_category_name(e.value);
    };

    const onCreateCategoryClick = (): boolean => {
        let no_copy: boolean = true;
        const new_category_list: Set<string> = new Set();
        mode_on_graph?.getCategoryList().forEach((name: string) => {
            new_category_list.add(name);
            if (name === new_category_name) {
                no_copy = false;
            }
        });
        if (new_category_name === '' || new_category_name === undefined) {
            return true;
        }
        if (no_copy) {
            new_category_list.add(new_category_name);
            mode_on_graph?.setCategoryList(new_category_list);
            mode_on_graph?.setSelectedCategory(new_category_name);
            set_new_category_name('');
            props.closePopup();
            set_created_copy_category(false);
            mode_on_graph?.updateGraphNodesInfoByEntitiesMethod();
            return false;
        }
        set_created_copy_category(true);
        return true;
    };


    return (
        <>
            <div className={styles['opacity-background']}
                onClick={(e: any) => {props.closePopup(false)}}
                style={props.popupVisible ? {visibility: 'visible'} : {visibility: 'hidden'}}
            >
                <div className={styles['create-category-popup']}
                    onClick={(e: any) => {e.stopPropagation()}}
                >
                    <div className={styles['one-row']}>
                        <div className={styles['icon-one-container']}>
                            <FolderIcon/>
                        </div>
                        <button className={styles['close-button']}
                            onClick={(e: any) => {props.closePopup(false)}}
                        >
                            <CloseIcon/>
                        </button>
                    </div>
                    <div className={styles['two-row']}>
                        <div className={styles['header-block']}>
                            <div className={styles['header-text']}>Create category</div>
                            <div className={styles['description-text']}>Please enter a name for this category</div>
                        </div>
                        <div className={styles['input-category-block']}>
                            <div className={styles['intup-block-title']}>Category name</div>
                            <div className={styles['intup-container']}>
                                <TextBox
                                    style={{boxShadow: '0 0 0 1px rgba(0, 0, 0, 0)', marginBottom: '0px'}}
                                    placeholder={'Enter the name'}
                                    // stylingMode="outlined"
                                    // valueChangeEvent="keyup"
                                    value={new_category_name}
                                    onValueChanged={onTextChanged}
                                    showClearButton={true}
                                    height="24px"
                                    width={'100%'}
                                ></TextBox>
                            </div>
                            <div className={styles['message-copy-category']}
                                style={is_created_copy_category ? {color: '#EA3351'} : {color: '#FFFFFF'}}
                            >This category name exist</div>
                        </div>
                    </div>
                    <div className={styles['three-row']}>
                        <button className={styles['cancel-button']}
                            onClick={(e: any) => {props.closePopup(false)}}
                        >
                            <div className={styles['text']}>Cancel</div>
                        </button>
                        <button className={styles['confirm-button']}
                            onClick={(e: any) => {onCreateCategoryClick()}}
                        >
                            <div className={styles['text']}>Confirm</div>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}