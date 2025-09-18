import React, { createContext, useReducer, useEffect } from 'react';
import type { TableProps } from 'antd';
import {
  type DataType,
  type TableParams,
  type State,
  type Action,
  type CustomFilters,
  initialState,
  tableReducer
} from '../reducers/table-reducer';

interface TableProviderProps {
    children: React.ReactNode
}

interface TableContextProps {
  state: State;
  dispatch: React.Dispatch<Action>;
  handleTableChange: TableProps<DataType>['onChange'];
  handleRowSelection: (selectedRowKeys: React.Key[], selectedRows: DataType[]) => void;
  handleCustomFilter: (column: string, value: string) => void;
}

interface TableContextProps {
  state: State;
  dispatch: React.Dispatch<Action>;
  handleTableChange: TableProps<DataType>['onChange'];
  handleRowSelection: (selectedRowKeys: React.Key[], selectedRows: DataType[]) => void;
}

export const TableContext = createContext<TableContextProps>(null!);

const toURLSearchParams = (record: Record<string, any>) => {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(record)) {
    params.append(key, value as string);
  }
  return params;
};

const getParams = (params: TableParams, customFilters: CustomFilters) => {
  const { pagination, filters, sortField, sortOrder, ...restParams } = params;
  const result: Record<string, any> = {};
  result.limit = pagination?.pageSize;
  result.page = pagination?.current;
  
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) result[key] = value;
    });
  }
  
  if (customFilters.searchColumn && customFilters.searchValue) {
    result[customFilters.searchColumn] = customFilters.searchValue;
  }
  
  if (sortField) {
    result.orderby = sortField;
    result.order = sortOrder === 'ascend' ? 'asc' : 'desc';
  }
  Object.entries(restParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null) result[key] = value;
  });
  return result;
};

export const TableProvider = ({ children }: TableProviderProps) => {

  const [state, dispatch] = useReducer(tableReducer, initialState);

  useEffect(() => {
    dispatch({ type: 'SET_LOADING', payload: true });
    const params = toURLSearchParams(getParams(state.tableParams, state.customFilters));
    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/departments?${params.toString()}`)
      .then((res) => res.json())
      .then((res) => {
        dispatch({ type: 'SET_DATA', payload: Array.isArray(res.data) ? res.data : [] });
        dispatch({ type: 'SET_LOADING', payload: false });
        dispatch({
          type: 'SET_TABLE_PARAMS',
          payload: {
            ...state.tableParams,
            pagination: {
              ...state.tableParams.pagination,
              total: res.total,
            },
          },
        });
      });
  }, [
    state.tableParams.pagination?.current,
    state.tableParams.pagination?.pageSize,
    state.tableParams?.sortOrder,
    state.tableParams?.sortField,
    JSON.stringify(state.tableParams.filters),
    state.customFilters.searchColumn,
    state.customFilters.searchValue,
  ]);

  const handleTableChange: TableProps<DataType>['onChange'] = (pagination, filters, sorter) => {
    dispatch({
      type: 'SET_TABLE_PARAMS',
      payload: {
        pagination,
        filters,
        sortOrder: Array.isArray(sorter) ? undefined : sorter.order,
        sortField: Array.isArray(sorter) ? undefined : sorter.field,
      },
    });
    if (pagination.pageSize !== state.tableParams.pagination?.pageSize) {
      dispatch({ type: 'SET_DATA', payload: [] });
    }
  };

  const handleRowSelection = (selectedRowKeys: React.Key[], selectedRows: DataType[]) => {
    dispatch({ 
      type: 'SET_SELECTED_ROWS', 
      payload: { keys: selectedRowKeys, rows: selectedRows } 
    });
  };

  const handleCustomFilter = (column: string, value: string) => {
    dispatch({
      type: 'SET_CUSTOM_FILTERS',
      payload: { searchColumn: column, searchValue: value }
    });
  };

  return (
    <TableContext.Provider 
        value={{ state, dispatch, handleTableChange, handleRowSelection, handleCustomFilter }}
    >
      {children}
    </TableContext.Provider>
  );
};