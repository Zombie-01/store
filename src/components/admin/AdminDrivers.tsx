import { useState, useEffect } from 'react';
import { Truck, Phone, Package } from 'lucide-react';
import { getDrivers, getOrders } from '../../data/mockData';
import { Driver } from '../../types';

export default function AdminDrivers() {
  const [drivers, setDrivers] = useState<Driver[]>([]);

  useEffect(() => {
    loadDrivers();
    const interval = setInterval(loadDrivers, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadDrivers = () => {
    setDrivers(getDrivers());
  };

  const getDriverOrders = (driverId: string) => {
    const allOrders = getOrders();
    return allOrders.filter(o => o.driver_id === driverId);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Жолоочийн удирдлага</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drivers.map(driver => {
            const driverOrders = getDriverOrders(driver.id);
            const pendingOrders = driverOrders.filter(o => o.status === 'assigned');
            const completedToday = driverOrders.filter(o => {
              if (o.status !== 'delivered') return false;
              const deliveredDate = new Date(o.delivered_at || '').toDateString();
              const today = new Date().toDateString();
              return deliveredDate === today;
            });

            return (
              <div
                key={driver.id}
                className="border-2 border-gray-200 rounded-lg p-5 hover:shadow-lg transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <Truck className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">{driver.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Phone className="w-3 h-3" />
                        <span>{driver.phone}</span>
                      </div>
                    </div>
                  </div>
                  <div
                    className={`w-3 h-3 rounded-full ${
                      driver.active_orders > 0 ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                    title={driver.active_orders > 0 ? 'Идэвхтэй' : 'Чөлөөтэй'}
                  />
                </div>

                <div className="space-y-3">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-yellow-700">Идэвхтэй захиалга</span>
                      <span className="text-2xl font-bold text-yellow-800">{pendingOrders.length}</span>
                    </div>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-green-700">Өнөөдөр хүргэсэн</span>
                      <span className="text-2xl font-bold text-green-800">{completedToday.length}</span>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-blue-700">Нийт хүргэлт</span>
                      <span className="text-2xl font-bold text-blue-800">{driver.total_deliveries}</span>
                    </div>
                  </div>
                </div>

                {pendingOrders.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      Одоогийн захиалга
                    </h4>
                    <div className="space-y-2">
                      {pendingOrders.map(order => (
                        <div
                          key={order.id}
                          className="bg-gray-50 p-2 rounded text-sm"
                        >
                          <p className="font-medium text-gray-800">{order.store_name}</p>
                          <p className="text-gray-600 text-xs">{order.item_name} x{order.quantity}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
