import { entitySheetsConstants } from "../actions";

export type TEntitySheetsCategoryData = Map<string, Map<string, {dropDownElementsData: Map<string, string>, visualTableName: string;}>>;

export interface IEntitySheetsState {
    isPopupVisible: boolean;
    isLoading: boolean;
    basicInformationTable: any[];
    elementId: string;
    categoriesData: TEntitySheetsCategoryData;
    indexTable: any[];
    invisibleColumnsTable: any[];
    invisibleColumns: Set<string>;
    selectedCategory: string;
    selectedTable: string;
    selectedDropDown: string;
    dataTable: any[];
    visualTable: any[];
};

const initialState: IEntitySheetsState = {
    isPopupVisible: false,
    isLoading: false,
    basicInformationTable: [],
    elementId: '',
    categoriesData: new Map(),
    indexTable: [],
    invisibleColumnsTable: [],
    invisibleColumns: new Set(),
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
        case entitySheetsConstants.UPDATE_BASIC_INFORMATION_TABLE:
            return {...state, basicInformationTable: action.basicInformationTable};
        case entitySheetsConstants.UPDATE_ELEMENT_ID:
            return {...state, elementId: action.elementId};
        case entitySheetsConstants.UPDATE_CATEGORIES_DATA:
            return {...state, categoriesData: action.categoriesData};
        case entitySheetsConstants.UPDATE_INDEX_TABLE:
            return {...state, indexTable: action.indexTable};
        case entitySheetsConstants.UPDATE_INVISIBLE_COLUMNS_TABLE:
            return {...state, invisibleColumnsTable: action.invisibleColumnsTable};
        case entitySheetsConstants.UPDATE_INVISIBLE_COLUMNS:
            return {...state, invisibleColumns: action.invisibleColumns};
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