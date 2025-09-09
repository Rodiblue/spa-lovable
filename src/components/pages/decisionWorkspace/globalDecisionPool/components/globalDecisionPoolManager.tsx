import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../redux/reducers';
import { IWorkspace } from '../../../../../models';
import { IDecisionPoolObject } from '../../../../../redux/reducers/decisionPool.reducer';
import { dataService } from '../../../../../services';
import { decisionPoolConstants } from '../../../../../redux/actions';

interface IGlobalDecisionPoolManagerProps {};

export const GlobalDecisionPoolManager: React.FC<IGlobalDecisionPoolManagerProps> = () => {
    // REDUX
    const dispatch = useDispatch();
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);

    const updateDecisionPoolData = (decisionPoolData: IDecisionPoolObject[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA, decisionPoolData});
    };
    // STATE

    const getTableDecisionPoolTable = async (selectedWorkspace: IWorkspace | undefined, desicionPoolTableName: string) => {
        if (selectedWorkspace !== undefined) {
            const newDecisionPoolData: IDecisionPoolObject[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, desicionPoolTableName);
            updateDecisionPoolData(newDecisionPoolData);
        }
    };

    React.useEffect(() => {
        
    }, []);

    React.useEffect(() => {
        getTableDecisionPoolTable(selectedWorkspace ,'decision_pool');
    }, [selectedWorkspace]);

    return (
        <></>
    );
}
        