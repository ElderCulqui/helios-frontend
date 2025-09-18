// Tipos
import type { GetProp, TableProps } from 'antd';
import type { SorterResult } from 'antd/es/table/interface';

type ColumnsType<T extends object = object> = TableProps<T>['columns'];
type TablePaginationConfig = Exclude<GetProp<TableProps, 'pagination'>, boolean>;

export interface DataType {
    id: string;
    name: string;
    parent_name: string;
    employees_count: number;
    level: number;
    children_count: number;
    ambassador_name: string;
}

export interface TableParams {
    pagination?: TablePaginationConfig;
    sortField?: SorterResult<any>['field'];
    sortOrder?: SorterResult<any>['order'];
    filters?: Parameters<GetProp<TableProps, 'onChange'>>[1];
}

export interface CustomFilters {
    searchColumn?: string;
    searchValue?: string;
}

export interface State {
    data: DataType[] | undefined;
    loading: boolean;
    tableParams: TableParams;
    selectedRowKeys: React.Key[];
    selectedRows: DataType[];
    customFilters: CustomFilters;
}

export type Action =
    | { type: 'SET_DATA'; payload: DataType[] }
    | { type: 'SET_LOADING'; payload: boolean }
    | { type: 'SET_TABLE_PARAMS'; payload: TableParams }
    | { type: 'SET_SELECTED_ROWS'; payload: { keys: React.Key[]; rows: DataType[] }}
    | { type: 'SET_CUSTOM_FILTERS'; payload: CustomFilters };

export const initialState: State = {
    data: undefined,
    loading: false,
    tableParams: {
        pagination: { current: 1, pageSize: 10 },
    },
    selectedRows: [],
    selectedRowKeys: [],
    customFilters: {},
};

export function tableReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_DATA':
      return { ...state, data: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_TABLE_PARAMS':
      return { ...state, tableParams: action.payload };
    case 'SET_SELECTED_ROWS':
        return { ...state, selectedRows: action.payload.rows, selectedRowKeys: action.payload.keys };
    case 'SET_CUSTOM_FILTERS':
        return { ...state, customFilters: action.payload };
    default:
      return state;
  }
}