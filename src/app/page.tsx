'use client';

import React, { useState, useEffect } from 'react';
import { Layout, Typography, Card, List, Tag, message, Tabs, Empty, Button, Modal } from 'antd';
import { HeartOutlined, DeleteOutlined, MenuOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import Sidebar from '../components/Sidebar';
import CalendarView from '../components/CalendarView';
import PhotoGallery from '../components/PhotoGallery';
import DogManager from '../components/DogManager';
import KakaoIntegration from '../components/KakaoIntegration';
import { Dog, DiaryEntry, PhotoItem, KakaoPhoto } from '../types/dog';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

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

export default function DogDiaryHome() {
  const { width: windowWidth, isClient } = useWindowSize();
  // 서버 사이드 렌더링 시에는 기본값 사용, 클라이언트에서만 모바일 감지
  const isMobile = isClient ? windowWidth <= 768 : false;
  
  // 사이드바 초기 상태를 서버와 클라이언트 모두에서 동일하게 설정
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  const [selectedMenu, setSelectedMenu] = useState('home');
  const [selectedDogId, setSelectedDogId] = useState<string>('');

  // 모바일 감지 시 사이드바 상태 자동 조정 (클라이언트에서만)
  // useEffect(() => {
  //   if (isClient && isMobile && !sidebarCollapsed) {
  //     console.log('Auto-collapsing sidebar for mobile');
  //     setSidebarCollapsed(true);
  //   }
  // }, [isClient, isMobile, sidebarCollapsed]);

  // 사이드바 상태 변경 시 로그
  useEffect(() => {
    if (isClient) {
      console.log('Sidebar collapsed state changed:', sidebarCollapsed, 'isMobile:', isMobile);
    }
  }, [sidebarCollapsed, isMobile, isClient]);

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
      date: '2025-08-14',
      title: '새로운 친구와의 첫 만남',
      content: '오늘 아침에 새로운 친구를 만났어요! 작고 귀여운 흰색 강아지가 초록색 장난감을 가지고 있었는데, 정말 신기했어요. 친구의 장난감을 냄새 맡아보니 새로운 향기가 나서 너무 재미있었어요. 주인님이 예쁜 노란색 옷과 파란색 리본을 매워주셔서 더욱 특별한 하루가 되었어요.',
      mood: '행복',
      activities: ['새 친구 만남', '장난감 탐색', '예쁜 옷 입기'],
      aiGenerated: false,
      createdAt: new Date('2025-08-14'),
      updatedAt: new Date('2025-08-14')
    },
    {
      id: '2',
      dogId: '1',
      date: '2025-08-14',
      title: '예쁜 옷 입고 모델 놀이',
      content: '오전에는 주인님이 예쁜 노란색 옷과 파란색 리본을 매워주셔서 모델 놀이를 했어요! 카메라 앞에서 포즈도 취하고, 장난감 야구공과 함께 놀이 시간을 보냈어요. "놀이 시간 대방출!"이라고 하면서 정말 즐거웠어요. 주인님이 칭찬해주시니까 더욱 자신감이 생겼어요.',
      mood: '신남',
      activities: ['모델 놀이', '카메라 포즈', '야구공 놀이'],
      aiGenerated: false,
      createdAt: new Date('2025-08-14'),
      updatedAt: new Date('2025-08-14')
    },
    {
      id: '3',
      dogId: '1',
      date: '2025-08-14',
      title: '행복한 피곤함',
      content: '오늘 하루는 행복마+ 신남 100%였어요! "장난감은 내꺼지만, 친구랑 나누면 더 재밌다!"라는 것을 배웠어요. 새로운 친구와 만나고, 예쁜 옷도 입고, 모델 놀이도 하면서 정말 즐거운 하루를 보냈어요. 이제는 조용히 쉬면서 오늘의 추억을 되새기고 있어요.',
      mood: '행복',
      activities: ['친구와 놀이', '옷 입기', '추억 되새기기'],
      aiGenerated: false,
      createdAt: new Date('2025-08-14'),
      updatedAt: new Date('2025-08-14')
    },
    {
      id: '4',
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
      id: '5',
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
      name: '새 친구와의 첫 만남',
      description: '작은 흰색 강아지와 초록색 장난감을 함께 탐색하는 순간',
      date: '2025-08-14',
      tags: ['새 친구', '장난감', '탐색'],
      isFavorite: true,
      source: 'manual',
      createdAt: new Date('2025-08-14')
    },
    {
      id: '2',
      dogId: '1',
      url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      name: '예쁜 옷 입고 모델 놀이',
      description: '노란색 옷과 파란색 리본을 매고 카메라 앞에서 포즈 취하는 모습',
      date: '2025-08-14',
      tags: ['예쁜 옷', '모델 놀이', '카메라'],
      isFavorite: true,
      source: 'manual',
      createdAt: new Date('2025-08-14')
    },
    {
      id: '3',
      dogId: '1',
      url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
      name: '야구공과 함께하는 놀이 시간',
      description: '야구공을 가지고 즐겁게 놀고 있는 모습',
      date: '2025-08-14',
      tags: ['야구공', '놀이', '즐거움'],
      isFavorite: false,
      source: 'manual',
      createdAt: new Date('2025-08-14')
    },
    {
      id: '4',
      dogId: '1',
      url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      name: '행복한 피곤함',
      description: '하루를 마치고 조용히 쉬면서 추억을 되새기는 모습',
      date: '2025-08-14',
      tags: ['휴식', '추억', '행복'],
      isFavorite: true,
      source: 'manual',
      createdAt: new Date('2025-08-14')
    },
    {
      id: '5',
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
      id: '6',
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
      uploadedAt: new Date('2025-08-14T09:00:00'),
      processed: true,
      aiAnalysis: {
        mood: '행복',
        activities: ['새 친구 만남', '장난감 탐색'],
        description: '새로운 친구와 초록색 장난감을 함께 탐색하는 행복한 순간'
      }
    },
    {
      id: '2',
      dogId: '1',
      imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      uploadedAt: new Date('2025-08-14T11:30:00'),
      processed: true,
      aiAnalysis: {
        mood: '신남',
        activities: ['모델 놀이', '카메라 포즈'],
        description: '예쁜 옷을 입고 카메라 앞에서 모델 놀이를 하는 신나는 모습'
      }
    },
    {
      id: '3',
      dogId: '1',
      imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
      uploadedAt: new Date('2025-08-14T15:00:00'),
      processed: true,
      aiAnalysis: {
        mood: '즐거움',
        activities: ['야구공 놀이', '놀이 시간'],
        description: '야구공을 가지고 즐겁게 놀고 있는 모습'
      }
    },
    {
      id: '4',
      dogId: '1',
      imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      uploadedAt: new Date('2025-08-14T18:00:00'),
      processed: true,
      aiAnalysis: {
        mood: '행복',
        activities: ['휴식', '추억 되새기기'],
        description: '하루를 마치고 조용히 쉬면서 오늘의 추억을 되새기는 행복한 모습'
      }
    },
    {
      id: '5',
      dogId: '1',
      imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
      uploadedAt: new Date('2024-01-15T10:00:00'),
      processed: false
    },
    {
      id: '6',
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
    console.log('Menu selected:', key, 'Current selectedMenu:', selectedMenu, 'Current selectedDogId:', selectedDogId);
    
    if (key === 'home') {
      console.log('Home button clicked, setting menu to home');
      setSelectedMenu('home');
      
      // 홈으로 이동할 때도 사이드바 자동 접기 (사용자 경험 향상)
      if (isClient && isMobile && !sidebarCollapsed) {
        console.log('Auto-collapsing sidebar for home view');
        setSidebarCollapsed(true);
      }
      
      // 강아지가 선택되지 않은 경우 첫 번째 강아지를 자동으로 선택
      if (!selectedDogId && dogs.length > 0) {
        console.log('Auto-selecting first dog:', dogs[0].name);
        setSelectedDogId(dogs[0].id);
        message.success(`${dogs[0].name}이(가) 선택되었습니다.`);
      } else if (selectedDogId) {
        console.log('Dog already selected:', selectedDogId);
        message.success('홈 화면으로 돌아왔습니다.');
      } else if (dogs.length === 0) {
        console.log('No dogs available');
        message.info('홈 화면입니다. 강아지를 추가해주세요.');
      }
    } else {
      console.log('Setting menu to:', key);
      setSelectedMenu(key);
      
      // 다른 메뉴로 이동할 때는 사이드바 자동 접기 (사용자 경험 향상)
      if (isClient && isMobile && !sidebarCollapsed) {
        console.log('Auto-collapsing sidebar for menu change');
        setSidebarCollapsed(true);
      }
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

  const renderHomeContent = () => {
    const [selectedEntry, setSelectedEntry] = useState<DiaryEntry | null>(null);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const showEntryDetail = (entry: DiaryEntry) => {
      setSelectedEntry(entry);
      setIsModalVisible(true);
    };

    const closeModal = () => {
      setIsModalVisible(false);
      setSelectedEntry(null);
    };

    return (
      <div>
        {!selectedDogId ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '60px 20px',
            background: '#fff',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            border: '2px dashed #d9d9d9'
          }}>
            <div style={{ fontSize: '64px', marginBottom: '24px' }}>🐕</div>
            <Title level={3} style={{ 
              color: '#1890ff',
              fontSize: isClient && isMobile ? '20px' : '24px',
              marginBottom: '16px'
            }}>
              강아지를 선택해주세요
            </Title>
            <Text type="secondary" style={{ 
              fontSize: isClient && isMobile ? '14px' : '16px',
              display: 'block',
              marginBottom: '24px'
            }}>
              강아지를 선택하면 일기장을 시작할 수 있습니다
            </Text>
            {dogs.length > 0 ? (
              <>
                <Text strong style={{ 
                  fontSize: isClient && isMobile ? '13px' : '14px',
                  color: '#52c41a',
                  display: 'block',
                  marginBottom: '16px'
                }}>
                  아래 강아지 중 하나를 클릭하여 선택하세요
                </Text>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: isClient && isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px',
                  maxWidth: '600px',
                  margin: '0 auto'
                }}>
                  {dogs.map(dog => (
                    <Card
                      key={dog.id}
                      hoverable
                      style={{ 
                        textAlign: 'center',
                        cursor: 'pointer',
                        borderRadius: '16px',
                        border: '2px solid #f0f0f0',
                        transition: 'all 0.3s ease'
                      }}
                      onClick={() => handleDogSelect(dog.id)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#1890ff';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#f0f0f0';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={{ 
                        fontSize: '48px', 
                        marginBottom: '16px' 
                      }}>
                        🐕
                      </div>
                      <Title level={4} style={{ 
                        marginBottom: '8px',
                        fontSize: isClient && isMobile ? '16px' : '18px'
                      }}>
                        {dog.name}
                      </Title>
                      <Text type="secondary" style={{ 
                        fontSize: isClient && isMobile ? '12px' : '14px',
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        {dog.breed}
                      </Text>
                      <Tag color="blue" style={{ 
                        fontSize: isClient && isMobile ? '11px' : '12px'
                      }}>
                        {dog.ownerName}의 강아지
                      </Tag>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <div style={{ 
                padding: '20px',
                background: '#f6ffed',
                borderRadius: '8px',
                border: '1px solid #b7eb8f'
              }}>
                <Text style={{ 
                  fontSize: isClient && isMobile ? '13px' : '14px',
                  color: '#52c41a'
                }}>
                  아직 등록된 강아지가 없습니다. 설정에서 강아지를 추가해주세요.
                </Text>
              </div>
            )}
          </div>
        ) : (
          <>
            <Card style={{ 
              marginBottom: '24px', 
              textAlign: 'center',
              borderRadius: '16px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}>
              <Title level={2} style={{ 
                color: '#1890ff',
                fontSize: isClient && isMobile ? '20px' : '24px',
                marginBottom: '8px'
              }}>
                {getSelectedDog()?.name}의 특별한 순간들을 기록해보세요
              </Title>
              <Text type="secondary" style={{ fontSize: isClient && isMobile ? '12px' : '14px' }}>
                MCP 서버에서 AI가 분석한 일기들이 자동으로 생성됩니다
              </Text>
            </Card>

            <List
              grid={{ 
                gutter: [16, 16], 
                xs: 1, 
                sm: 1, 
                md: 2, 
                lg: 2, 
                xl: 3, 
                xxl: 3 
              }}
              dataSource={getDogDiaryEntries()}
              renderItem={(entry) => (
                <List.Item>
                  <Card
                    hoverable
                    style={{
                      borderRadius: '16px',
                      overflow: 'hidden',
                      height: '100%',
                      cursor: 'pointer'
                    }}
                    onClick={() => showEntryDetail(entry)}
                    actions={[
                      <DeleteOutlined 
                        key="delete" 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteEntry(entry.id);
                        }}
                        style={{ fontSize: '16px' }}
                      />
                    ]}
                    cover={
                      <div style={{ 
                        height: isClient && isMobile ? '150px' : '200px', 
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: isClient && isMobile ? '36px' : '48px',
                        position: 'relative'
                      }}>
                        🐕
                        {/* 날짜 표시 */}
                        <div style={{
                          position: 'absolute',
                          top: '8px',
                          right: '8px',
                          background: 'rgba(255,255,255,0.9)',
                          color: '#333',
                          padding: '4px 8px',
                          borderRadius: '12px',
                          fontSize: isClient && isMobile ? '10px' : '12px',
                          fontWeight: 'bold'
                        }}>
                          {dayjs(entry.date).format('MM/DD')}
                        </div>
                      </div>
                    }
                  >
                    <Card.Meta
                      title={
                        <div style={{ 
                          display: 'flex', 
                          flexDirection: isClient && isMobile ? 'column' : 'row',
                          justifyContent: 'space-between', 
                          alignItems: isClient && isMobile ? 'flex-start' : 'center',
                          gap: isClient && isMobile ? '8px' : '0'
                        }}>
                          <Text strong style={{ 
                            fontSize: isClient && isMobile ? '14px' : '16px',
                            lineHeight: '1.4'
                          }}>
                            {entry.title}
                          </Text>
                          <div style={{ 
                            display: 'flex', 
                            flexWrap: 'wrap',
                            gap: '4px'
                          }}>
                            {entry.aiGenerated && <Tag color="purple" style={{ margin: 0 }}>AI 생성</Tag>}
                            <Tag color={moodColors[entry.mood]}>{entry.mood}</Tag>
                          </div>
                        </div>
                      }
                      description={
                        <div>
                          <div style={{ marginTop: '8px' }}>
                            <Text style={{ 
                              fontSize: isClient && isMobile ? '12px' : '13px',
                              lineHeight: '1.5',
                              color: '#666'
                            }}>
                              {entry.content.length > (isClient && isMobile ? 60 : 80) 
                                ? `${entry.content.substring(0, isClient && isMobile ? 60 : 80)}...` 
                                : entry.content}
                            </Text>
                          </div>
                          <div style={{ 
                            marginTop: '12px',
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '4px'
                          }}>
                            {entry.activities.slice(0, 3).map((activity: string, index: number) => (
                              <Tag key={index} color="blue" style={{ 
                                margin: 0,
                                fontSize: isClient && isMobile ? '10px' : '11px',
                                padding: isClient && isMobile ? '2px 6px' : '2px 8px'
                              }}>
                                {activity}
                              </Tag>
                            ))}
                            {entry.activities.length > 3 && (
                              <Tag color="default" style={{ 
                                margin: 0,
                                fontSize: isClient && isMobile ? '10px' : '11px',
                                padding: isClient && isMobile ? '2px 6px' : '2px 8px'
                              }}>
                                +{entry.activities.length - 3}
                              </Tag>
                            )}
                          </div>
                        </div>
                      }
                    />
                  </Card>
                </List.Item>
              )}
            />

            {/* 일기 상세 모달 */}
            {selectedEntry && (
              <Modal
                title={
                  <div style={{ textAlign: 'center' }}>
                    <Title level={4} style={{ margin: 0, color: '#1890ff' }}>
                      {selectedEntry.title}
                    </Title>
                  </div>
                }
                open={isModalVisible}
                onCancel={closeModal}
                footer={[
                  <Button key="close" onClick={closeModal}>
                    닫기
                  </Button>
                ]}
                width={isClient && isMobile ? '90%' : '600px'}
                style={{ top: 20 }}
              >
                <div style={{ padding: '20px 0' }}>
                  {/* 상단 정보 */}
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '20px',
                    padding: '16px',
                    background: '#f8f9fa',
                    borderRadius: '12px'
                  }}>
                    <div>
                      <Text strong style={{ fontSize: '16px', color: '#1890ff' }}>
                        {dayjs(selectedEntry.date).format('YYYY년 MM월 DD일')}
                      </Text>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {selectedEntry.aiGenerated && <Tag color="purple">AI 생성</Tag>}
                      <Tag color={moodColors[selectedEntry.mood]}>{selectedEntry.mood}</Tag>
                    </div>
                  </div>

                  {/* 일기 내용 */}
                  <div style={{ marginBottom: '20px' }}>
                    <Text style={{ 
                      fontSize: '15px', 
                      lineHeight: '1.8',
                      color: '#333'
                    }}>
                      {selectedEntry.content}
                    </Text>
                  </div>

                  {/* 활동 태그 */}
                  <div style={{ marginBottom: '20px' }}>
                    <Title level={5} style={{ marginBottom: '12px', color: '#666' }}>
                      오늘의 활동
                    </Title>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {selectedEntry.activities.map((activity: string, index: number) => (
                        <Tag key={index} color="blue" style={{ 
                          fontSize: '13px',
                          padding: '6px 12px'
                        }}>
                          {activity}
                        </Tag>
                      ))}
                    </div>
                  </div>

                  {/* 이미지 플레이스홀더 */}
                  <div style={{ 
                    height: '200px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '48px'
                  }}>
                    🐕
                  </div>
                </div>
              </Modal>
            )}
          </>
        )}
      </div>
    );
  };

  const renderContent = () => {
    switch (selectedMenu) {
      case 'home':
        return renderHomeContent();
      case 'calendar':
        return (
          <div>
            {/* 달력 페이지 상단에 사이드바 제어 안내 추가 */}
            {isClient && isMobile && (
              <div style={{ 
                marginBottom: '16px', 
                padding: '12px', 
                background: '#f0f8ff', 
                borderRadius: '8px', 
                border: '1px solid #d6e4ff',
                textAlign: 'center'
              }}>
                <Text style={{ fontSize: '14px', color: '#1890ff' }}>
                  📱 우측 상단 메뉴 버튼을 눌러 사이드바를 열고 닫을 수 있습니다
                </Text>
              </div>
            )}
            <CalendarView
              diaryEntries={getDogDiaryEntries()}
              onEditEntry={() => {}} // 편집 기능 비활성화
              onDeleteEntry={handleDeleteEntry}
            />
          </div>
        );
      case 'photos':
        return (
          <div>
            {/* 사진 갤러리 페이지 상단에 사이드바 제어 안내 추가 */}
            {isClient && isMobile && (
              <div style={{ 
                marginBottom: '16px', 
                padding: '12px', 
                background: '#f0f8ff', 
                borderRadius: '8px', 
                border: '1px solid #d6e4ff',
                textAlign: 'center'
              }}>
                <Text style={{ fontSize: '14px', color: '#1890ff' }}>
                  📱 우측 상단 메뉴 버튼을 눌러 사이드바를 열고 닫을 수 있습니다
                </Text>
              </div>
            )}
            <PhotoGallery
              photos={getDogPhotos()}
              onPhotoUpload={handlePhotoUpload}
              onPhotoDelete={handlePhotoDelete}
              onPhotoFavorite={handlePhotoFavorite}
              onPhotoEdit={handlePhotoEdit}
            />
          </div>
        );
      case 'favorites':
        return (
          <div>
            <Title level={3} style={{ 
              fontSize: isClient && isMobile ? '18px' : '24px',
              marginBottom: isClient && isMobile ? '16px' : '24px'
            }}>
              즐겨찾기
            </Title>
            {/* 즐겨찾기 페이지 상단에 사이드바 제어 안내 추가 */}
            {isClient && isMobile && (
              <div style={{ 
                marginBottom: '16px', 
                padding: '12px', 
                background: '#f0f8ff', 
                borderRadius: '8px', 
                border: '1px solid #d6e4ff',
                textAlign: 'center'
              }}>
                <Text style={{ fontSize: '14px', color: '#1890ff' }}>
                  📱 우측 상단 메뉴 버튼을 눌러 사이드바를 열고 닫을 수 있습니다
                </Text>
              </div>
            )}
            <List
              grid={{ 
                gutter: [16, 16], 
                xs: 1, 
                sm: 1, 
                md: 2, 
                lg: 3, 
                xl: 3, 
                xxl: 4 
              }}
              dataSource={[
                ...getDogDiaryEntries().filter(entry => entry.mood === '행복').map(entry => ({ ...entry, type: 'diary' as const })),
                ...getDogPhotos().filter(photo => photo.isFavorite).map(photo => ({ ...photo, type: 'photo' as const }))
              ]}
              renderItem={(item) => (
                <List.Item>
                  <Card 
                    hoverable
                    style={{
                      borderRadius: isClient && isMobile ? '16px' : '12px',
                      height: '100%'
                    }}
                  >
                    <Card.Meta
                      title={
                        <Text strong style={{ 
                          fontSize: isClient && isMobile ? '14px' : '16px',
                          lineHeight: '1.4'
                        }}>
                          {item.type === 'diary' ? item.title : item.name}
                        </Text>
                      }
                      description={
                        <Text style={{ 
                          fontSize: isClient && isMobile ? '12px' : '14px',
                          lineHeight: '1.5',
                          color: '#666'
                        }}>
                          {item.type === 'diary' 
                            ? (item.content.length > (isClient && isMobile ? 60 : 80) 
                                ? `${item.content.substring(0, isClient && isMobile ? 60 : 80)}...` 
                                : item.content)
                            : item.description
                          }
                        </Text>
                      }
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
            <Title level={3} style={{ 
              fontSize: isClient && isMobile ? '18px' : '24px',
              marginBottom: isClient && isMobile ? '16px' : '24px'
            }}>
              통계
            </Title>
            {/* 통계 페이지 상단에 사이드바 제어 안내 추가 */}
            {isClient && isMobile && (
              <div style={{ 
                marginBottom: '16px', 
                padding: '12px', 
                background: '#f0f8ff', 
                borderRadius: '8px', 
                border: '1px solid #d6e4ff',
                textAlign: 'center'
              }}>
                <Text style={{ fontSize: '14px', color: '#1890ff' }}>
                  📱 우측 상단 메뉴 버튼을 눌러 사이드바를 열고 닫을 수 있습니다
                </Text>
              </div>
            )}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: isClient && isMobile 
                ? 'repeat(auto-fit, minmax(140px, 1fr))' 
                : 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: isClient && isMobile ? '12px' : '16px' 
            }}>
              <Card style={{ 
                borderRadius: isClient && isMobile ? '16px' : '12px',
                textAlign: 'center'
              }}>
                <Title level={4} style={{ 
                  fontSize: isClient && isMobile ? '14px' : '16px',
                  marginBottom: isClient && isMobile ? '8px' : '12px'
                }}>
                  총 일기 수
                </Title>
                <Text style={{ 
                  fontSize: isClient && isMobile ? '20px' : '24px', 
                  color: '#1890ff' 
                }}>
                  {getDogDiaryEntries().length}개
                </Text>
              </Card>
              <Card style={{ 
                borderRadius: isClient && isMobile ? '16px' : '12px',
                textAlign: 'center'
              }}>
                <Title level={4} style={{ 
                  fontSize: isClient && isMobile ? '14px' : '16px',
                  marginBottom: isClient && isMobile ? '8px' : '12px'
                }}>
                  총 사진 수
                </Title>
                <Text style={{ 
                  fontSize: isClient && isMobile ? '20px' : '24px', 
                  color: '#1890ff' 
                }}>
                  {getDogPhotos().length}개
                </Text>
              </Card>
              <Card style={{ 
                borderRadius: isClient && isMobile ? '16px' : '12px',
                textAlign: 'center'
              }}>
                <Title level={4} style={{ 
                  fontSize: isClient && isMobile ? '14px' : '16px',
                  marginBottom: isClient && isMobile ? '8px' : '12px'
                }}>
                  AI 생성 일기
                </Title>
                <Text style={{ 
                  fontSize: isClient && isMobile ? '20px' : '24px', 
                  color: '#1890ff' 
                }}>
                  {getDogDiaryEntries().filter(e => e.aiGenerated).length}개
                </Text>
              </Card>
              <Card style={{ 
                borderRadius: isClient && isMobile ? '16px' : '12px',
                textAlign: 'center'
              }}>
                <Title level={4} style={{ 
                  fontSize: isClient && isMobile ? '14px' : '16px',
                  marginBottom: isClient && isMobile ? '8px' : '12px'
                }}>
                  즐겨찾기 사진
                </Title>
                <Text style={{ 
                  fontSize: isClient && isMobile ? '20px' : '24px', 
                  color: '#1890ff' 
                }}>
                  {getDogPhotos().filter(p => p.isFavorite).length}개
                </Text>
              </Card>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div>
            {/* 설정 페이지 상단에 사이드바 제어 안내 추가 */}
            {isClient && isMobile && (
              <div style={{ 
                marginBottom: '16px', 
                padding: '12px', 
                background: '#f0f8ff', 
                borderRadius: '8px', 
                border: '1px solid #d6e4ff',
                textAlign: 'center'
              }}>
                <Text style={{ fontSize: '14px', color: '#1890ff' }}>
                  📱 우측 상단 메뉴 버튼을 눌러 사이드바를 열고 닫을 수 있습니다
                </Text>
              </div>
            )}
            <Tabs 
              defaultActiveKey="dogs" 
              style={{ marginBottom: '24px' }}
              size={isClient && isMobile ? 'small' : 'middle'}
              tabPosition={isClient && isMobile ? 'top' : 'top'}
              items={[
                {
                  key: 'dogs',
                  label: (
                    <span style={{ 
                      fontSize: isClient && isMobile ? '14px' : '16px',
                      padding: isClient && isMobile ? '8px 0' : '12px 0'
                    }}>
                      강아지 관리
                    </span>
                  ),
                  children: (
                    <div style={{ 
                      padding: isClient && isMobile ? '16px 0' : '24px 0'
                    }}>
                      <DogManager
                        dogs={dogs}
                        selectedDogId={selectedDogId}
                        onDogSelect={handleDogSelect}
                        onDogAdd={handleDogAdd}
                        onDogEdit={handleDogEdit}
                        onDogDelete={handleDogDelete}
                      />
                    </div>
                  )
                },
                {
                  key: 'kakao',
                  label: (
                    <span style={{ 
                      fontSize: isClient && isMobile ? '14px' : '16px',
                      padding: isClient && isMobile ? '8px 0' : '12px 0'
                    }}>
                      카카오톡 연동
                    </span>
                  ),
                  children: (
                    <div style={{ 
                      padding: isClient && isMobile ? '16px 0' : '24px 0'
                    }}>
                      <KakaoIntegration
                        selectedDogId={selectedDogId}
                        dogs={dogs}
                        kakaoPhotos={kakaoPhotos}
                        onPhotoProcess={handleKakaoPhotoProcess}
                        onPhotoDelete={handleKakaoPhotoDelete}
                      />
                    </div>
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

  // Sidebar props 로깅
  useEffect(() => {
    console.log('Rendering Sidebar with props:', { 
      collapsed: sidebarCollapsed, 
      selectedMenu, 
      hasSelectedDog: !!selectedDogId,
      isMobile,
      isClient
    });
  }, [sidebarCollapsed, selectedMenu, selectedDogId, isMobile, isClient]);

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
          padding: isClient && isMobile ? '0 16px' : '0 24px', 
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: isClient && isMobile ? '56px' : '64px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <HeartOutlined style={{ 
              fontSize: isClient && isMobile ? '20px' : '24px', 
              color: '#ff4d4f', 
              marginRight: isClient && isMobile ? '8px' : '12px' 
            }} />
            <Title level={3} style={{ 
              margin: 0, 
              color: '#1890ff',
              fontSize: isClient && isMobile ? '16px' : '20px',
              lineHeight: isClient && isMobile ? '56px' : '64px'
            }}>
              {selectedMenu === 'home' && `🐕 ${getSelectedDog()?.name || '강아지'} 일기장 🐕`}
              {selectedMenu === 'calendar' && '📅 달력 보기'}
              {selectedMenu === 'photos' && '📸 사진 갤러리'}
              {selectedMenu === 'favorites' && '⭐ 즐겨찾기'}
              {selectedMenu === 'stats' && '📊 통계'}
              {selectedMenu === 'settings' && '⚙️ 설정'}
            </Title>
          </div>
          
          {/* 우측 상단 메뉴 버튼 */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Button
              type="primary"
              icon={<MenuOutlined />}
              onClick={() => {
                console.log('Menu button clicked, current collapsed:', sidebarCollapsed);
                const newCollapsedState = !sidebarCollapsed;
                console.log('Setting sidebar collapsed to:', newCollapsedState);
                setSidebarCollapsed(newCollapsedState);
              }}
              style={{
                borderRadius: isClient && isMobile ? '8px' : '12px',
                height: isClient && isMobile ? '36px' : '40px',
                fontSize: isClient && isMobile ? '12px' : '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: isClient && isMobile ? '36px' : '40px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                border: 'none'
              }}
              title={sidebarCollapsed ? "메뉴 열기" : "메뉴 닫기"}
            >
              {!isClient || !isMobile ? (sidebarCollapsed ? '열기' : '닫기') : ''}
            </Button>
          </div>
        </Header>

        <Content style={{ 
          padding: isClient && isMobile ? '16px' : '24px', 
          background: '#f5f5f5', 
          minHeight: 'calc(100vh - 64px)' 
        }}>
          <div style={{ 
            maxWidth: '1400px', 
            margin: '0 auto',
            padding: isClient && isMobile ? '0' : '0 16px'
          }}>
            {renderContent()}
          </div>
        </Content>

        <Footer style={{ 
          textAlign: 'center', 
          background: '#fff',
          padding: isClient && isMobile ? '16px' : '24px',
          fontSize: isClient && isMobile ? '12px' : '14px'
        }}>
          🐶 강아지 일기장 ©2025 Created with Cong 
        </Footer>
      </Layout>
    </Layout>
  );
}
