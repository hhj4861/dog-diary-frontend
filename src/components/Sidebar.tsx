'use client';

import React, { useState } from 'react';
import { Layout, Menu, Button, Typography, Avatar, Divider } from 'antd';
import {
  HomeOutlined,
  CalendarOutlined,
  CameraOutlined,
  HeartOutlined,
  PlusOutlined,
  SettingOutlined,
  BookOutlined,
  StarOutlined
} from '@ant-design/icons';

const { Sider } = Layout;
const { Title } = Typography;

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
  onMenuSelect: (key: string) => void;
  selectedKey: string;
  hasSelectedDog: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  collapsed, 
  onCollapse, 
  onMenuSelect, 
  selectedKey, 
  hasSelectedDog 
}) => {
  const [collapsedWidth, setCollapsedWidth] = useState(80);

  const fullMenuItems = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: '홈',
    },
    {
      key: 'calendar',
      icon: <CalendarOutlined />,
      label: '달력 보기',
    },
    {
      key: 'photos',
      icon: <CameraOutlined />,
      label: '사진 갤러리',
    },
    {
      key: 'favorites',
      icon: <StarOutlined />,
      label: '즐겨찾기',
    },
    {
      key: 'stats',
      icon: <BookOutlined />,
      label: '통계',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '설정',
    },
  ];

  const homeOnlyMenuItems = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: '홈',
    },
  ];

  const menuItems = hasSelectedDog ? fullMenuItems : homeOnlyMenuItems;

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      collapsedWidth={collapsedWidth}
      width={250}
      style={{
        background: '#fff',
        borderRight: '1px solid #f0f0f0',
        boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
      }}
    >
      <div style={{ 
        padding: collapsed ? '16px 8px' : '24px 16px', 
        textAlign: collapsed ? 'center' : 'left',
        borderBottom: '1px solid #f0f0f0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start' }}>
          <Avatar 
            size={collapsed ? 32 : 40} 
            style={{ 
              backgroundColor: '#1890ff',
              marginRight: collapsed ? 0 : 12
            }}
          >
            🐕
          </Avatar>
          {!collapsed && (
            <div>
              <Title level={5} style={{ margin: 0, color: '#1890ff' }}>강아지 일기장</Title>
              <div style={{ fontSize: '12px', color: '#666' }}>
                {hasSelectedDog ? '우리 강아지의 특별한 순간들' : '강아지를 선택해주세요'}
              </div>
            </div>
          )}
        </div>
      </div>

      {hasSelectedDog && (
        <>
          <Divider style={{ margin: '8px 16px' }} />
        </>
      )}

      <Menu
        mode="inline"
        selectedKeys={[selectedKey]}
        onSelect={({ key }) => onMenuSelect(key)}
        items={menuItems}
        style={{
          border: 'none',
          background: 'transparent',
        }}
      />

      {!collapsed && hasSelectedDog && (
        <div style={{ 
          position: 'absolute', 
          bottom: '20px', 
          left: '16px', 
          right: '16px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>
            Made with ❤️
          </div>
          <div style={{ fontSize: '11px', color: '#ccc' }}>
            강아지 일기장 v1.0
          </div>
        </div>
      )}
    </Sider>
  );
};

export default Sidebar; 