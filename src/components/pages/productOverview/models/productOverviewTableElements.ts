export interface IProductOverviewDataTableElement {
    _uuid: string;
    product_id: string;
    product: string;
    product_family_id: string;
    product_group: string;
    product_type: string;
    lifecycle_phase: string;
    status: string;
    unit_of_measure: string;
    brand: string;
    product_description: string;
    launch_date: string;
    end_of_life_date: Date;
    mynr_abc_class: string;
    created_at: Date;
    last_updated_at: Date;
    ytd_sales_quantity: number;
    ytd_net_revenue: number;
    ytd_cb1: number;
    ytd_cb2: string;
    ytd_unit_price: number;
    ytd_cb1_pct: number;
    ytd_cb2_pct: number;
    trend_sales_quantity: string;
    trend_net_revenue: string;
    trend_unit_price: string;
    trend_cb1: string;
    trend_cb2: string;
};

export interface IProductOverviewFamilyTableElement {
    _uuid: string;
    product_family_id: string;
    product_family: string;
    lifecycle_phase: string;
    status: string;
    launch_date: Date;
    end_of_life_date: Date;
    description: string;
    created_at: Date;
    last_updated_at: Date;
    ytd_sales_quantity: number;
    ytd_net_revenue: number;
    ytd_cb1: number;
    ytd_cb2: number;
    ytd_unit_price: number;
    ytd_cb1_pct: number;
    ytd_cb2_pct: number;
    trend_sales_quantity: string;
    trend_net_revenue: string;
    trend_unit_price: string;
    trend_cb1: string;
    trend_cb2: string;
}

export interface IProductOverviewTrendReferenceColumnsTableElement {

}

export interface IProductOverviewFilterSavingTableElement {

}

export interface IProductOverviewOverviewTotalResultTableElement {

}

export interface IProductOverviewDropDownColumnsTableElement {

}

export interface IProductOverviewColumnStateTableElement {

}