'use client';

import React, { useState } from 'react';
import { Card, Upload, Image, Button, Typography, List, Tag, Modal, message, Space, Empty, Checkbox, Input, DatePicker, Form } from 'antd';
import { 
  UploadOutlined, 
  CameraOutlined, 
  DeleteOutlined, 
  EyeOutlined,
  HeartOutlined,
  DownloadOutlined,
  CloudUploadOutlined
} from '@ant-design/icons';
import type { UploadFile, UploadProps } from 'antd';
import dayjs from 'dayjs';
import { PhotoItem, ImageUploadRequest, ImageItem, ImageUploadResponse } from '../types/dog';

const { Title, Text } = Typography;
const { Dragger } = Upload;
const { TextArea } = Input;

interface PhotoGalleryProps {
  photos: PhotoItem[];
  onPhotoUpload: (file: File) => void;
  onPhotoDelete: (id: string) => void;
  onPhotoFavorite: (id: string) => void;
  onPhotoEdit: (photo: PhotoItem) => void;
  selectedDogId: string;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  photos,
  onPhotoUpload,
  onPhotoDelete,
  onPhotoFavorite,
  onPhotoEdit,
  selectedDogId
}) => {
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [previewTitle, setPreviewTitle] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editForm, setEditForm] = useState<Partial<PhotoItem>>({});
  
  // Google Drive 업로드 관련 상태
  const [selectedPhotos, setSelectedPhotos] = useState<Set<string>>(new Set());
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [uploadForm] = Form.useForm();
  const [uploading, setUploading] = useState(false);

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
      onPhotoEdit({
        ...selectedPhoto,
        ...editForm
      });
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

  // 사진 선택/해제 처리
  const handlePhotoSelect = (photoId: string, checked: boolean) => {
    const newSelected = new Set(selectedPhotos);
    if (checked) {
      newSelected.add(photoId);
    } else {
      newSelected.delete(photoId);
    }
    setSelectedPhotos(newSelected);
  };

  // Google Drive 업로드 처리
  const handleGoogleDriveUpload = async () => {
    if (selectedPhotos.size === 0) {
      message.error('업로드할 사진을 선택해주세요.');
      return;
    }

    try {
      setUploading(true);
      
      // 선택된 사진들의 정보 수집
      const selectedPhotoItems = photos.filter(photo => selectedPhotos.has(photo.id));
      const files = selectedPhotoItems.map(photo => {
        // URL을 File 객체로 변환 (실제 구현에서는 원본 파일이 필요)
        return new File([photo.url], photo.name, { type: 'image/jpeg' });
      });

      const formData = new FormData();
      formData.append('dogId', selectedDogId);
      formData.append('analyze', 'true');
      
      // 파일들 추가
      files.forEach(file => {
        formData.append('files', file);
      });

      // 이미지 정보들 추가
      const items: ImageItem[] = selectedPhotoItems.map(photo => ({
        clientFilename: photo.name,
        caption: photo.description || '',
        tags: photo.tags,
        takenAt: photo.date
      }));
      
      formData.append('items', JSON.stringify(items));

      const response = await fetch('http://localhost:8085/api/v1/google/drive/upload-images', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        const result: ImageUploadResponse = await response.json();
        if (result.success) {
          message.success('사진이 Google Drive에 성공적으로 업로드되었습니다!');
          setIsUploadModalVisible(false);
          setSelectedPhotos(new Set());
          uploadForm.resetFields();
        } else {
          throw new Error(result.error || '업로드에 실패했습니다.');
        }
      } else {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Google Drive upload error:', error);
      message.error('Google Drive 업로드 중 오류가 발생했습니다.');
    } finally {
      setUploading(false);
    }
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
            left: '8px',
            zIndex: 1
          }}>
            <Checkbox
              checked={selectedPhotos.has(photo.id)}
              onChange={(e) => handlePhotoSelect(photo.id, e.target.checked)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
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
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '20px' }}>
          <Dragger {...uploadProps} style={{ flex: 1, maxWidth: '400px' }}>
            <p className="ant-upload-drag-icon">
              <UploadOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
            </p>
            <p className="ant-upload-text">클릭하거나 파일을 여기로 드래그하여 업로드하세요</p>
            <p className="ant-upload-hint">
              PNG, JPG, GIF 파일을 지원합니다. 최대 10MB까지 업로드 가능합니다.
            </p>
          </Dragger>
          
          <Button
            type="primary"
            icon={<CloudUploadOutlined />}
            size="large"
            onClick={() => setIsUploadModalVisible(true)}
            disabled={selectedPhotos.size === 0}
            style={{ height: '120px', width: '120px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
          >
            <div>Google Drive</div>
            <div>업로드</div>
            <div style={{ fontSize: '12px', marginTop: '4px' }}>
              {selectedPhotos.size}장 선택됨
            </div>
          </Button>
        </div>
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

      {/* 사진 편집 모달 */}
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

      {/* Google Drive 업로드 모달 */}
      <Modal
        title="Google Drive 업로드"
        open={isUploadModalVisible}
        onOk={handleGoogleDriveUpload}
        onCancel={() => setIsUploadModalVisible(false)}
        okText="업로드"
        cancelText="취소"
        width={600}
        confirmLoading={uploading}
      >
        <div>
          <Text>선택된 사진 {selectedPhotos.size}장을 Google Drive에 업로드합니다.</Text>
          
          <div style={{ marginTop: '16px' }}>
            <Text strong>선택된 사진들:</Text>
            <div style={{ marginTop: '8px', maxHeight: '200px', overflowY: 'auto' }}>
              {photos.filter(photo => selectedPhotos.has(photo.id)).map(photo => (
                <div key={photo.id} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  padding: '4px 0',
                  borderBottom: '1px solid #f0f0f0'
                }}>
                  <Image
                    width={40}
                    height={40}
                    src={photo.url}
                    alt={photo.name}
                    style={{ borderRadius: '4px', objectFit: 'cover' }}
                  />
                  <div>
                    <Text strong>{photo.name}</Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      {photo.description || '설명 없음'}
                    </Text>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div style={{ marginTop: '16px' }}>
            <Text type="secondary">
              업로드 후 AI 분석을 통해 자동으로 일기가 생성될 수 있습니다.
            </Text>
          </div>
        </div>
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