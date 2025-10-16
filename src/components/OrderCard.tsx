import type { Order } from '../types/index.js';
import { Clock, Package, MapPin, User } from 'lucide-react';

interface OrderCardProps {
  order: Order;
  onStatusUpdate?: (orderId: string, status: Order['status']) => void;
  showActions?: boolean;
}

const statusColors: Record<Order['status'], string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  preparing: 'bg-blue-100 text-blue-800',
  ready_for_pickup: 'bg-purple-100 text-purple-800',
  in_transit: 'bg-orange-100 text-orange-800',
  delivered: 'bg-green-100 text-green-800'
};

const statusLabels: Record<Order['status'], string> = {
  pending: 'Pending',
  preparing: 'Preparing',
  ready_for_pickup: 'Ready for Pickup',
  in_transit: 'In Transit',
  delivered: 'Delivered'
};

export default function OrderCard({ order, onStatusUpdate, showActions }: OrderCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">{order.item}</h3>
          <p className="text-sm text-gray-500">Order #{order.id}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
          {statusLabels[order.status]}
        </span>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center text-gray-700">
          <Package className="w-4 h-4 mr-2 text-gray-400" />
          <span className="text-sm">Quantity: <strong>{order.quantity} units</strong></span>
        </div>
        
        <div className="flex items-center text-gray-700">
          <Clock className="w-4 h-4 mr-2 text-gray-400" />
          <span className="text-sm">Time Window: <strong>{order.timeWindow}</strong></span>
        </div>
        
        <div className="flex items-center text-gray-700">
          <User className="w-4 h-4 mr-2 text-gray-400" />
          <span className="text-sm">Buyer: <strong>{order.buyerName}</strong></span>
        </div>
        
        <div className="flex items-center text-gray-700">
          <MapPin className="w-4 h-4 mr-2 text-gray-400" />
          <span className="text-sm">{order.deliveryAddress}</span>
        </div>
        
        {order.driverName && (
          <div className="flex items-center text-gray-700 pt-2 border-t">
            <span className="text-sm">Driver: <strong>{order.driverName}</strong></span>
          </div>
        )}
      </div>
      
      {showActions && onStatusUpdate && order.status !== 'delivered' && (
        <div className="mt-4 flex gap-2">
          {order.status === 'pending' && (
            <button
              onClick={() => onStatusUpdate(order.id, 'preparing')}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Start Preparing
            </button>
          )}
          {order.status === 'preparing' && (
            <button
              onClick={() => onStatusUpdate(order.id, 'ready_for_pickup')}
              className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors text-sm font-medium"
            >
              Mark Ready
            </button>
          )}
          {order.status === 'in_transit' && (
            <button
              onClick={() => onStatusUpdate(order.id, 'delivered')}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors text-sm font-medium"
            >
              Mark Delivered
            </button>
          )}
        </div>
      )}
    </div>
  );
}
