import { useState } from 'react';
import { Layout, Menu } from 'antd';
import { UserOutlined, BookOutlined, CalendarOutlined, EditOutlined } from '@ant-design/icons';
import StudentPage from './pages/StudentPage';
import SubjectPage from './pages/SubjectPage';
import ExamSchedulePage from './pages/ExamSchedulePage';
import ScorePage from './pages/ScorePage'; // <--- Import trang mới
import 'antd/dist/reset.css'; 

const { Header, Content, Sider } = Layout;

function App() {
  const [selectedKey, setSelectedKey] = useState('1');

  const renderContent = () => {
    switch (selectedKey) {
      case '1': return <StudentPage />;
      case '2': return <SubjectPage />;
      case '3': return <ExamSchedulePage />;
      case '4': return <ScorePage />; // <--- Render trang điểm
      default: return <StudentPage />;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible width={250} theme="dark">
        <div style={{ height: 60, margin: 16, background: 'rgba(255, 255, 255, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
          ADMIN SYSTEM
        </div>
        <Menu 
          theme="dark" 
          defaultSelectedKeys={['1']} 
          mode="inline"
          onClick={(e) => setSelectedKey(e.key)}
          items={[
            { key: '1', icon: <UserOutlined />, label: 'Quản lý Học Viên' },
            { key: '2', icon: <BookOutlined />, label: 'Quản lý Học Phần' },
            { key: '3', icon: <CalendarOutlined />, label: 'Quản lý Lịch Thi' },
            { key: '4', icon: <EditOutlined />, label: 'Quản lý Điểm Thi' }, // <--- Menu mới
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: '#fff', textAlign: 'center', fontSize: '20px', fontWeight: 'bold', borderBottom: '1px solid #f0f0f0' }}>
          HỆ THỐNG QUẢN LÝ THI SAU ĐẠI HỌC
        </Header>
        <Content style={{ margin: '16px' }}>
          <div style={{ padding: 24, minHeight: 360, background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            {renderContent()}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}

export default App;