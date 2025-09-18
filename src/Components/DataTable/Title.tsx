import { useState } from 'react'
import { Segmented, Select, Input, Space } from 'antd';
import { useTable } from '../../hooks/useTable';

export default function Title() {
    const { handleCustomFilter } = useTable();
    const [selectedColumn, setSelectedColumn] = useState<string>('');
    
    const options = [
        {
            value: 'parent_name',
            label: 'División superior',
        },
        {
            value: 'ambassador_name',
            label: 'Embajador',
        },
        {
            value: 'level',
            label: 'Nivel',
        },
    ]
    
    const onChange = (value: string) => {
        setSelectedColumn(value);
    };
    
    const onSearch = (value: string) => {
        if (selectedColumn && value.trim()) {
            handleCustomFilter(selectedColumn, value.trim());
        } else if (!value.trim()) {
            handleCustomFilter('', '');
        }
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <Segmented
                options={['Listado', { label: 'Árbol', value: 'Árbol', disabled: true },]}
                onChange={(value) => {
                    // 
                }}
                size='large'
            />
            <Space style={{ display: 'flex' }}>
                <Select
                    showSearch
                    placeholder="Columnas"
                    optionFilterProp="label"
                    onChange={onChange}
                    options={options}
                />
                <Input.Search 
                    placeholder="Buscar" 
                    onSearch={onSearch}
                    disabled={!selectedColumn}
                />
            </Space>
        </div>
    )
}
