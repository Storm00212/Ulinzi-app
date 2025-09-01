export enum View {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  MAP = 'MAP',
  RIGHTS = 'RIGHTS',
  GUARDIAN = 'GUARDIAN',
  CONTACTS = 'CONTACTS',
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

export interface SafetyHotspot {
  id: number;
  county: string;
  town: string;
  riskLevel: 1 | 2 | 3 | 4 | 5; // 1: Low, 5: High
  description: string;
  lat: number; // For simulation, 0-100
  lng: number; // For simulation, 0-100
}

export interface RightsArticle {
  id: string;
  title: string;
  content: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
}
