export enum Tab {
  HOME = 'home',
  REQUEST = 'request',
  PRODUCTS = 'products',
  CONTACT = 'contact',
  ENTERPRISE = 'enterprise',
  ABOUT = 'about'
}

export enum RequestStatus {
  NEW = 'NEW',
  CONTACTED = 'CONTACTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  ARCHIVED = 'ARCHIVED'
}

export enum Category {
  SOFAS = 'Sofas',
  CHAIRS = 'Chairs',
  BEDS = 'Beds',
  DINING = 'Dining',
  STOOLS = 'Stools',
  OTHER = 'Other'
}

export interface BeforeAfterSet {
  id: string;
  label: string;
  beforeUrl: string;
  afterUrl: string;
  encouragement?: string;
}

export interface FurnitureRequest {
  id: string;
  timestamp: number;
  name: string;
  whatsapp: string;
  callNumber: string;
  location?: string;
  furnitureType: string;
  description: string;
  voiceRecording?: string; // Base64 encoded audio
  photoUrls: string[];
  status: RequestStatus;
  emailStatus?: 'SENT' | 'FAILED' | 'PENDING';
  // Enterprise specific fields
  isEnterprise?: boolean;
  companyName?: string;
  contactPerson?: string;
  quantity?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price?: string;
  description: string;
  imageUrls: string[];
}

export interface AppSettings {
  whatsappNumber: string;
  callNumber: string;
  adminPassword: string;
  businessLocation: string;
}