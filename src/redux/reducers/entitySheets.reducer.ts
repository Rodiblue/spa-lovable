import { ICsFunction } from "../../models";
import { entitySheetsConstants } from "../actions";

export type TEntitySheetsCategoryData = Map<string, Map<string, {dropDownElementsData: Map<string, string>, visualTableName: string;}>>;

export interface IEntitySheetsState {
    isPopupVisible: boolean;
    isLoading: boolean;
    isTableLoading: boolean;
    entitySheetsFunction: ICsFunction | undefined;
    basicInformationTable: any[];
    elementId: string;
    categoriesData: TEntitySheetsCategoryData;
    selectedCategory: string;
    selectedTable: string;
    selectedDropDown: string;
    dataTable: any[];
    visualTable: any[];
};

const initialState: IEntitySheetsState = {
    isPopupVisible: false,
    isLoading: false,
    isTableLoading: false,
    entitySheetsFunction: undefined,
    basicInformationTable: [],
    elementId: '',
    categoriesData: new Map(),
    selectedCategory: '',
    selectedTable: '',
    selectedDropDown: '',
    dataTable: [],
    visualTable: [],
};

export function entitySheets (state = initialState, action: any) {
    switch (action.type) {
        case entitySheetsConstants.UPDATE_ENTITY_SHEETS_POPUP_VISIBILITY:
            return {...state, isPopupVisible: action.isPopupVisible};
        case entitySheetsConstants.UPDATE_IS_LOADING:
            return {...state, isLoading: action.isLoading};
        case entitySheetsConstants.UPDATE_IS_TABLE_LOADING:
            return {...state, isTableLoading: action.isTableLoading};
        case entitySheetsConstants.UPDATE_ENTITY_SHHETS_FUNCTION:
            return {...state, entitySheetsFunction: action.entitySheetsFunction};
        case entitySheetsConstants.UPDATE_BASIC_INFORMATION_TABLE:
            return {...state, basicInformationTable: action.basicInformationTable};
        case entitySheetsConstants.UPDATE_ELEMENT_ID:
            return {...state, elementId: action.elementId};
        case entitySheetsConstants.UPDATE_CATEGORIES_DATA:
            return {...state, categoriesData: action.categoriesData};
        case entitySheetsConstants.UPDATE_SELECTED_CATEGORY:
            return {...state, selectedCategory: action.selectedCategory};
        case entitySheetsConstants.UPDATE_SELECTED_TABLE:
            return {...state, selectedTable: action.selectedTable};
        case entitySheetsConstants.UPDATE_SELECTED_DROP_DOWN:
            return {...state, selectedDropDown: action.selectedDropDown};
        case entitySheetsConstants.UPDATE_DATA_TABLE:
            return {...state, dataTable: action.dataTable};
        case entitySheetsConstants.UPDATE_VISUAL_TABLE:
            return {...state, visualTable: action.visualTable};
        default:
            return state;
    }
};