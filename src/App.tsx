import { Layout, Menu, theme, ConfigProvider } from 'antd';
import Index from './Pages/Index';
import Navbar from './Components/Navbar';
import Tabbar from './Components/Tabbar';

const { Header, Content } = Layout;

const items = Array.from({ length: 3 }).map((_, index) => ({
  key: index + 1,
  label: `nav ${index + 1}`,
}));

function App() {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <ConfigProvider theme={{
      token: {
        colorPrimary: '#1991fe',
        borderRadius: 2,
      },
      components: {
        Segmented: {
          itemSelectedColor: '#1991fe',
          itemSelectedBg: '#f3f3f3ff',
          itemColor: '#ffffffff'
        }
      }
    }}>
      <Layout style={{ height: '100vh', margin: -8 }}>
        <Navbar />
        <Tabbar />
        <Content style={{ paddingLeft:30, paddingRight: 30 }}>
          <div
            style={{
              paddingTop: 24,
              borderRadius: borderRadiusLG,
            }}
          >
            <Index />
          </div>
        </Content>
      </Layout>
    </ConfigProvider>
  )
}

export default App
