'use client';

import React, { useState } from 'react';
import { Card, Upload, Image, Button, Typography, List, Tag, Modal, message, Space, Empty } from 'antd';
import { 
  UploadOutlined, 
  CameraOutlined, 
  DeleteOutlined, 
  EyeOutlined,
  HeartOutlined,
  DownloadOutlined
} from '@ant-design/icons';
import type { UploadFile, UploadProps } from 'antd';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { Dragger } = Upload;

interface PhotoItem {
  id: string;
  dogId: string;
  url: string;
  name: string;
  description?: string;
  date: string;
  tags: string[];
  isFavorite: boolean;
  source: 'manual' | 'kakao' | 'auto';
  createdAt: Date;
  diaryEntryId?: string;
}

interface PhotoGalleryProps {
  photos: PhotoItem[];
  onPhotoUpload: (file: File) => void;
  onPhotoDelete: (id: string) => void;
  onPhotoFavorite: (id: string) => void;
  onPhotoEdit: (photo: PhotoItem) => void;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  photos,
  onPhotoUpload,
  onPhotoDelete,
  onPhotoFavorite,
  onPhotoEdit
}) => {
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [previewTitle, setPreviewTitle] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editForm, setEditForm] = useState<Partial<PhotoItem>>({});

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj!);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewVisible(true);
    setPreviewTitle(file.name || file.url!.substring(file.url!.lastIndexOf('/') + 1));
  };

  const getBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });

  const uploadProps: UploadProps = {
    name: 'file',
    multiple: true,
    action: 'https://run.mocky.io/v3/435e224c-44fb-4773-9faf-380c5e6a2188',
    onChange(info) {
      const { status } = info.file;
      if (status === 'done') {
        message.success(`${info.file.name} 파일이 성공적으로 업로드되었습니다.`);
        if (info.file.originFileObj) {
          onPhotoUpload(info.file.originFileObj);
        }
      } else if (status === 'error') {
        message.error(`${info.file.name} 파일 업로드에 실패했습니다.`);
      }
    },
    onDrop(e) {
      console.log('Dropped files', e.dataTransfer.files);
    },
  };

  const handlePhotoClick = (photo: PhotoItem) => {
    setSelectedPhoto(photo);
    setEditForm({
      name: photo.name,
      description: photo.description,
      tags: photo.tags
    });
    setIsEditModalVisible(true);
  };

  const handleEditSave = () => {
    if (selectedPhoto) {
      const updatedPhoto: PhotoItem = {
        ...selectedPhoto,
        ...editForm,
        // 필수 속성들이 누락되지 않도록 보장
        dogId: selectedPhoto.dogId,
        source: selectedPhoto.source,
        createdAt: selectedPhoto.createdAt
      };
      onPhotoEdit(updatedPhoto);
      setIsEditModalVisible(false);
      message.success('사진 정보가 수정되었습니다.');
    }
  };

  const handleDownload = (photo: PhotoItem) => {
    const link = document.createElement('a');
    link.href = photo.url;
    link.download = photo.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    message.success('다운로드가 시작되었습니다.');
  };

  const renderPhotoCard = (photo: PhotoItem) => (
    <Card
      hoverable
      cover={
        <div style={{ position: 'relative' }}>
          <Image
            alt={photo.name}
            src={photo.url}
            style={{ height: 200, objectFit: 'cover' }}
            preview={false}
            onClick={() => handlePhotoClick(photo)}
          />
          <div style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            display: 'flex',
            gap: '4px'
          }}>
            <Button
              type="text"
              size="small"
              icon={<HeartOutlined />}
              style={{
                color: photo.isFavorite ? '#ff4d4f' : '#fff',
                background: 'rgba(0,0,0,0.5)',
                border: 'none'
              }}
              onClick={(e) => {
                e.stopPropagation();
                onPhotoFavorite(photo.id);
              }}
            />
            <Button
              type="text"
              size="small"
              icon={<DeleteOutlined />}
              style={{
                color: '#fff',
                background: 'rgba(0,0,0,0.5)',
                border: 'none'
              }}
              onClick={(e) => {
                e.stopPropagation();
                onPhotoDelete(photo.id);
              }}
            />
          </div>
        </div>
      }
      actions={[
        <EyeOutlined key="view" onClick={() => handlePhotoClick(photo)} />,
        <DownloadOutlined key="download" onClick={() => handleDownload(photo)} />,
        <HeartOutlined 
          key="favorite" 
          style={{ color: photo.isFavorite ? '#ff4d4f' : undefined }}
          onClick={() => onPhotoFavorite(photo.id)}
        />
      ]}
    >
      <Card.Meta
        title={
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center' 
          }}>
            <Text strong style={{ fontSize: '14px' }}>{photo.name}</Text>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              {dayjs(photo.date).format('MM/DD')}
            </Text>
          </div>
        }
        description={
          <div>
            {photo.description && (
              <Text style={{ fontSize: '12px', color: '#666' }}>
                {photo.description}
              </Text>
            )}
            <div style={{ marginTop: '8px' }}>
              {photo.tags.map((tag, index) => (
                <Tag key={index} color="blue" style={{ marginBottom: '4px' }}>
                  {tag}
                </Tag>
              ))}
            </div>
          </div>
        }
      />
    </Card>
  );

  return (
    <div>
      <Card style={{ marginBottom: '24px' }}>
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <CameraOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
          <Title level={3}>사진 갤러리</Title>
          <Text type="secondary">우리 강아지의 소중한 순간들을 사진으로 기록하세요</Text>
        </div>
        
        <Dragger {...uploadProps} style={{ marginTop: '20px' }}>
          <p className="ant-upload-drag-icon">
            <UploadOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
          </p>
          <p className="ant-upload-text">클릭하거나 파일을 여기로 드래그하여 업로드하세요</p>
          <p className="ant-upload-hint">
            PNG, JPG, GIF 파일을 지원합니다. 최대 10MB까지 업로드 가능합니다.
          </p>
        </Dragger>
      </Card>

      {photos.length > 0 ? (
        <List
          grid={{ gutter: 16, xs: 1, sm: 2, md: 3, lg: 4, xl: 4, xxl: 6 }}
          dataSource={photos}
          renderItem={(photo) => (
            <List.Item>
              {renderPhotoCard(photo)}
            </List.Item>
          )}
        />
      ) : (
        <Empty
          description="아직 업로드된 사진이 없습니다"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      )}

      <Modal
        title="사진 상세보기"
        open={isEditModalVisible}
        onOk={handleEditSave}
        onCancel={() => setIsEditModalVisible(false)}
        okText="저장"
        cancelText="취소"
        width={600}
      >
        {selectedPhoto && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <Image
                width={300}
                src={selectedPhoto.url}
                alt={selectedPhoto.name}
                style={{ borderRadius: '8px' }}
              />
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <Text strong>파일명:</Text>
              <br />
              <input
                type="text"
                value={editForm.name || ''}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  marginTop: '4px'
                }}
              />
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <Text strong>설명:</Text>
              <br />
              <textarea
                value={editForm.description || ''}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                rows={3}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  marginTop: '4px',
                  resize: 'vertical'
                }}
              />
            </div>
            
            <div>
              <Text strong>태그:</Text>
              <br />
              <input
                type="text"
                value={editForm.tags?.join(', ') || ''}
                onChange={(e) => setEditForm({ 
                  ...editForm, 
                  tags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
                })}
                placeholder="쉼표로 구분하여 입력하세요"
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  marginTop: '4px'
                }}
              />
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={previewVisible}
        title={previewTitle}
        footer={null}
        onCancel={() => setPreviewVisible(false)}
      >
        <img alt="preview" style={{ width: '100%' }} src={previewImage} />
      </Modal>
    </div>
  );
};

export default PhotoGallery; 