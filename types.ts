export interface User {
  id: string;
  name: string;
  stamps: number;
  maxStamps: number;
  history: StampEvent[];
}

export interface StampEvent {
  id: string;
  timestamp: number;
  type: 'add' | 'redeem';
  amount: number;
}

export enum AppRole {
  NONE = 'NONE',
  MEMBER = 'MEMBER',
  ADMIN = 'ADMIN'
}
