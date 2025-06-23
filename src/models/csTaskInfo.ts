export default interface ICsTaskInfo {
    correlationId: string;
    responseBody: string;
    progress: number;
    progressMax: number;
    created: string;
    updated: string;
    csTaskStatusId: number;
    csTaskStatusName: string;
    ownerId: string;
    workspaceId: string;
    operationId: string;
    operationType: string;
    description: string;
    entityReference: string;
    responseBodyType: string;
}