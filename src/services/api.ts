import type { Order, Truck } from '../types/index.js';

// Mock data store
let orders: Order[] = [
  {
    id: '1',
    item: 'Steel Beams',
    quantity: 100,
    timeWindow: '2025-10-16 14:00',
    status: 'in_transit',
    createdAt: new Date('2025-10-16T10:00:00'),
    buyerName: 'Construction Co.',
    deliveryAddress: '123 Build Street, Downtown',
    driverId: 'driver1',
    driverName: 'John Smith',
    currentLocation: { lat: 37.7849, lng: -122.4094 }
  },
  {
    id: '2',
    item: 'Concrete Mix',
    quantity: 50,
    timeWindow: '2025-10-16 16:00',
    status: 'preparing',
    createdAt: new Date('2025-10-16T11:00:00'),
    buyerName: 'Metro Builders',
    deliveryAddress: '456 Construction Ave',
  }
];

let trucks: Truck[] = [
  {
    id: 'truck1',
    driverName: 'John Smith',
    licensePlate: 'ABC-1234',
    location: { lat: 37.7849, lng: -122.4094 },
    available: false,
    currentLoad: 100,
    maxLoad: 200
  },
  {
    id: 'truck2',
    driverName: 'Jane Doe',
    licensePlate: 'XYZ-5678',
    location: { lat: 37.7749, lng: -122.4194 },
    available: true,
    currentLoad: 0,
    maxLoad: 200
  }
];

// Factory location (San Francisco)
export const FACTORY_LOCATION = {
  lat: 37.7749,
  lng: -122.4194
};

// Orders API
export const ordersService = {
  getAll: (): Order[] => {
    return [...orders];
  },

  getById: (id: string): Order | undefined => {
    return orders.find(o => o.id === id);
  },

  create: (order: Omit<Order, 'id' | 'status' | 'createdAt'>): Order => {
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date()
    };
    orders = [...orders, newOrder];
    
    // Auto-assign truck after a delay (simulating backend logic)
    setTimeout(() => {
      assignTruckToOrder(newOrder.id);
    }, 2000);
    
    return newOrder;
  },

  updateStatus: (id: string, status: Order['status']): Order | undefined => {
    const order = orders.find(o => o.id === id);
    if (order) {
      order.status = status;
      orders = [...orders];
    }
    return order;
  }
};

// Trucks API
export const trucksService = {
  getAll: (): Truck[] => {
    return [...trucks];
  },

  getAvailable: (): Truck[] => {
    return trucks.filter(t => t.available);
  }
};

// Assign truck to order (mock matching logic)
const assignTruckToOrder = (orderId: string) => {
  const order = orders.find(o => o.id === orderId);
  const availableTruck = trucks.find(t => t.available && t.currentLoad + (order?.quantity || 0) <= t.maxLoad);
  
  if (order && availableTruck) {
    order.driverId = availableTruck.id;
    order.driverName = availableTruck.driverName;
    order.status = 'preparing';
    order.currentLocation = { ...availableTruck.location };
    
    availableTruck.available = false;
    availableTruck.currentLoad += order.quantity;
    
    orders = [...orders];
    trucks = [...trucks];
    
    // Simulate transit after preparation
    setTimeout(() => {
      if (order) {
        order.status = 'in_transit';
        orders = [...orders];
      }
    }, 3000);
  }
};

// Update truck location (for live tracking simulation)
export const updateTruckLocation = (orderId: string, location: { lat: number; lng: number }) => {
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.currentLocation = location;
    orders = [...orders];
  }
};
