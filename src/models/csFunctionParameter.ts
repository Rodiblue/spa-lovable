import { v4 as uuidv4 } from 'uuid';

export type FunctionParameterType = 'value_text' | 'value_number' | 'value_date' | 'column_text' | 'column_number' | 'column_date' | 'column_list' | 'column_list_text' | 'column_list_number' | 'column_list_date' | 'table_name' | 'column_bool' | 'value_bool' | 'table_filter' | 'table_name_list' | 'table_filter_list';

export default interface ICsFunctionParameter {
    id: string; // ersetzen bei erstellung von userfunction
    parameterNo: number;
    parameterGroup: number;
    parameterName: string;
    displayParameterName: string;
    isRequired: boolean;
    defaultValue: string;
    csFunctionParameterTypeId: number;
    csFunctionParameterTypeType: FunctionParameterType;
    setNewId: Function;
}

export class CsFunctionParameter implements ICsFunctionParameter {

    id: string; // ersetzen bei erstellung von userfunction
    parameterNo: number;
    parameterGroup: number;
    parameterName: string;
    displayParameterName: string;
    isRequired: boolean;
    defaultValue: string;
    csFunctionParameterTypeId: number;
    csFunctionParameterTypeType: FunctionParameterType;

    constructor(id: string, parameterNo: number, parameterGroup: number, parameterName: string, displayParameterName:string, isRequired: boolean, defaultValue: string, csFunctionParameterTypeId: number, csFunctionParameterTypeType: FunctionParameterType) {
        this.id = id;
        this.parameterNo = parameterNo;
        this.parameterGroup = parameterGroup;
        this.parameterName = parameterName;
        this.displayParameterName = displayParameterName;
        this.isRequired = isRequired;
        this.defaultValue = defaultValue;
        this.csFunctionParameterTypeId = csFunctionParameterTypeId;
        this.csFunctionParameterTypeType = csFunctionParameterTypeType as FunctionParameterType;
    }

    static getDefaultValueAsObj(value: any) {
        try {
            if (typeof value === 'string') {
                value = JSON.parse(value);
            }
        } catch (error) {
            // no json string, return original value
        }
        return value;
    }

    static getDefaultValueAsString(value: any) {
        try {
            if (null !== value && (Array.isArray(value) || typeof value === 'object')) {
                value = JSON.stringify(value);
            }
        } catch (error) {
            // no json string, return original value
        }
        return value;
    }

    static getCastValue(value: any, type: FunctionParameterType): any {
        if (value === null || value === undefined) {
            return '';
        }
        switch (type) {
            case 'value_text':
            case 'value_date':
            case 'table_name':
            case 'column_text':
            case 'column_number':
            case 'column_date':
            case 'column_bool':
            case 'table_filter':
                return String(value).valueOf();
            case 'value_bool':
                return Boolean(value).valueOf();
            case 'value_number':
                return Number(value).valueOf();
            case 'table_name_list':
            case 'column_list_text':
            case 'column_list_number':
            case 'column_list_date':
            case 'column_list':
            case 'table_filter_list':
                return CsFunctionParameter.getDefaultValueAsObj(value === '' ? '[]' : value); // cf. Gitlab #508
            default:
                break;
        }

    }

    setNewId() {
        this.id = uuidv4();
    }

    public toJsonObj(): any {
        let jsonObj = {
            id: this.id,
            parameterNo: this.parameterNo,
            parameterGroup: this.parameterGroup,
            parameterName: this.parameterName,
            displayParameterName: this.displayParameterName,
            isRequired: this.isRequired,
            defaultValue: this.defaultValue,
            csFunctionParameterTypeId: this.csFunctionParameterTypeId,
            csFunctionParameterTypeType: this.csFunctionParameterTypeType
        };
        return jsonObj;
    }

}