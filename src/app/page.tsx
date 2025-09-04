'use client';

import React, { useState, useEffect } from 'react';
import { Layout, Typography, Card, List, Tag, message, Tabs, Empty } from 'antd';
import { HeartOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import Sidebar from '../components/Sidebar';
import CalendarView from '../components/CalendarView';
import PhotoGallery from '../components/PhotoGallery';
import DogManager from '../components/DogManager';
import KakaoIntegration from '../components/KakaoIntegration';
import { Dog, DiaryEntry, PhotoItem, KakaoPhoto } from '../types/dog';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;


export default function DogDiaryHome() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState('home');
  const [selectedDogId, setSelectedDogId] = useState<string>('');
  
  // 강아지 데이터
  const [dogs, setDogs] = useState<Dog[]>([
    {
      id: '1',
      name: '땅콩',
      breed: '폼피츠',
      birthDate: '2023-04-28',
      ownerName: '홍현종',
      description: '겁나 이쁘고 사랑스러운 강아지',
      createdAt: new Date('2025-08-14'),
      updatedAt: new Date()
    },
    {
      id: '2',
      name: '맥스',
      breed: '퍼그',
      birthDate: '2021-07-22',
      ownerName: '고태의',
      description: '귀엽고 장난스러운 퍼그입니다.',
      createdAt: new Date('2025-08-14'),
      updatedAt: new Date()
    }
  ]);

  // 일기 데이터
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([
    {
      id: '1',
      dogId: '1',
      date: '2024-01-15',
      title: '오늘은 공원에서 놀았어요!',
      content: '오늘은 주인과 함께 공원에 갔어요. 다른 강아지들과도 만나고 공을 가지고 놀았어요. 정말 즐거운 하루였어요!',
      mood: '행복',
      activities: ['공원 산책', '공놀이', '친구들과 만남'],
      aiGenerated: false,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '2',
      dogId: '1',
      date: '2024-01-14',
      title: '집에서 휴식하는 하루',
      content: '오늘은 집에서 편하게 쉬었어요. 주인의 무릎에 앉아서 TV도 보고, 간식도 맛있게 먹었어요.',
      mood: '편안',
      activities: ['집에서 휴식', 'TV 시청', '간식 먹기'],
      aiGenerated: false,
      createdAt: new Date('2024-01-14'),
      updatedAt: new Date('2024-01-14')
    }
  ]);

  // 사진 데이터
  const [photos, setPhotos] = useState<PhotoItem[]>([
    {
      id: '1',
      dogId: '1',
      url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
      name: '공원에서 놀던 순간',
      description: '공원에서 공을 가지고 놀던 귀여운 모습',
      date: '2024-01-15',
      tags: ['공원', '놀이', '행복'],
      isFavorite: true,
      source: 'manual',
      createdAt: new Date('2024-01-15')
    },
    {
      id: '2',
      dogId: '1',
      url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      name: '집에서 휴식',
      description: '소파에서 편하게 쉬고 있는 모습',
      date: '2024-01-14',
      tags: ['집', '휴식', '편안'],
      isFavorite: false,
      source: 'manual',
      createdAt: new Date('2024-01-14')
    }
  ]);

  // 카카오톡 사진 데이터
  const [kakaoPhotos, setKakaoPhotos] = useState<KakaoPhoto[]>([
    {
      id: '1',
      dogId: '1',
      imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
      uploadedAt: new Date('2024-01-15T10:00:00'),
      processed: false
    },
    {
      id: '2',
      dogId: '1',
      imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      uploadedAt: new Date('2024-01-14T15:30:00'),
      processed: true,
      aiAnalysis: {
        mood: '편안',
        activities: ['집에서 휴식', '소파에서 쉬기'],
        description: '편안하게 집에서 쉬고 있는 모습'
      }
    }
  ]);

  // 초기 강아지 선택
  useEffect(() => {
    if (dogs.length > 0 && !selectedDogId) {
      setSelectedDogId(dogs[0].id);
    }
  }, [dogs, selectedDogId]);

  const moodColors: { [key: string]: string } = {
    '행복': 'green',
    '편안': 'blue',
    '신남': 'orange',
    '슬픔': 'purple',
    '화남': 'red'
  };

  const handleMenuSelect = (key: string) => {
    if (key === 'home') {
      // 홈 버튼 클릭 시 일기장 탭으로 이동
      setSelectedMenu('home');
    } else {
      setSelectedMenu(key);
    }
  };

  const handleDogSelect = (dogId: string) => {
    setSelectedDogId(dogId);
  };

  const handleDogAdd = (dogData: Omit<Dog, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newDog: Dog = {
      ...dogData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setDogs(prev => [...prev, newDog]);
    setSelectedDogId(newDog.id);
  };

  const handleDogEdit = (updatedDog: Dog) => {
    setDogs(prev => prev.map(dog => dog.id === updatedDog.id ? updatedDog : dog));
  };

  const handleDogDelete = (dogId: string) => {
    setDogs(prev => prev.filter(dog => dog.id !== dogId));
    setDiaryEntries(prev => prev.filter(entry => entry.dogId !== dogId));
    setPhotos(prev => prev.filter(photo => photo.dogId !== dogId));
    setKakaoPhotos(prev => prev.filter(photo => photo.dogId !== dogId));
    
    if (selectedDogId === dogId && dogs.length > 1) {
      const remainingDogs = dogs.filter(dog => dog.id !== dogId);
      setSelectedDogId(remainingDogs[0].id);
    }
  };

  const handleDeleteEntry = (id: string) => {
    setDiaryEntries(prev => prev.filter(entry => entry.id !== id));
    message.success('일기가 삭제되었습니다.');
  };

  const handlePhotoUpload = (file: File) => {
    if (!selectedDogId) {
      message.error('강아지를 선택해주세요.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const newPhoto: PhotoItem = {
        id: Date.now().toString(),
        dogId: selectedDogId,
        url: e.target?.result as string,
        name: file.name,
        description: '',
        date: dayjs().format('YYYY-MM-DD'),
        tags: [],
        isFavorite: false,
        source: 'manual',
        createdAt: new Date()
      };
      setPhotos(prev => [newPhoto, ...prev]);
      message.success('사진이 업로드되었습니다.');
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoDelete = (id: string) => {
    setPhotos(prev => prev.filter(photo => photo.id !== id));
    message.success('사진이 삭제되었습니다.');
  };

  const handlePhotoFavorite = (id: string) => {
    setPhotos(prev => prev.map(photo => 
      photo.id === id ? { ...photo, isFavorite: !photo.isFavorite } : photo
    ));
  };

  const handlePhotoEdit = (updatedPhoto: PhotoItem) => {
    setPhotos(prev => prev.map(photo => 
      photo.id === updatedPhoto.id ? updatedPhoto : photo
    ));
  };

  const handleKakaoPhotoProcess = (photoId: string) => {
    // 카카오톡 사진을 처리 완료로 표시
    setKakaoPhotos(prev => prev.map(photo => 
      photo.id === photoId ? { ...photo, processed: true } : photo
    ));
    
    // AI가 생성한 일기를 일기 목록에 추가
    const photo = kakaoPhotos.find(p => p.id === photoId);
    if (photo && photo.aiAnalysis) {
      const newEntry: DiaryEntry = {
        id: Date.now().toString(),
        dogId: selectedDogId,
        date: dayjs().format('YYYY-MM-DD'),
        title: `${photo.aiAnalysis.description}`,
        content: `${photo.aiAnalysis.description}에 대한 AI가 분석한 일기입니다.`,
        mood: photo.aiAnalysis.mood,
        activities: photo.aiAnalysis.activities,
        aiGenerated: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setDiaryEntries(prev => [newEntry, ...prev]);
    }
  };

  const handleKakaoPhotoDelete = (photoId: string) => {
    setKakaoPhotos(prev => prev.filter(photo => photo.id !== photoId));
    message.success('카카오톡 사진이 삭제되었습니다.');
  };

  const getSelectedDog = () => dogs.find(dog => dog.id === selectedDogId);
  const getDogDiaryEntries = () => diaryEntries.filter(entry => entry.dogId === selectedDogId);
  const getDogPhotos = () => photos.filter(photo => photo.dogId === selectedDogId);

  const renderHomeContent = () => (
    <div>
      {!selectedDogId ? (
        <Empty description="강아지를 선택해주세요" />
      ) : (
        <>
          <Card style={{ marginBottom: '24px', textAlign: 'center' }}>
            <Title level={2} style={{ color: '#1890ff' }}>
              {getSelectedDog()?.name}의 특별한 순간들을 기록해보세요
            </Title>
            <Text type="secondary">MCP 서버에서 AI가 분석한 일기들이 자동으로 생성됩니다</Text>
          </Card>

          <List
            grid={{ gutter: 16, xs: 1, sm: 1, md: 2, lg: 2, xl: 3, xxl: 3 }}
            dataSource={getDogDiaryEntries()}
            renderItem={(entry) => (
              <List.Item>
                <Card
                  hoverable
                  actions={[
                    <DeleteOutlined key="delete" onClick={() => handleDeleteEntry(entry.id)} />
                  ]}
                  cover={
                    <div style={{ 
                      height: '200px', 
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '48px'
                    }}>
                      🐕
                    </div>
                  }
                >
                  <Card.Meta
                    title={
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text strong style={{ fontSize: '16px' }}>{entry.title}</Text>
                        <div>
                          {entry.aiGenerated && <Tag color="purple" style={{ marginRight: '4px' }}>AI 생성</Tag>}
                          <Tag color={moodColors[entry.mood]}>{entry.mood}</Tag>
                        </div>
                      </div>
                    }
                    description={
                      <div>
                        <Text type="secondary" style={{ fontSize: '12px' }}>
                          {dayjs(entry.date).format('YYYY년 MM월 DD일')}
                        </Text>
                        <div style={{ marginTop: '8px' }}>
                          <Text>{entry.content.length > 100 ? `${entry.content.substring(0, 100)}...` : entry.content}</Text>
                        </div>
                        <div style={{ marginTop: '12px' }}>
                          {entry.activities.map((activity: string, index: number) => (
                            <Tag key={index} color="blue" style={{ marginBottom: '4px' }}>
                              {activity}
                            </Tag>
                          ))}
                        </div>
                      </div>
                    }
                  />
                </Card>
              </List.Item>
            )}
          />
        </>
      )}
    </div>
  );

  const renderContent = () => {
    switch (selectedMenu) {
      case 'home':
        return renderHomeContent();
      case 'calendar':
        return (
          <CalendarView
            diaryEntries={getDogDiaryEntries()}
            onEditEntry={() => {}} // 편집 기능 비활성화
            onDeleteEntry={handleDeleteEntry}
          />
        );
      case 'photos':
        return (
          <PhotoGallery
            photos={getDogPhotos()}
            onPhotoUpload={handlePhotoUpload}
            onPhotoDelete={handlePhotoDelete}
            onPhotoFavorite={handlePhotoFavorite}
            onPhotoEdit={handlePhotoEdit}
            selectedDogId={selectedDogId}
          />
        );
      case 'favorites':
        return (
          <div>
            <Title level={3}>즐겨찾기</Title>
            <List
              grid={{ gutter: 16, xs: 1, sm: 2, md: 3, lg: 3, xl: 4, xxl: 4 }}
              dataSource={[
                ...getDogDiaryEntries().filter(entry => entry.mood === '행복').map(entry => ({ ...entry, type: 'diary' as const })),
                ...getDogPhotos().filter(photo => photo.isFavorite).map(photo => ({ ...photo, type: 'photo' as const }))
              ]}
              renderItem={(item) => (
                <List.Item>
                  <Card hoverable>
                    <Card.Meta
                      title={item.type === 'diary' ? item.title : item.name}
                      description={item.type === 'diary' ? item.content : item.description}
                    />
                  </Card>
                </List.Item>
              )}
            />
          </div>
        );
      case 'stats':
        return (
          <div>
            <Title level={3}>통계</Title>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              <Card>
                <Title level={4}>총 일기 수</Title>
                <Text style={{ fontSize: '24px', color: '#1890ff' }}>{getDogDiaryEntries().length}개</Text>
              </Card>
              <Card>
                <Title level={4}>총 사진 수</Title>
                <Text style={{ fontSize: '24px', color: '#1890ff' }}>{getDogPhotos().length}개</Text>
              </Card>
              <Card>
                <Title level={4}>AI 생성 일기</Title>
                <Text style={{ fontSize: '24px', color: '#1890ff' }}>{getDogDiaryEntries().filter(e => e.aiGenerated).length}개</Text>
              </Card>
              <Card>
                <Title level={4}>즐겨찾기 사진</Title>
                <Text style={{ fontSize: '24px', color: '#1890ff' }}>{getDogPhotos().filter(p => p.isFavorite).length}개</Text>
              </Card>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div>
            <Tabs 
              defaultActiveKey="dogs" 
              style={{ marginBottom: '24px' }}
              items={[
                {
                  key: 'dogs',
                  label: '강아지 관리',
                  children: (
                    <DogManager
                      dogs={dogs}
                      selectedDogId={selectedDogId}
                      onDogSelect={handleDogSelect}
                      onDogAdd={handleDogAdd}
                      onDogEdit={handleDogEdit}
                      onDogDelete={handleDogDelete}
                    />
                  )
                },
                {
                  key: 'kakao',
                  label: '카카오톡 연동',
                  children: (
                    <KakaoIntegration
                      selectedDogId={selectedDogId}
                      dogs={dogs}
                      kakaoPhotos={kakaoPhotos}
                      onPhotoProcess={handleKakaoPhotoProcess}
                      onPhotoDelete={handleKakaoPhotoDelete}
                    />
                  )
                }
              ]}
            />
          </div>
        );
      default:
        return renderHomeContent();
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sidebar
        collapsed={sidebarCollapsed}
        onCollapse={setSidebarCollapsed}
        onMenuSelect={handleMenuSelect}
        selectedKey={selectedMenu}
        hasSelectedDog={!!selectedDogId}
      />
      
      <Layout>
        <Header style={{ 
          background: '#fff', 
          padding: '0 24px', 
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <HeartOutlined style={{ fontSize: '24px', color: '#ff4d4f', marginRight: '12px' }} />
            <Title level={3} style={{ margin: 0, color: '#1890ff' }}>
              {selectedMenu === 'home' && `🐕 ${getSelectedDog()?.name || '강아지'} 일기장 🐕`}
              {selectedMenu === 'calendar' && '📅 달력 보기'}
              {selectedMenu === 'photos' && '📸 사진 갤러리'}
              {selectedMenu === 'favorites' && '⭐ 즐겨찾기'}
              {selectedMenu === 'stats' && '📊 통계'}
              {selectedMenu === 'settings' && '⚙️ 설정'}
            </Title>
          </div>
        </Header>

        <Content style={{ padding: '24px', background: '#f5f5f5', minHeight: 'calc(100vh - 64px)' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            {renderContent()}
          </div>
        </Content>

        <Footer style={{ textAlign: 'center', background: '#fff' }}>
          🐶 강아지 일기장 ©2025 Created with Cong 🐶
        </Footer>
      </Layout>
    </Layout>
  );
}
