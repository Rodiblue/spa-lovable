// import { v4 as uuidv4 } from 'uuid';
import ICsFunctionParameter from './csFunctionParameter';

export default interface ICsFunction {
    id: string;
    name: string;
    function_label: string;
    description: string;
    filename: string;
    created: string;
    csFunctionCategoryId: number;
    csFunctionCategoryName: string;

    ownerUserId: string;
    isCustomerSpecific: boolean;
    aiAssistantProvider: string;
    aiAssistantId: string;
    aiAssistantName: string;
    openAIKey: string;
    aiScriptHeader: string;
    aiScriptFooter: string;

    csFunctionParameters: ICsFunctionParameter[];
    csFunctionInformation: ICsFunctionInformation;
    csFunctionMapping: any[];
    workspaceId: string;
    isUserDefined: boolean;                     // wird von Server belegt
    isTemplate: boolean;                        // wird von Server belegt
    setWorkspaceId(workspaceId: string): void;
    toJson(): void;
}
export interface ICsFunctionCategory {
    id: string;
    name: string;
    description: string;
    iconSvgBase64: string;
    csFunctionMainCategory: string;
    csFunctionMainCategoryId: string;
}
export interface ICsFunctionInformation {
    author: string;
    logoData: string;
    logoExtension: string;
    tags: string[];
}
export class CsFunction implements ICsFunction {

    id: string; // wenn nicht template neue ID erzeugen
    name: string;
    function_label: string;
    description: string;
    filename: string;
    created: string;
    csFunctionCategoryId: number;
    csFunctionCategoryName: string;
    csFunctionParameters: ICsFunctionParameter[];
    csFunctionInformation: ICsFunctionInformation;
    csFunctionMapping: any[];
    workspaceId: string;
    isUserDefined: boolean;
    isTemplate: boolean;
    ownerUserId: string;
    isCustomerSpecific: boolean;
    aiAssistantProvider: string;
    aiAssistantId: string;
    aiAssistantName: string;
    openAIKey: string;
    aiScriptHeader: string;
    aiScriptFooter: string;


    constructor(id: string, 
        name: string, 
        functionLabel: string, 
        description: string, 
        filename: string, 
        created: string, 
        csFunctionCategoryId: number, 
        csFunctionCategoryName: string, 
        csFunctionParameters: ICsFunctionParameter[], 
        csFunctionMapping: any[], 
        csFunctionInformation: ICsFunctionInformation, 
        workspaceId: string, 
        isUserDefined: boolean, isTemplate: boolean,
        ownerUserId: string,
        isCustomerSpecific: boolean,
        aiAssistantProvider: string,
        aiAssistantId: string,
        aiAssistantName: string,
        openAIKey: string,
        aiScriptHeader: string,
        aiScriptFooter: string) {
        this.id = id;
        this.name = name;
        this.function_label = functionLabel;
        this.description = description;
        this.filename = filename;
        this.created = created;
        this.csFunctionCategoryId = csFunctionCategoryId;
        this.csFunctionCategoryName = csFunctionCategoryName;
        this.csFunctionParameters = csFunctionParameters;
        this.csFunctionInformation = csFunctionInformation;
        this.csFunctionMapping = csFunctionMapping;
        this.workspaceId = workspaceId;
        this.isUserDefined = isUserDefined;
        this.isTemplate = isTemplate;
        this.ownerUserId = ownerUserId;
        this.isCustomerSpecific =  isCustomerSpecific;
        this.aiAssistantProvider = aiAssistantProvider;
        this.aiAssistantId = aiAssistantId;
        this.aiAssistantName = aiAssistantName;
        this.openAIKey = openAIKey;
        this.aiScriptHeader = aiScriptHeader;
        this.aiScriptFooter = aiScriptFooter;
    }

    /**
  * set user function workspace id
  *
  * @param {string} workspaceId workspaceId to which to add the function
  */
    setWorkspaceId(workspaceId: string) {
        this.workspaceId = workspaceId;
    }

    public toJson(): string {
        return JSON.stringify(this.toJsonObj());
    }

    public toJsonObj(): any {
        let jsonObj = {
            id: this.id,
            Name: this.name,
            function_label: this.function_label,
            description: this.description,
            Filename: this.filename,
            Created: this.created,
            csFunctionCategoryId: this.csFunctionCategoryId,
            csFunctionCategoryName: this.csFunctionCategoryName,
            csFunctionParameters: this.csFunctionParameters,
            csFunctionMapping: this.csFunctionMapping,
            CsFunctionInformation: this.csFunctionInformation,
            workspaceId: this.workspaceId,
            isUserDefined: this.isUserDefined,
            isTemplate: this.isTemplate,
            ownerUserId: this.ownerUserId,
            isCustomerSpecific: this.isCustomerSpecific,
            aiAssistantProvider: this.aiAssistantProvider,
            aiAssistantId: this.aiAssistantId,
            aiAssistantName: this.aiAssistantName,
            openAIKey: this.openAIKey,
            aiScriptHeader: this.aiScriptHeader,
            aiScriptFooter: this.aiScriptFooter
        };
        return jsonObj;
    }

}