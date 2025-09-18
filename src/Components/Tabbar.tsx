import { Tabs, Button, Typography, Flex } from 'antd';
import { PlusOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons';
import type { TabsProps } from 'antd';

export default function Tabbar() {
  const { Title } = Typography;

  const onChange = (key: string) => {
    //
  };

  const items: TabsProps['items'] = [
    {
      key: '1',
      label: 'Divisiones',
      children: '',
    },
    {
      key: '2',
      label: 'Colaboradores',
      children: '',
    },
  ];

  return (
    <div style={{ }}>
      <div style={{ padding: 10, paddingLeft: 20, backgroundColor: 'white'}}>
        <Title level={5}>Organización</Title>
      </div>
      
      <Tabs
        tabBarExtraContent={{ right: <>
          <Flex gap="small" wrap>
            <Button icon={<PlusOutlined />} color="primary" variant="solid" />
            <Button icon={<UploadOutlined />} color="primary" variant="outlined" />
            <Button icon={<DownloadOutlined />} color="primary" variant="outlined" />
          </Flex>
        </> }}
        defaultActiveKey="1" tabBarStyle={{ backgroundColor: 'white', paddingLeft: 20, paddingRight: 20 }} items={items} onChange={onChange} children={null} />
    </div>
  )
}
