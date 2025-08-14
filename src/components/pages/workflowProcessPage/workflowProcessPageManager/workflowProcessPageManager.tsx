import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { workflowProcessPageActions } from '../../../../redux/actions';
import { RootState } from '../../../../redux/reducers';
import { IChartSectionElement, IResultSectionElement } from '../../../../redux/reducers/workflowProcessPage.reducer';

interface IWorkplacePageProps {};

// interface IElementType {
//     workflow_id: number;
//     workflow_section: string;
//     section_level_1: string;
//     section_level_2: string;
//     section_level_2_value: string;
//     output_format: number;
//     request_response_key: number;
// }

// const testDataTable: IElementType[] = [
//     {
//         workflow_id: 1111,
//         workflow_section: 'request',
//         section_level_1: 'Request Description',
//         section_level_2: '1 Prepare Data for Visualization',
//         section_level_2_value: 'This task focuses on identifying low-performing, redundant, or strategically outdated SKUs within the selected business sphere.TheThis task aims to uncover cross-selling opportunities between related products within the current portfolio. The system analyzes purchase patterns, product affinities, and customer segments to suggest optimal bundles and pairing strategies that can increase average order value and revenue per customer. goal is to reduce portfolio complexity, eliminate margin-draining items, and retain value through targeted phase-out strategies.',
//         output_format: 1,
//         request_response_key: 1
//     },
//     {
//         workflow_id: 1111,
//         workflow_section: 'request',
//         section_level_1: 'Request Description',
//         section_level_2: '2 Validate Data',
//         section_level_2_value: 'Additional Information',
//         output_format: 1,
//         request_response_key: 1
//     },
//     {
//         workflow_id: 1111,
//         workflow_section: 'response',
//         section_level_1: 'Result',
//         section_level_2: '1 Prepare Data for Visualization',
//         section_level_2_value: '{""}',
//         output_format: 7,
//         request_response_key: 1
//     },
//     {
//         workflow_id: 1111,
//         workflow_section: 'response',
//         section_level_1: 'Result',
//         section_level_2: '2 Validate Data',
//         section_level_2_value: '{""}',
//         output_format: 7,
//         request_response_key: 1
//     },
// ];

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
    const resultSectionData: IResultSectionElement[] = useSelector((state: RootState) => state.workflowProcessPage.resultSectionData);
    const updateResultSectionData = (data: IResultSectionElement[]) => {
        dispatch(workflowProcessPageActions.updateResultSectionData(data));
    };
    const isLoading: boolean = useSelector((state: RootState) => state.workflowProcessPage.isLoading);
    const updateIsLoading = (isLoading: boolean) => {
        dispatch(workflowProcessPageActions.updateIsLoading(isLoading));
    };
    // STATE

    const getResponseDescription = () => {
        updateIsLoading(true);
        const newChartSectionData: IChartSectionElement[] = [...chartSectionData];
        newChartSectionData.push({
            requestText: requestText,
            description: [],
            isLoading: true
        });
        updateChartSectionData(newChartSectionData);
        setTimeout(() => {
            const newChartSectionDataLevelTwo: IChartSectionElement[] = [...newChartSectionData];
            for (let i = 0; i < 5; i++) {
                newChartSectionDataLevelTwo[newChartSectionDataLevelTwo.length - 1].description.push(
                    {
                        unitTitle: 'Request Description',
                        unitDescription: 'This task focuses on identifying low-performing, redundant, or strategically outdated SKUs within the selected business sphere.TheThis task aims to uncover cross-selling opportunities between related products within the current portfolio. The system analyzes purchase patterns, product affinities, and customer segments to suggest optimal bundles and pairing strategies that can increase average order value and revenue per customer. goal is to reduce portfolio complexity, eliminate margin-draining items, and retain value through targeted phase-out strategies.',
                        request_response_key: 1
                    }
                );
            }

            updateIsLoading(false);
        }, 5000);
        updateRequestTexts('');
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
