export type OrderStatus = 'pending' | 'preparing' | 'ready_for_pickup' | 'in_transit' | 'delivered';

export interface Order {
  id: string;
  item: string;
  quantity: number;
  timeWindow: string;
  status: OrderStatus;
  createdAt: Date;
  buyerName: string;
  deliveryAddress: string;
  driverId?: string;
  driverName?: string;
  currentLocation?: {
    lat: number;
    lng: number;
  };
}

export interface Truck {
  id: string;
  driverName: string;
  licensePlate: string;
  location: {
    lat: number;
    lng: number;
  };
  available: boolean;
  currentLoad: number;
  maxLoad: number;
}

export interface DeliveryLocation {
  lat: number;
  lng: number;
  label: string;
  type: 'factory' | 'buyer' | 'truck';
}
