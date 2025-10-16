import { useState, useEffect } from 'react';
import { MapPin, Truck, Navigation as NavigationIcon, CheckCircle } from 'lucide-react';
import { ordersService, FACTORY_LOCATION } from '../services/api';
import type { Order } from '../types/index.js';

export default function TrackingPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  const loadOrders = () => {
    const allOrders = ordersService.getAll();
    setOrders(allOrders);
    
    // Update selected order if it exists
    if (selectedOrder) {
      const updated = allOrders.find(o => o.id === selectedOrder.id);
      if (updated) {
        setSelectedOrder(updated);
      }
    }
  };

  const activeOrders = orders.filter(o => 
    o.status === 'in_transit' || o.status === 'ready_for_pickup' || o.status === 'preparing'
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <MapPin className="w-8 h-8 mr-3 text-primary-600" />
            Live Tracking
          </h1>
          <p className="mt-2 text-gray-600">Monitor deliveries in real-time</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order List */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Active Deliveries</h2>
            
            {activeOrders.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
                No active deliveries at the moment.
              </div>
            ) : (
              <div className="space-y-3">
                {activeOrders.map((order) => (
                  <div
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className={`bg-white rounded-lg shadow-md p-4 cursor-pointer transition-all hover:shadow-lg ${
                      selectedOrder?.id === order.id ? 'ring-2 ring-primary-600' : ''
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{order.item}</h3>
                        <p className="text-sm text-gray-500">Order #{order.id}</p>
                      </div>
                      {order.status === 'in_transit' ? (
                        <Truck className="w-5 h-5 text-orange-500" />
                      ) : order.status === 'ready_for_pickup' ? (
                        <NavigationIcon className="w-5 h-5 text-purple-500" />
                      ) : (
                        <div className="w-5 h-5 bg-blue-500 rounded-full animate-pulse" />
                      )}
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-sm text-gray-600">
                        <strong>Buyer:</strong> {order.buyerName}
                      </p>
                      {order.driverName && (
                        <p className="text-sm text-gray-600">
                          <strong>Driver:</strong> {order.driverName}
                        </p>
                      )}
                      <div className="mt-2">
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === 'in_transit' 
                            ? 'bg-orange-100 text-orange-800'
                            : order.status === 'ready_for_pickup'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {order.status === 'in_transit' ? 'In Transit' : 
                           order.status === 'ready_for_pickup' ? 'Ready for Pickup' : 'Preparing'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Map/Tracking View */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {selectedOrder ? (
                <div>
                  {/* Map Placeholder */}
                  <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 h-96 flex items-center justify-center">
                    {/* Simulated Map */}
                    <div className="absolute inset-0 p-8">
                      {/* Factory Location */}
                      <div className="absolute top-8 left-8 bg-white rounded-lg shadow-lg p-3 flex items-center">
                        <div className="w-3 h-3 bg-blue-600 rounded-full mr-2"></div>
                        <div>
                          <p className="text-xs text-gray-500">Factory</p>
                          <p className="text-sm font-semibold">Origin</p>
                        </div>
                      </div>

                      {/* Truck Location (if in transit) */}
                      {selectedOrder.status === 'in_transit' && selectedOrder.currentLocation && (
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <div className="relative">
                            <div className="absolute -inset-4 bg-orange-500 rounded-full opacity-20 animate-ping"></div>
                            <div className="relative bg-orange-500 rounded-full p-4">
                              <Truck className="w-8 h-8 text-white" />
                            </div>
                          </div>
                          <div className="mt-2 bg-white rounded-lg shadow-lg p-2 text-center">
                            <p className="text-xs text-gray-500">Current Location</p>
                            <p className="text-sm font-semibold">{selectedOrder.driverName}</p>
                          </div>
                        </div>
                      )}

                      {/* Buyer Location */}
                      <div className="absolute bottom-8 right-8 bg-white rounded-lg shadow-lg p-3 flex items-center">
                        <div className="w-3 h-3 bg-green-600 rounded-full mr-2"></div>
                        <div>
                          <p className="text-xs text-gray-500">Destination</p>
                          <p className="text-sm font-semibold">{selectedOrder.buyerName}</p>
                        </div>
                      </div>

                      {/* Route Line */}
                      <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        <line
                          x1="20%"
                          y1="20%"
                          x2="80%"
                          y2="80%"
                          stroke="#3b82f6"
                          strokeWidth="3"
                          strokeDasharray="10,5"
                          opacity="0.5"
                        />
                      </svg>
                    </div>

                    {/* Map Attribution */}
                    <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-lg px-3 py-2 text-xs text-gray-600">
                      Live GPS Tracking
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className="p-6 border-t">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Details</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                          <MapPin className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">Pickup Location</p>
                          <p className="text-sm text-gray-600">Factory - Main Warehouse</p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                          <MapPin className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">Delivery Location</p>
                          <p className="text-sm text-gray-600">{selectedOrder.deliveryAddress}</p>
                        </div>
                      </div>

                      {selectedOrder.driverName && (
                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                            <Truck className="w-4 h-4 text-orange-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">Driver</p>
                            <p className="text-sm text-gray-600">{selectedOrder.driverName}</p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                          {selectedOrder.status === 'delivered' ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : (
                            <NavigationIcon className="w-4 h-4 text-purple-600" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">Status</p>
                          <p className="text-sm text-gray-600">
                            {selectedOrder.status === 'in_transit' && 'En route to destination'}
                            {selectedOrder.status === 'ready_for_pickup' && 'Ready for pickup'}
                            {selectedOrder.status === 'preparing' && 'Being prepared at factory'}
                            {selectedOrder.status === 'delivered' && 'Delivered successfully'}
                          </p>
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-4 mt-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Order Information</h4>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-gray-500">Item</p>
                            <p className="font-medium text-gray-900">{selectedOrder.item}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Quantity</p>
                            <p className="font-medium text-gray-900">{selectedOrder.quantity} units</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Time Window</p>
                            <p className="font-medium text-gray-900">{selectedOrder.timeWindow}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Order ID</p>
                            <p className="font-medium text-gray-900">#{selectedOrder.id}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-96 flex flex-col items-center justify-center text-gray-500 p-8">
                  <MapPin className="w-16 h-16 mb-4 text-gray-300" />
                  <p className="text-lg font-medium">Select an order to view tracking</p>
                  <p className="text-sm text-gray-400 mt-2">Choose from active deliveries on the left</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
