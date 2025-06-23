import { GraphComponent, IGraph } from "yfiles";
import { EEntityLevelType, EGraphType, IEntityData } from "./primalGraph";


export default abstract class CustomeGraph {

    protected overviewCharts: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}[];
    protected numberOfObjectsChart: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;} | undefined;
    protected numberOfRelationsChart: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;} | undefined;

    constructor (
        overviewCharts: {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;}[]
    ) {
        this.overviewCharts = overviewCharts;
    }
    
    public getNumberOfObjects (): {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;} | undefined {
        return this.numberOfObjectsChart;
    }

    public getNumberOfRelations (): {chartName: string; dataForChart: {axisX: string; axisY: number;}[]; totalCount: number;} | undefined {
        return this.numberOfRelationsChart;
    }

    public abstract setGraphComponent (graphComponent: GraphComponent): void;

    public abstract getLegend (): Map<string, {level_type: EEntityLevelType;  visibility: boolean;}> | Map<string, {visibility: boolean;}>;

    public abstract onEntityVisibilityChanged (entity_name: string, visibility: boolean): void;
    
    public abstract getEntitiesData (): Map<string, IEntityData>;

    public abstract getGraphType (): EGraphType;

    public abstract selectThisGraph (): void;

    public abstract getGraph (): IGraph;

}