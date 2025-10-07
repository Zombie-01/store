import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MapPin, CheckCircle, Camera, Navigation } from 'lucide-react';
import { getOrders, updateOrder, updateDriver, getDrivers } from '../../data/mockData';
import { Order } from '../../types';

export default function DriverTasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Order[]>([]);
  const [completedToday, setCompletedToday] = useState<Order[]>([]);

  useEffect(() => {
    loadTasks();
    const interval = setInterval(loadTasks, 5000);
    return () => clearInterval(interval);
  }, [user]);

  const loadTasks = () => {
    const allOrders = getOrders();
    const myTasks = allOrders.filter(o => o.driver_id === user?.id);

    const assigned = myTasks.filter(o => o.status === 'assigned');
    setTasks(assigned);

    const completed = myTasks.filter(o => {
      if (o.status !== 'delivered') return false;
      const deliveredDate = new Date(o.delivered_at || '').toDateString();
      const today = new Date().toDateString();
      return deliveredDate === today;
    });
    setCompletedToday(completed);
  };

  const handleStartDelivery = (order: Order) => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.delivery_address)}`;
    window.open(mapsUrl, '_blank');
  };

  const handleMarkDelivered = (orderId: string) => {
    if (confirm('Хүргэлт дууссан гэж тэмдэглэх үү?')) {
      updateOrder(orderId, {
        status: 'delivered',
        delivered_at: new Date().toISOString(),
      });

      const driver = getDrivers().find(d => d.id === user?.id);
      if (driver) {
        updateDriver(driver.id, {
          active_orders: Math.max(0, driver.active_orders - 1),
          total_deliveries: driver.total_deliveries + 1,
        });
      }

      loadTasks();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Миний даалгавар</h1>
        <p className="text-sm text-gray-600 mb-6">
          Өнөөдөр хүргэсэн: {completedToday.length} | Үлдсэн: {tasks.length}
        </p>

        {tasks.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <CheckCircle className="w-16 h-16 mx-auto mb-4 opacity-50 text-green-500" />
            <p className="text-lg font-medium">Бүх даалгавар дууссан!</p>
            <p className="text-sm mt-2">Шинэ даалгавар хүлээж байна...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.map((task, index) => (
              <div
                key={task.id}
                className="border-2 border-blue-200 bg-blue-50 rounded-lg p-5"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">{task.store_name}</h3>
                      <p className="text-sm text-gray-600">{task.item_name} x {task.quantity}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-2 mb-2">
                    <MapPin className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Хүргэх хаяг</p>
                      <p className="font-medium text-gray-800">{task.delivery_address}</p>
                    </div>
                  </div>

                  {task.notes && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-sm text-gray-500">Тэмдэглэл</p>
                      <p className="text-gray-700">{task.notes}</p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleStartDelivery(task)}
                    className="bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition flex items-center justify-center gap-2"
                  >
                    <Navigation className="w-5 h-5" />
                    Замаа үзэх
                  </button>

                  <button
                    onClick={() => handleMarkDelivered(task.id)}
                    className="bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Хүргэсэн
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {completedToday.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Өнөөдөр хүргэсэн ({completedToday.length})
          </h2>

          <div className="space-y-3">
            {completedToday.map(task => (
              <div
                key={task.id}
                className="border border-green-200 bg-green-50 rounded-lg p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{task.store_name}</h3>
                    <p className="text-sm text-gray-600">{task.item_name} x {task.quantity}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Хүргэсэн: {new Date(task.delivered_at || '').toLocaleTimeString('mn-MN')}
                    </p>
                  </div>
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
