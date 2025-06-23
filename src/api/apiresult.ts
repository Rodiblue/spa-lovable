

interface IApiResult<TData extends any = any> {
    /**
     * The result data.
     */
    data?: TData;
    /**
     * One or more errors or their keys.
     */
    errors?: string | string[];
    /**
     * Indicates if operation was successful or not.
     */
    success: boolean;
}



class ApiResult implements IApiResult {
    data?: any;
    errors?: string | string[];
    success: boolean;

    constructor(success: boolean, data?: any, errors?: string | string[]) {
        this.success = success;
        this.data = data;
        this.errors = errors;
    }

    getErrorString(): string {

        if (typeof this.errors === 'string') {
            return this.errors;
        }

        if (typeof this.errors === 'object') { // array
            return this.errors.join('\n');
        }

        return '';
    }
}

export { ApiResult };

