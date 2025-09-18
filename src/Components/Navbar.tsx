import { Layout, Button, theme, Space, Badge, Avatar } from 'antd';
import { DownOutlined, SearchOutlined, XOutlined, MessageOutlined, BellOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import type { ReactNode } from 'react';

const { Header } = Layout;
const { useToken } = theme;

interface NavbarButtonProps {
    label: string
    icon?: ReactNode,
    isActive?: boolean
}

export default function Navbar() {
    const { token } = useToken();

  return (
    <>
        <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: token.colorPrimary}}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <Space wrap>
                    <XOutlined width={200} />
                    <NavbarButton label='Dashboard' />
                    <NavbarButton label='Organización' isActive />
                    <NavbarButton label='Modelos' icon={<DownOutlined />} />
                    <NavbarButton label='Seguimiento' icon={<DownOutlined />} />
                </Space>
            </div>
            <div className='display-flex align-items-center'>
                <Space wrap>
                    <Button type='text' icon={<MessageOutlined style={{color: 'white'}} />} />
                    <Badge dot offset={[-5,5]}>
                        <Button type='text' icon={<BellOutlined style={{color: 'white'}} />} />
                    </Badge>
                    <Button type='text' icon={<QuestionCircleOutlined style={{color: 'white'}} />} />
                    <UserButton />
                </Space>
            </div>
        </Header>
    </>
  )
}

const NavbarButton = ({ label, icon = null, isActive = false }: NavbarButtonProps) => {
     const { token } = useToken();
     const bgColor = isActive ? token.colorPrimaryHover : ''
    return (
        <Button 
            icon={icon as ReactNode} 
            iconPosition='end' 
            type='primary' 
            style={{ paddingTop: 20, paddingBottom: 20, borderRadius: 4, backgroundColor: bgColor }}
        >
            {label}
        </Button>
    )
} 

const UserButton = () => {
    return (
        <Button 
            icon={<DownOutlined />} 
            iconPosition='end' 
            type='primary' 
            style={{ paddingTop: 20, paddingBottom: 20, borderRadius: 4 }}
        >
            <Space> 
                <Avatar />
                Administrador
            </Space>
        </Button>
    )
} 
