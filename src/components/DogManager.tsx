'use client';

import React, { useState } from 'react';
import { Card, Button, Modal, Form, Input, DatePicker, Upload, Avatar, List, Typography, Tag, message, Space, Divider } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, CameraOutlined, UserOutlined } from '@ant-design/icons';
import type { UploadFile } from 'antd';
import dayjs from 'dayjs';
import { Dog } from '../types/dog';

const { Title, Text } = Typography;
const { TextArea } = Input;

interface DogManagerProps {
  dogs: Dog[];
  selectedDogId: string;
  onDogSelect: (dogId: string) => void;
  onDogAdd: (dog: Omit<Dog, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onDogEdit: (dog: Dog) => void;
  onDogDelete: (dogId: string) => void;
}

const DogManager: React.FC<DogManagerProps> = ({
  dogs,
  selectedDogId,
  onDogSelect,
  onDogAdd,
  onDogEdit,
  onDogDelete
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingDog, setEditingDog] = useState<Dog | null>(null);
  const [form] = Form.useForm();

  const handleAddDog = () => {
    setEditingDog(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditDog = (dog: Dog) => {
    setEditingDog(dog);
    form.setFieldsValue({
      name: dog.name,
      breed: dog.breed,
      birthDate: dayjs(dog.birthDate),
      ownerName: dog.ownerName,
      description: dog.description
    });
    setIsModalVisible(true);
  };

  const handleDeleteDog = (dogId: string) => {
    if (dogs.length === 1) {
      message.error('최소 한 마리의 강아지는 있어야 합니다.');
      return;
    }
    onDogDelete(dogId);
    message.success('강아지가 삭제되었습니다.');
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      const dogData = {
        name: values.name,
        breed: values.breed,
        birthDate: values.birthDate.format('YYYY-MM-DD'),
        ownerName: values.ownerName,
        description: values.description
      };

      if (editingDog) {
        onDogEdit({
          ...editingDog,
          ...dogData,
          updatedAt: new Date()
        });
        message.success('강아지 정보가 수정되었습니다.');
      } else {
        onDogAdd(dogData);
        message.success('새 강아지가 추가되었습니다.');
      }

      setIsModalVisible(false);
      form.resetFields();
    });
  };

  const getSelectedDog = () => dogs.find(dog => dog.id === selectedDogId);

  return (
    <div>
      <Card style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <Title level={4} style={{ margin: 0 }}>강아지 관리</Title>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={handleAddDog}
            size="small"
          >
            강아지 추가
          </Button>
        </div>

        <List
          grid={{ gutter: 16, xs: 1, sm: 2, md: 3, lg: 4, xl: 4, xxl: 6 }}
          dataSource={dogs}
          renderItem={(dog) => (
            <List.Item>
              <Card
                hoverable
                style={{
                  border: dog.id === selectedDogId ? '2px solid #1890ff' : '1px solid #f0f0f0',
                  cursor: 'pointer'
                }}
                onClick={() => onDogSelect(dog.id)}
                actions={[
                  <EditOutlined key="edit" onClick={(e) => {
                    e.stopPropagation();
                    handleEditDog(dog);
                  }} />,
                  <DeleteOutlined key="delete" onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteDog(dog.id);
                  }} />
                ]}
              >
                <Card.Meta
                  avatar={
                    <Avatar 
                      size={48} 
                      src={dog.profileImage}
                      icon={<UserOutlined />}
                      style={{ backgroundColor: '#1890ff' }}
                    />
                  }
                  title={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text strong>{dog.name}</Text>
                      {dog.id === selectedDogId && (
                        <Tag color="blue" size="small">선택됨</Tag>
                      )}
                    </div>
                  }
                  description={
                    <div>
                      <div style={{ marginBottom: '4px' }}>
                        <Text type="secondary">{dog.breed}</Text>
                      </div>
                      <div style={{ marginBottom: '4px' }}>
                        <Text type="secondary">주인: {dog.ownerName}</Text>
                      </div>
                      {dog.description && (
                        <div style={{ marginTop: '8px' }}>
                          <Text style={{ fontSize: '12px' }}>{dog.description}</Text>
                        </div>
                      )}
                    </div>
                  }
                />
              </Card>
            </List.Item>
          )}
        />
      </Card>

      {getSelectedDog() && (
        <Card style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Avatar 
              size={64} 
              src={getSelectedDog()?.profileImage}
              icon={<UserOutlined />}
              style={{ backgroundColor: '#1890ff' }}
            />
            <div>
              <Title level={3} style={{ margin: 0 }}>{getSelectedDog()?.name}</Title>
              <Text type="secondary">{getSelectedDog()?.breed} • {getSelectedDog()?.ownerName}의 강아지</Text>
              {getSelectedDog()?.description && (
                <div style={{ marginTop: '8px' }}>
                  <Text>{getSelectedDog()?.description}</Text>
                </div>
              )}
            </div>
          </div>
        </Card>
      )}

      <Modal
        title={editingDog ? '강아지 정보 수정' : '새 강아지 추가'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
        okText="저장"
        cancelText="취소"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="강아지 이름"
            rules={[{ required: true, message: '강아지 이름을 입력해주세요!' }]}
          >
            <Input placeholder="예: 루시, 맥스, 코코" />
          </Form.Item>
          
          <Form.Item
            name="breed"
            label="품종"
            rules={[{ required: true, message: '품종을 입력해주세요!' }]}
          >
            <Input placeholder="예: 골든 리트리버, 퍼그, 치와와" />
          </Form.Item>
          
          <Form.Item
            name="birthDate"
            label="생년월일"
            rules={[{ required: true, message: '생년월일을 선택해주세요!' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          
          <Form.Item
            name="ownerName"
            label="주인 이름"
            rules={[{ required: true, message: '주인 이름을 입력해주세요!' }]}
          >
            <Input placeholder="예: 김철수" />
          </Form.Item>
          
          <Form.Item
            name="description"
            label="특징/설명"
          >
            <TextArea rows={3} placeholder="강아지의 특징이나 특별한 점을 적어주세요..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DogManager; 