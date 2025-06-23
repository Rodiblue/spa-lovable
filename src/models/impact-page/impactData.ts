import ICsFunction from "../csFunction";

export interface ITable {
    category: string;
    diagram: string;
    before: number;
    after: number;
    after_rel: number;
    delta: number;
    delta_percent: number;
    phased_out: number;
    phased_out_percent: number;
    impacted: number;
    impacted_percent: number;
}

export interface IDiagram {
    diagram_name: string;
    before: number;
    after: number;
    after_rel: number;
    delta: number;
    delta_percent: number;
    phased_out: number;
    phased_out_percent: number;
    impacted: number;
    impacted_percent: number;
}

export interface IChart {
  category_name: string;
  diagrams: IDiagram[];
  tableData: any[];
  amount: number;
  complexityImpactMaxValue: number;
}

export interface IFunctionImpact {
    csFunction: ICsFunction;
    function_name: string;
    function_id: string;
    function_label: string;
    index: number;
    status: number;
}