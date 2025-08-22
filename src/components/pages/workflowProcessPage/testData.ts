import { IElementType } from "../../../redux/reducers/workflowProcessPage.reducer";

const testObject: {"top_cross_sell_opportunities": {"primary_product" : string; "suggested_add_on": string; "affinity_score": number; "expected_uplift": number;}[]} = {
    "top_cross_sell_opportunities": [
        {
            "primary_product": "Product A",
            "suggested_add_on": "Add-on X",
            "affinity_score": 0.85,
            "expected_uplift": 0.15
        },
        {
            "primary_product": "Product B",
            "suggested_add_on": "Add-on Y",
            "affinity_score": 0.75,
            "expected_uplift": 0.10
        }
    ]
};

export const workflowProcessPageTestData: IElementType[] = [
    {
        workflow_id: 1111,
        workflow_section: 'request',
        section_level_1: 'Request Description',
        section_level_2: '1 Prepare Data for Visualization',
        section_level_2_value: 'Prepare data for visualization',
        output_format: 1,
        request_response_key: 1
    },
    {
        workflow_id: 1111,
        workflow_section: 'request',
        section_level_1: 'Request Description',
        section_level_2: '2 Validate Data',
        section_level_2_value: 'Validate data before processing',
        output_format: 1,
        request_response_key: 1
    },
    {
        workflow_id: 1111,
        workflow_section: 'response',
        section_level_1: 'Result',
        section_level_2: '1 Prepare Data for Visualization',
        section_level_2_value: testObject,
        output_format: 7,
        request_response_key: 1
    },
    {
        workflow_id: 1111,
        workflow_section: 'response',
        section_level_1: 'Result',
        section_level_2: '2 Validate Data',
        section_level_2_value: testObject,
        output_format: 7,
        request_response_key: 1
    },
];