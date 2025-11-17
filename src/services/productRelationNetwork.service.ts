import { API, ApiResult, handleResponse } from '../api/';
import { getErrorMessage } from './serviceMethods';

export const productRelationNetworkService = {
    getProductRelationNetwork
};

/**
 * Call Product Relation Network function
 *
 * @param {string} functionId Function ID
 * @param {number} functionCategory Function Category
 * @param {string} userId User ID
 * @param {string} workspaceId Workspace ID
 * @param {Array<Record<string, string>>} selectedObjects Selected objects array
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getProductRelationNetwork(
    functionId: string,
    functionCategory: number,
    userId: string,
    workspaceId: string,
    selectedObjects: Array<Record<string, string>>
): Promise<ApiResult> {
    try {
        const functionCallDTO: any = {
            function_id: functionId,
            function_category: functionCategory,
            user_id: userId,
            workspace_id: workspaceId,
            function_parameters: {
                selected_objects: JSON.stringify(selectedObjects)
            }
        };

        console.log("=== Service Layer: Calling API ===");
        console.log("Function Call DTO:", functionCallDTO);
        console.log("Selected Objects (stringified):", JSON.stringify(selectedObjects));

        const response = await API.callProductRelationNetwork(functionCallDTO);
        
        console.log("=== Service Layer: API Response ===");
        console.log("Response Status:", response.status);
        console.log("Response Data:", response.data);
        console.log("Response Headers:", response.headers);
        
        const result = handleResponse(response);
        
        console.log("=== Service Layer: Handled Result ===");
        console.log("Result:", result);
        
        return result;
    } catch (error: unknown) {
        console.error("=== Service Layer: Error ===");
        console.error("Error:", error);
        return new ApiResult(false, null, getErrorMessage(error));
    }
}
