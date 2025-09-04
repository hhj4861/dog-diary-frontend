export interface Dog {
  id: string;
  name: string;
  breed: string;
  birthDate: string;
  ownerName: string;
  profileImage?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DiaryEntry {
  id: string;
  dogId: string;
  date: string;
  title: string;
  content: string;
  mood: string;
  activities: string[];
  photo?: string;
  aiGenerated: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PhotoItem {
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
}

export interface KakaoPhoto {
  id: string;
  dogId: string;
  imageUrl: string;
  uploadedAt: Date;
  processed: boolean;
  aiAnalysis?: {
    mood: string;
    activities: string[];
    description: string;
  };
}

export interface MCPResponse {
  success: boolean;
  diary?: {
    title: string;
    content: string;
    mood: string;
    activities: string[];
  };
  error?: string;
}

// Google Drive 업로드 관련 타입
export interface ImageUploadRequest {
  dogId: string;
  analyze: boolean;
  files: File[];
  items: ImageItem[];
}

export interface ImageItem {
  clientFilename: string;
  caption: string;
  tags: string[];
  takenAt: string; // ISO 8601 형식
}

export interface ImageUploadResponse {
  success: boolean;
  message: string;
  uploadedImages?: string[];
  error?: string;
} 