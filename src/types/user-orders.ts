export type UserOrder = {
    id: string;
    orderDate: Date | string;
    status: 'pending' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';
    items: {
        product: {
            name: string;
        };
        quantity: number;
    }[];
    address: {
        firstName: string;
        lastName: string;
        street: string;
        city: string;
    };
    total: string;
    paymentType: string;
    isPaid: boolean;
};

export type GetUserOrdersResult =
    | {
          success: true;
          orders: UserOrder[];
          hasMore: boolean;
      }
    | {
          success: false;
          orders: UserOrder[];
          hasMore: false;
          error: string;
      };
