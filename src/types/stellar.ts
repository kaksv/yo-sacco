export interface SavingsGoal {
    id: number;
    owner: string;
    name: string;
    description: string;
    targetAmount: number;
    currentAmount: number;
    deadline: number;
    createdAt: number;
    isActive: boolean;
    progress: number;
    daysRemaining: number;
    status: 'active' | 'completed' | 'expired' | 'claimed';
  }
  
  export interface GroupSavings {
    id: number;
    name: string;
    description: string;
    targetAmount: number;
    currentAmount: number;
    deadline: number;
    createdAt: number;
    members: { [address: string]: number };
    isActive: boolean;
    progress: number;
    daysRemaining: number;
    memberCount: number;
    userContribution?: number;
    userShare?: number;
    status: 'active' | 'completed' | 'expired' | 'claimed';
  }
  
  export interface WalletState {
    isConnected: boolean;
    address: string;
    balance: number;
  }
  
  export interface ContractResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
  }