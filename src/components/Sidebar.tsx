'use client';

import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, Typography, Avatar, Divider } from 'antd';
import {
  CalendarOutlined,
  CameraOutlined,
  HeartOutlined,
  PlusOutlined,
  SettingOutlined,
  BookOutlined,
  StarOutlined
} from '@ant-design/icons';
import { message } from 'antd'; // Added message import

const { Sider } = Layout;
const { Title } = Typography;

// 모바일 감지를 위한 hook
const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: 1200, // 서버와 클라이언트 모두에서 동일한 초기값 사용
    height: 800,
  });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // 클라이언트에서만 실행
    setIsClient(true);
    
    const updateSize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // 초기 크기 설정
    updateSize();

    // 리사이즈 이벤트 리스너
    window.addEventListener('resize', updateSize);
    
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return { ...windowSize, isClient };
};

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
  const { width: windowWidth, isClient } = useWindowSize();
  // 서버 사이드 렌더링 시에는 기본값 사용, 클라이언트에서만 모바일 감지
  const isMobile = isClient ? windowWidth <= 768 : false;
  
  const [collapsedWidth, setCollapsedWidth] = useState(80);

  // 디버깅을 위한 로그 (클라이언트에서만)
  useEffect(() => {
    if (isClient) {
      console.log('Sidebar render:', { 
        hasSelectedDog, 
        selectedKey, 
        isMobile, 
        isClient, 
        collapsed,
        onCollapse: typeof onCollapse
      });
    }
  }, [hasSelectedDog, selectedKey, isMobile, isClient, collapsed, onCollapse]);

  // 모바일 감지 (클라이언트에서만)
  useEffect(() => {
    if (isClient) {
      if (isMobile) {
        setCollapsedWidth(0);
      } else {
        setCollapsedWidth(80);
      }
    }
  }, [isMobile, isClient]);

  // 모바일에서는 자동으로 접기 (홈 메뉴가 아닌 경우에만, 클라이언트에서만)
  // useEffect(() => {
  //   if (isClient && isMobile && !collapsed) {
  //     // 홈 메뉴가 선택된 경우에는 자동으로 접히지 않음
  //     if (selectedKey !== 'home') {
  //       console.log('Auto-collapsing sidebar for non-home menu in useEffect');
  //       onCollapse(true);
  //     }
  //   }
  // }, [isMobile, collapsed, onCollapse, isClient, selectedKey]);

  // 사이드바 상태 변경 시 로그 (클라이언트에서만)
  useEffect(() => {
    if (isClient) {
      console.log('Sidebar collapsed state changed:', collapsed);
    }
  }, [collapsed, isClient]);

  const fullMenuItems = [
    {
      key: 'home',
      icon: null, // 홈 메뉴는 아이콘 없이 텍스트만
      label: '🏠 홈',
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

  // 항상 홈 메뉴는 표시하되, 강아지가 선택되지 않은 경우 다른 메뉴는 비활성화
  const menuItems = fullMenuItems.map(item => ({
    ...item,
    disabled: item.key !== 'home' && !hasSelectedDog,
    style: item.key !== 'home' && !hasSelectedDog ? { opacity: 0.5, cursor: 'not-allowed' } : {}
  }));

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      collapsedWidth={collapsedWidth}
      width={isClient && isMobile ? 280 : 250}
      style={{
        background: '#fff',
        borderRight: '1px solid #f0f0f0',
        boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
        zIndex: 1000,
        position: isClient && isMobile ? 'fixed' : 'relative',
        height: '100vh',
        left: collapsed && isClient && isMobile ? -280 : 0,
        transition: 'all 0.3s ease'
      }}
    >
      <div style={{ 
        padding: collapsed ? '16px 8px' : '24px 16px', 
        textAlign: collapsed ? 'center' : 'left',
        borderBottom: '1px solid #f0f0f0'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: collapsed ? 'center' : 'flex-start' 
        }}>
          <Avatar 
            size={collapsed ? 32 : isClient && isMobile ? 48 : 40} 
            style={{ 
              backgroundColor: '#1890ff',
              marginRight: collapsed ? 0 : 12
            }}
          >
            🐕
          </Avatar>
          {!collapsed && (
            <div>
              <Title level={5} style={{ 
                margin: 0, 
                color: '#1890ff',
                fontSize: isClient && isMobile ? '18px' : '16px'
              }}>
                강아지 일기장
              </Title>
              <div style={{ 
                fontSize: isClient && isMobile ? '13px' : '12px', 
                color: '#666',
                marginTop: '2px'
              }}>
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
        onSelect={({ key, domEvent }) => {
          console.log('Sidebar Menu onSelect called with key:', key, 'hasSelectedDog:', hasSelectedDog);
          
          // 비활성화된 메뉴 아이템 클릭 시 처리
          const clickedItem = menuItems.find(item => item.key === key);
          console.log('Clicked item:', clickedItem);
          
          if (clickedItem?.disabled) {
            console.log('Item is disabled, key:', key);
            if (key !== 'home') {
              message.warning('강아지를 먼저 선택해주세요.');
            }
            return;
          }
          
          console.log('Calling onMenuSelect with key:', key);
          onMenuSelect(key);
          
          // 모든 메뉴 선택 시 모바일에서 사이드바 자동 접기 (사용자 경험 향상)
          if (isClient && isMobile && !collapsed) {
            console.log('Auto-collapsing sidebar for menu selection');
            onCollapse(true);
          }
        }}
        items={menuItems}
        style={{
          border: 'none',
          background: 'transparent',
        }}
        // 모바일에서 메뉴 아이템 크기 조정
        className={isClient && isMobile ? 'mobile-menu' : ''}
      />

      {!collapsed && hasSelectedDog && (
        <div style={{ 
          position: 'absolute', 
          bottom: '20px', 
          left: '16px', 
          right: '16px',
          textAlign: 'center'
        }}>
          <div style={{ 
            fontSize: isMobile ? '13px' : '12px', 
            color: '#999', 
            marginBottom: '8px' 
          }}>
            Made with ❤️
          </div>
          <div style={{ 
            fontSize: isMobile ? '12px' : '11px', 
            color: '#ccc' 
          }}>
            강아지 일기장 v1.0
          </div>
        </div>
      )}

      {/* 모바일용 홈 버튼 제거 - 우측 상단 메뉴 버튼으로 대체 */}
    </Sider>
  );
};

export default Sidebar; 