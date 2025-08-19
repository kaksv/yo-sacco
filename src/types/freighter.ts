declare global {
    interface Window {
      freighterApi: {
        isConnected(): Promise<boolean>;
        isAllowed(): Promise<boolean>;
        getAddress(): Promise<{ address: string }>;
        signTransaction(xdr: string, network?: string): Promise<any>;
        getNetwork(): Promise<string>;
      };
    }
  }
  
  export {};