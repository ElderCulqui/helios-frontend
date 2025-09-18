import Title from './Title'
import { useTable } from '../../hooks/useTable';
import { Table, type TableProps } from 'antd';
import type { DataType } from '../../reducers/table-reducer';

export default function DataTable() {
    const { state, handleTableChange, handleRowSelection } = useTable();

    const columns: TableProps<DataType>['columns'] = [
        { 
            title: 'División', 
            dataIndex: 'name', 
            sorter: true, 
            filters: [
                {
                    text: 'CEO',
                    value: 'CEO',
                },
                {
                    text: 'Compliance',
                    value: 'Compliance',
                },
                {
                    text: 'Engineering',
                    value: 'Engineering',
                },
            ],
            filterSearch: true,
            onFilter: (value, record) => record.name.startsWith(value as string)
        },
        { 
            title: 'División superior', 
            dataIndex: 'parent_name', 
        },
        { 
            title: 'Colaboradores', 
            dataIndex: 'employees_count', 
            sorter: true,
            width: '20%'
        },
        { 
            title: 'Nivel', 
            dataIndex: 'level',
            sorter: true,
            width: '20%'
        },
        { 
            title: 'Subdivisiones', 
            dataIndex: 'children_count' 
        },
        { 
            title: 'Embajadores', 
            dataIndex: 'ambassador_name' 
        },
    ];

    const rowSelection: TableProps<DataType>['rowSelection'] = {
        selectedRowKeys: state.selectedRowKeys,
        onChange: handleRowSelection,
        getCheckboxProps: (record: DataType) => ({
            name: record.name,
        }),
    };

    return (
        <div>
            <Title />
            <Table<DataType>
                columns={columns}
                rowKey={(record) => record.id}
                dataSource={state.data}
                pagination={state.tableParams.pagination}
                loading={state.loading}
                rowSelection={{ type: 'checkbox', ...rowSelection }}
                onChange={handleTableChange}
            />
        </div>
    )
}
