import { ApiResult } from '../api/';
import { AxiosResponse } from 'axios';


/**
* Handle a API response, transform to ApiResult
*
* @param {AxiosResponse} response A AxiosResponse
* @param {Function} failureCallback A function to be called if http status > 400
* @returns {ApiResult} Result of evaluated response as ApiResult
*/
function handleResponse(response: AxiosResponse, failureCallback?: Function): ApiResult {

    const { data, statusText, status } = response;
    let errors: string[] = [];

    if (status !== 200 && status !== 201) {
        if (status >= 400 && typeof failureCallback === 'function') {
            // call failureCallback if > 400 http status returned from api
            failureCallback();
        }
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

export { handleResponse };