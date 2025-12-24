import { useState } from 'react';
import { Layout, Menu } from 'antd';
import { UserOutlined, BookOutlined } from '@ant-design/icons';
import StudentPage from './pages/StudentPage';
import SubjectPage from './pages/SubjectPage';
import 'antd/dist/reset.css';


const { Header, Content, Sider } = Layout;

function App() {
  const [selectedKey, setSelectedKey] = useState('1');

  // Hàm chọn nội dung hiển thị dựa trên Menu
  const renderContent = () => {
    if (selectedKey === '1') return <StudentPage />;
    if (selectedKey === '2') return <SubjectPage />;
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible>
        <div style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)' }} />
        <Menu 
          theme="dark" 
          defaultSelectedKeys={['1']} 
          mode="inline"
          onClick={(e) => setSelectedKey(e.key)}
          items={[
            { key: '1', icon: <UserOutlined />, label: 'Quản lý Học Viên' },
            { key: '2', icon: <BookOutlined />, label: 'Quản lý Học Phần' },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: '#fff', textAlign: 'center', fontSize: '20px', fontWeight: 'bold' }}>
          HỆ THỐNG QUẢN LÝ THI SAU ĐẠI HỌC
        </Header>
        <Content style={{ margin: '16px' }}>
          <div style={{ padding: 24, minHeight: 360, background: '#fff' }}>
            {renderContent()}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}

export default App;