import ICsFunctionParameter from './csFunctionParameter';

export default interface ICsFunctionCall {
    function_id: string;
    function_category: number;
    user_id: string;
    workspace_id: string;
    function_parameters: ICsFunctionParameter;
}
