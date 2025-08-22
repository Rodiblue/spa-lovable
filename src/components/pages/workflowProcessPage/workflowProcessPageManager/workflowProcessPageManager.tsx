import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { workflowProcessPageActions } from '../../../../redux/actions';
import { RootState } from '../../../../redux/reducers';
import { IChartSectionElement, IElementType } from '../../../../redux/reducers/workflowProcessPage.reducer';
import { workflowProcessPageTestData } from '../testData';

interface IWorkplacePageProps {};

const WorkflowProcessPageManager: React.FC<IWorkplacePageProps> = () => {
    // REDUX
    const dispatch = useDispatch();
    const requestText: string = useSelector((state: RootState) => state.workflowProcessPage.requestText);
    const updateRequestTexts = (text: string) => {
        dispatch(workflowProcessPageActions.updateRequestText(text));
    };
    const chartSectionData: IChartSectionElement[] = useSelector((state: RootState) => state.workflowProcessPage.chartSectionData);
    const updateChartSectionData = (data: IChartSectionElement[]) => {  
        dispatch(workflowProcessPageActions.updateChartSectionData(data));
    };
    const updateResultSectionData = (data: IElementType[]) => {
        dispatch(workflowProcessPageActions.updateResultSectionData(data));
    };
    const updateIsLoading = (isLoading: boolean) => {
        dispatch(workflowProcessPageActions.updateIsLoading(isLoading));
    };
    const isChartCreated: boolean = useSelector((state: RootState) => state.workflowProcessPage.isChartCreted);
    const updateIsChartCreated = (isChartCreted: boolean) => {
        dispatch(workflowProcessPageActions.updateIsChartCreated(isChartCreted));
    };
    // STATE

    const getResponseDescription = () => {
        updateIsLoading(true);
        updateRequestTexts('');
        const newChartSectionData: IChartSectionElement[] = [...chartSectionData];
        newChartSectionData.push({
            requestText: requestText,
            requestData: []
        });
        updateChartSectionData(newChartSectionData);
        updateResultSectionData([]);
        let timeOfChartCreation: number = 0;
        if (!isChartCreated) {
            timeOfChartCreation = 5000;
        };
        setTimeout(() => {
            if (!isChartCreated) {
                updateIsChartCreated(true);
            };
            setTimeout(() => {
                const testData: IElementType[] = workflowProcessPageTestData;
                const newChartSectionDataLevelTwo: IChartSectionElement[] = [...newChartSectionData];
                const newResultSectionData: IElementType[] = [];
                testData.forEach((value: IElementType) => {
                    if (value.workflow_section === 'request') {
                        newChartSectionDataLevelTwo[newChartSectionDataLevelTwo.length - 1].requestData.push(value);
                    }
                    else if (value.workflow_section === 'response') {
                        newResultSectionData.push(value);
                    }
                });
                updateChartSectionData(newChartSectionDataLevelTwo);
                updateResultSectionData(newResultSectionData);
                updateIsLoading(false);
            }, 5000);
        }, timeOfChartCreation);
    };

    React.useEffect(() => {
        if (requestText !== '') {
            getResponseDescription();
        }
    }, [requestText]);

    return (
        <></>
    );
};

export default WorkflowProcessPageManager;
