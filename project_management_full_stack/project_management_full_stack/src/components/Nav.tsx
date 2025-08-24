import React, { useEffect, useState } from 'react';
import { UserOutlined, ProjectOutlined, TeamOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Breadcrumb, Layout, Menu, theme, List, Avatar, Spin, message } from 'antd';
import axios from 'axios';

const { Header, Content, Sider } = Layout;

// Sidebar menu items
const menuItems: MenuProps['items'] = [
  {
    key: 'users',
    icon: <UserOutlined />,
    label: 'Users',
  },
  {
    key: 'projects',
    icon: <ProjectOutlined />,
    label: 'Projects',
  },
  {
    key: 'team-leader',
    icon: <TeamOutlined />,
    label: 'Team Leader',
  },
];

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

const Nav: React.FC = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const [selectedTab, setSelectedTab] = useState<string>('users');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const token = localStorage.getItem('authToken');

  // Fetch users who joined group
  const fetchGroupUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get('https://localhost:7169/api/group/group-users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      message.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  // Fetch users when the tab changes
  useEffect(() => {
    if (selectedTab === 'users') {
      fetchGroupUsers();
    }
  }, [selectedTab]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* Top Header */}
      <Header style={{ background: '#001529', color: '#fff', paddingLeft: 16 }}>
        <h2 style={{ color: '#fff' }}>Project Management</h2>
      </Header>

      <Layout>
        {/* Sidebar */}
        <Sider
          width={220}
          style={{ background: colorBgContainer, paddingTop: 16 }}
          breakpoint="lg"
          collapsedWidth="0"
        >
          <Menu
            mode="inline"
            defaultSelectedKeys={['users']}
            style={{ height: '100%', borderRight: 0 }}
            items={menuItems}
            onClick={(e) => setSelectedTab(e.key)}
          />
        </Sider>

        {/* Main Content */}
        <Layout style={{ padding: '16px' }}>
          <Breadcrumb style={{ marginBottom: 16 }}>
            <Breadcrumb.Item>Home</Breadcrumb.Item>
            <Breadcrumb.Item>{selectedTab}</Breadcrumb.Item>
          </Breadcrumb>

          <Content
            style={{
              padding: 24,
              margin: 0,
              minHeight: 400,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            }}
          >
            {selectedTab === 'users' && (
              <>
                {loading ? (
                  <Spin size="large" tip="Loading users..." />
                ) : (
                  <List
                    itemLayout="horizontal"
                    dataSource={users}
                    renderItem={(user) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={
                            <Avatar src={user.avatar || `https://api.dicebear.com/7.x/miniavs/svg?seed=${user.id}`} />
                          }
                          title={user.name}
                          description={user.email}
                        />
                      </List.Item>
                    )}
                  />
                )}
              </>
            )}

            {/* Other tabs content */}
            {selectedTab === 'projects' && <div>Projects content coming soon...</div>}
            {selectedTab === 'team-leader' && <div>Team Leader content coming soon...</div>}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default Nav;