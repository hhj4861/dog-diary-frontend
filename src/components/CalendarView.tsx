'use client';

import React, { useState } from 'react';
import { Calendar, Card, List, Tag, Typography, Badge, Modal, Image, Empty } from 'antd';
import { CalendarOutlined, CameraOutlined, HeartOutlined } from '@ant-design/icons';
import dayjs, { Dayjs } from 'dayjs';
import type { CalendarProps } from 'antd';

const { Text, Title } = Typography;

interface DiaryEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
  activities: string[];
  photo?: string;
  createdAt: Date;
}

interface CalendarViewProps {
  diaryEntries: DiaryEntry[];
  onEditEntry: (entry: DiaryEntry) => void;
  onDeleteEntry: (id: string) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ diaryEntries, onEditEntry, onDeleteEntry }) => {
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedEntries, setSelectedEntries] = useState<DiaryEntry[]>([]);

  const moodColors: { [key: string]: string } = {
    '행복': 'green',
    '편안': 'blue',
    '신남': 'orange',
    '슬픔': 'purple',
    '화남': 'red'
  };

  const getListData = (value: Dayjs) => {
    const dateStr = value.format('YYYY-MM-DD');
    return diaryEntries.filter(entry => entry.date === dateStr);
  };

  const cellRender: CalendarProps<Dayjs>['cellRender'] = (current, info) => {
    if (info.type === 'date') {
      const listData = getListData(current);
      return (
        <div style={{ minHeight: '60px', padding: '4px' }}>
          {listData.map((item, index) => (
            <div key={index} style={{ marginBottom: '2px' }}>
              <Badge
                color={moodColors[item.mood] || 'blue'}
                text={
                  <div style={{ 
                    fontSize: '10px', 
                    color: '#666',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '100%'
                  }}>
                    {item.title}
                  </div>
                }
              />
            </div>
          ))}
        </div>
      );
    }
    
    if (info.type === 'month') {
      const month = current.month();
      const year = current.year();
      const monthEntries = diaryEntries.filter(entry => {
        const entryDate = dayjs(entry.date);
        return entryDate.month() === month && entryDate.year() === year;
      });

      if (monthEntries.length === 0) return null;

      return (
        <div style={{ textAlign: 'center', padding: '8px' }}>
          <div style={{ fontSize: '12px', color: '#1890ff' }}>
            {monthEntries.length}개의 일기
          </div>
        </div>
      );
    }
    
    return null;
  };

  const onSelect = (date: Dayjs) => {
    setSelectedDate(date);
    const entries = getListData(date);
    setSelectedEntries(entries);
    if (entries.length > 0) {
      setIsModalVisible(true);
    }
  };

  const calendarProps: CalendarProps<Dayjs> = {
    fullscreen: true,
    cellRender,
    onSelect,
    headerRender: ({ value, onChange }) => {
      const current = value.month();
      const months = [
        '1월', '2월', '3월', '4월', '5월', '6월',
        '7월', '8월', '9월', '10월', '11월', '12월'
      ];

      const monthOptions = [];
      for (let i = 0; i < 12; i++) {
        monthOptions.push(
          <option key={i} value={i} className={i === current ? 'month-item' : ''}>
            {months[i]}
          </option>
        );
      }

      const year = value.year();
      const month = value.month();
      const options = [];
      for (let i = year - 10; i < year + 10; i += 1) {
        options.push(
          <option key={i} value={i} className={i === year ? 'year-item' : ''}>
            {i}
          </option>
        );
      }

      return (
        <div style={{ padding: '8px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CalendarOutlined style={{ color: '#1890ff' }} />
            <Title level={4} style={{ margin: 0 }}>달력 보기</Title>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <select
              value={year}
              onChange={(e) => {
                const newValue = value.clone().year(Number(e.target.value));
                onChange?.(newValue);
              }}
              style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #d9d9d9' }}
            >
              {options}
            </select>
            <select
              value={month}
              onChange={(e) => {
                const newValue = value.clone().month(Number(e.target.value));
                onChange?.(newValue);
              }}
              style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #d9d9d9' }}
            >
              {monthOptions}
            </select>
          </div>
        </div>
      );
    },
  };

  return (
    <div>
      <Calendar {...calendarProps} />
      
      <Modal
        title={`${selectedDate.format('YYYY년 MM월 DD일')} 일기`}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        width={800}
      >
        {selectedEntries.length > 0 ? (
          <List
            dataSource={selectedEntries}
            renderItem={(entry) => (
              <List.Item
                actions={[
                  <Tag color={moodColors[entry.mood]} key="mood">{entry.mood}</Tag>,
                  <Text type="secondary" key="time">{dayjs(entry.createdAt).format('HH:mm')}</Text>
                ]}
              >
                <List.Item.Meta
                  avatar={
                    entry.photo ? (
                      <Image
                        width={80}
                        height={80}
                        src={entry.photo}
                        alt="일기 사진"
                        style={{ borderRadius: '8px' }}
                      />
                    ) : (
                      <div style={{
                        width: 80,
                        height: 80,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '24px'
                      }}>
                        🐕
                      </div>
                    )
                  }
                  title={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text strong style={{ fontSize: '16px' }}>{entry.title}</Text>
                    </div>
                  }
                  description={
                    <div>
                      <div style={{ marginTop: '8px' }}>
                        <Text>{entry.content}</Text>
                      </div>
                      <div style={{ marginTop: '12px' }}>
                        {entry.activities.map((activity, index) => (
                          <Tag key={index} color="blue" style={{ marginBottom: '4px' }}>
                            {activity}
                          </Tag>
                        ))}
                      </div>
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        ) : (
          <Empty description="이 날짜에는 일기가 없습니다." />
        )}
      </Modal>
    </div>
  );
};

export default CalendarView; 