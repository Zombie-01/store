import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Clock, CheckCircle, Truck, Package as PackageIcon } from 'lucide-react';
import { getOrders } from '../../data/mockData';
import { Order } from '../../types';

export default function StoreStatus() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 5000);
    return () => clearInterval(interval);
  }, [user]);

  const loadOrders = () => {
    const allOrders = getOrders();
    const activeOrders = allOrders.filter(
      o => o.store_id === user?.store_id && o.status !== 'delivered'
    );
    setOrders(activeOrders);
  };

  const getStatusInfo = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return { icon: Clock, color: 'yellow', text: 'Хүлээгдэж буй', bg: 'bg-yellow-50', border: 'border-yellow-200' };
      case 'sent':
        return { icon: CheckCircle, color: 'blue', text: 'Илгээсэн', bg: 'bg-blue-50', border: 'border-blue-200' };
      case 'assigned':
        return { icon: Truck, color: 'purple', text: 'Хуваарилсан', bg: 'bg-purple-50', border: 'border-purple-200' };
      case 'delivered':
        return { icon: PackageIcon, color: 'green', text: 'Хүргэгдсэн', bg: 'bg-green-50', border: 'border-green-200' };
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Захиалгын төлөв</h1>

        {orders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <PackageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>Идэвхтэй захиалга байхгүй байна</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => {
              const statusInfo = getStatusInfo(order.status);
              const Icon = statusInfo.icon;

              return (
                <div
                  key={order.id}
                  className={`border ${statusInfo.border} ${statusInfo.bg} rounded-lg p-5`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-full bg-${statusInfo.color}-100`}>
                      <Icon className={`w-6 h-6 text-${statusInfo.color}-600`} />
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-800 text-lg">{order.item_name}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium text-${statusInfo.color}-700 bg-${statusInfo.color}-100`}>
                          {statusInfo.text}
                        </span>
                      </div>

                      <p className="text-gray-600 mb-1">Тоо ширхэг: {order.quantity}</p>

                      {order.notes && (
                        <p className="text-sm text-gray-500 mb-3">{order.notes}</p>
                      )}

                      {order.driver_name && (
                        <div className="flex items-center gap-2 text-sm bg-white px-3 py-2 rounded-lg border border-gray-200">
                          <Truck className="w-4 h-4 text-gray-600" />
                          <span className="text-gray-700">Жолооч: <strong>{order.driver_name}</strong></span>
                        </div>
                      )}

                      <div className="mt-4 flex items-center gap-2">
                        <div className={`h-2 flex-1 bg-gray-200 rounded-full overflow-hidden`}>
                          <div
                            className={`h-full bg-${statusInfo.color}-500 transition-all duration-500`}
                            style={{
                              width: order.status === 'pending' ? '25%' :
                                     order.status === 'sent' ? '50%' :
                                     order.status === 'assigned' ? '75%' : '100%'
                            }}
                          />
                        </div>
                      </div>

                      <p className="text-xs text-gray-500 mt-2">
                        Үүсгэсэн: {new Date(order.created_at).toLocaleString('mn-MN')}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
