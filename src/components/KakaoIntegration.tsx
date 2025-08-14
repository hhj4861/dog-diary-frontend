'use client';

import React, { useState, useEffect } from 'react';
import { Card, List, Image, Button, Typography, Tag, Space, message, Progress, Empty, Spin } from 'antd';
import { CameraOutlined, SyncOutlined, CheckCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { KakaoPhoto, Dog } from '../types/dog';

const { Title, Text } = Typography;

interface KakaoIntegrationProps {
  selectedDogId: string;
  dogs: Dog[];
  kakaoPhotos: KakaoPhoto[];
  onPhotoProcess: (photoId: string) => void;
  onPhotoDelete: (photoId: string) => void;
}

const KakaoIntegration: React.FC<KakaoIntegrationProps> = ({
  selectedDogId,
  dogs,
  kakaoPhotos,
  onPhotoProcess,
  onPhotoDelete
}) => {
  const [processingPhotos, setProcessingPhotos] = useState<Set<string>>(new Set());
  const [lastSyncTime, setLastSyncTime] = useState<Date>(new Date());

  const selectedDog = dogs.find(dog => dog.id === selectedDogId);
  const dogPhotos = kakaoPhotos.filter(photo => photo.dogId === selectedDogId);

  // 카카오톡 채널에서 새 사진 동기화 (시뮬레이션)
  const syncKakaoPhotos = async () => {
    if (!selectedDog) {
      message.error('강아지를 선택해주세요.');
      return;
    }

    message.loading('카카오톡 채널에서 사진을 동기화하고 있습니다...', 0);
    
    // 시뮬레이션: 실제로는 카카오톡 API를 호출
    setTimeout(() => {
      message.destroy();
      message.success('새로운 사진이 동기화되었습니다!');
      setLastSyncTime(new Date());
    }, 2000);
  };

  // AI 분석 처리 (MCP 서버로 전송)
  const processPhotoWithAI = async (photoId: string) => {
    if (!selectedDog) return;

    setProcessingPhotos(prev => new Set(prev).add(photoId));
    message.loading('AI가 사진을 분석하고 일기를 생성하고 있습니다...', 0);

    try {
      // MCP 서버로 사진 전송 및 AI 분석 요청
      const response = await fetch('/api/process-photo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          photoId,
          dogId: selectedDogId,
          dogName: selectedDog.name,
          dogBreed: selectedDog.breed
        }),
      });

      if (response.ok) {
        const result = await response.json();
        message.destroy();
        message.success('AI가 일기를 생성했습니다!');
        onPhotoProcess(photoId);
      } else {
        throw new Error('AI 분석에 실패했습니다.');
      }
    } catch (error) {
      message.destroy();
      message.error('AI 분석 중 오류가 발생했습니다.');
      console.error('AI processing error:', error);
    } finally {
      setProcessingPhotos(prev => {
        const newSet = new Set(prev);
        newSet.delete(photoId);
        return newSet;
      });
    }
  };

  // 일괄 처리
  const processAllPhotos = async () => {
    const unprocessedPhotos = dogPhotos.filter(photo => !photo.processed);
    
    if (unprocessedPhotos.length === 0) {
      message.info('처리할 사진이 없습니다.');
      return;
    }

    message.info(`${unprocessedPhotos.length}개의 사진을 일괄 처리합니다.`);
    
    for (const photo of unprocessedPhotos) {
      await processPhotoWithAI(photo.id);
      // API 호출 간격 조절
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  };

  const getStatusIcon = (photo: KakaoPhoto) => {
    if (processingPhotos.has(photo.id)) {
      return <SyncOutlined spin style={{ color: '#1890ff' }} />;
    }
    if (photo.processed) {
      return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
    }
    return <ExclamationCircleOutlined style={{ color: '#faad14' }} />;
  };

  const getStatusText = (photo: KakaoPhoto) => {
    if (processingPhotos.has(photo.id)) {
      return 'AI 분석 중...';
    }
    if (photo.processed) {
      return '처리 완료';
    }
    return '대기 중';
  };

  const getStatusColor = (photo: KakaoPhoto) => {
    if (processingPhotos.has(photo.id)) {
      return 'processing';
    }
    if (photo.processed) {
      return 'success';
    }
    return 'warning';
  };

  return (
    <div>
      <Card style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <Title level={4} style={{ margin: 0 }}>카카오톡 연동</Title>
            <Text type="secondary">
              마지막 동기화: {lastSyncTime.toLocaleString()}
            </Text>
          </div>
          <Space>
            <Button 
              icon={<SyncOutlined />} 
              onClick={syncKakaoPhotos}
              loading={false}
            >
              동기화
            </Button>
            <Button 
              type="primary" 
              icon={<CameraOutlined />} 
              onClick={processAllPhotos}
              disabled={dogPhotos.filter(p => !p.processed).length === 0}
            >
              일괄 처리
            </Button>
          </Space>
        </div>

        {!selectedDog ? (
          <Empty description="강아지를 선택해주세요" />
        ) : dogPhotos.length === 0 ? (
          <Empty description="카카오톡에서 업로드된 사진이 없습니다" />
        ) : (
          <List
            grid={{ gutter: 16, xs: 1, sm: 2, md: 3, lg: 4, xl: 4, xxl: 6 }}
            dataSource={dogPhotos}
            renderItem={(photo) => (
              <List.Item>
                <Card
                  hoverable
                  cover={
                    <div style={{ position: 'relative' }}>
                      <Image
                        alt="카카오톡 사진"
                        src={photo.imageUrl}
                        style={{ height: 200, objectFit: 'cover' }}
                        preview={false}
                      />
                      <div style={{
                        position: 'absolute',
                        top: '8px',
                        right: '8px',
                        background: 'rgba(0,0,0,0.7)',
                        borderRadius: '4px',
                        padding: '4px 8px'
                      }}>
                        {getStatusIcon(photo)}
                      </div>
                    </div>
                  }
                  actions={[
                    <Button
                      key="process"
                      type="primary"
                      size="small"
                      onClick={() => processPhotoWithAI(photo.id)}
                      disabled={photo.processed || processingPhotos.has(photo.id)}
                      loading={processingPhotos.has(photo.id)}
                    >
                      {photo.processed ? '완료' : 'AI 분석'}
                    </Button>,
                    <Button
                      key="delete"
                      type="text"
                      size="small"
                      danger
                      onClick={() => onPhotoDelete(photo.id)}
                    >
                      삭제
                    </Button>
                  ]}
                >
                  <Card.Meta
                    title={
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text strong>카카오톡 사진</Text>
                        <Tag color={getStatusColor(photo)}>
                          {getStatusText(photo)}
                        </Tag>
                      </div>
                    }
                    description={
                      <div>
                        <Text type="secondary" style={{ fontSize: '12px' }}>
                          업로드: {new Date(photo.uploadedAt).toLocaleString()}
                        </Text>
                        {photo.aiAnalysis && (
                          <div style={{ marginTop: '8px' }}>
                            <div style={{ marginBottom: '4px' }}>
                              <Text strong>AI 분석 결과:</Text>
                            </div>
                            <div style={{ marginBottom: '4px' }}>
                              <Tag color="green">{photo.aiAnalysis.mood}</Tag>
                            </div>
                            <div>
                              {photo.aiAnalysis.activities.map((activity, index) => (
                                <Tag key={index} color="blue" style={{ marginBottom: '4px' }}>
                                  {activity}
                                </Tag>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    }
                  />
                </Card>
              </List.Item>
            )}
          />
        )}
      </Card>

      {processingPhotos.size > 0 && (
        <Card style={{ marginBottom: '16px' }}>
          <Title level={5}>처리 진행 상황</Title>
          <Progress 
            percent={Math.round((dogPhotos.filter(p => p.processed).length / dogPhotos.length) * 100)} 
            status="active"
            format={(percent) => `${dogPhotos.filter(p => p.processed).length}/${dogPhotos.length} 완료`}
          />
        </Card>
      )}
    </div>
  );
};

export default KakaoIntegration; 