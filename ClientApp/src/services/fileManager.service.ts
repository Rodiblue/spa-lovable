import { API, ApiResult } from '../api';
import { AxiosResponse } from 'axios';

export const fileManagerService = {
    loadFilesAsync,
    uploadFileAsync,
    getFileDataAsync,
    checkFileDataAsync,
    deleteFileAsync
};

async function loadFilesAsync(projectId: string): Promise<ApiResult> {
    const response = await API.loadFiles(projectId);
    const result = handleResponse(response);
    return result;
}

async function uploadFileAsync(projectId: string, file: File, fileName: string): Promise<ApiResult> {
    const response = await API.uploadFile(projectId, file, fileName);
    const result = handleResponse(response);
    return result;
}


/**
 * Get File Data
 * @param {string} fileId File Id
 * @param {number} rowCount number of rows
 * @param {number} rowsToSkip number of rows to skip
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getFileDataAsync(fileId: string, rowCount: number = 5, rowsToSkip: number = 0) {
    const response = await API.getFileData(fileId);
    const result = handleResponse(response);
    return result;
}

/**
 * Check file data
 *
 * @param {string} fileId fileId
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function checkFileDataAsync(fileId: string) {
    const response = await API.checkFileData(fileId);
    const result = handleResponse(response);
    return result;
}


async function deleteFileAsync(fileId: string): Promise<ApiResult> {
    const response = await API.deleteFile(fileId);
    const result = handleResponse(response);
    return result;
}



/**
* Handle a API response, transform to ApiResult
*
* @override Because of special response structure of Devexpress Filemanager
* @param {AxiosResponse} response A AxiosResponse
* @returns {ApiResult} Result of evaluated response as ApiResult
*/
function handleResponse(response: AxiosResponse): ApiResult {
    const { data, statusText, status } = response;

    if (status !== 200 && status !== 201) {
        let errors: string[] = (statusText === 'Found') ? ['Filename already exists'] : [statusText];
        if (data) {
            errors = data.errors || data.message ? [] : [statusText];
            if (data.errors) {
                data.errors.forEach((item: any) => {
                    errors.push(item.message);
                });
            } else if (data.message) {
                errors.push(data.message);
            }
        }
        return new ApiResult(false, null, errors);
    }
    return new ApiResult(true, data, []);
}
