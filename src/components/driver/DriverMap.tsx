import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MapPin, Navigation, Truck } from 'lucide-react';
import { getOrders } from '../../data/mockData';
import { Order } from '../../types';

export default function DriverMap() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Order[]>([]);

  useEffect(() => {
    loadTasks();
    const interval = setInterval(loadTasks, 5000);
    return () => clearInterval(interval);
  }, [user]);

  const loadTasks = () => {
    const allOrders = getOrders();
    const myTasks = allOrders.filter(
      o => o.driver_id === user?.id && o.status === 'assigned'
    );
    setTasks(myTasks);
  };

  const openAllInMaps = () => {
    if (tasks.length === 0) return;

    const addresses = tasks.map(t => t.delivery_address).join(' / ');
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(tasks[0].delivery_address)}&waypoints=${encodeURIComponent(addresses)}`;
    window.open(mapsUrl, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Газрын зураг</h1>

        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-8 mb-6 border-2 border-dashed border-gray-300">
          <div className="text-center">
            <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 mb-4">
              Google Maps integration оруулах хэсэг
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Энд таны хүргэх газруудын байршлыг харуулна
            </p>

            {tasks.length > 0 && (
              <button
                onClick={openAllInMaps}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2 mx-auto"
              >
                <Navigation className="w-5 h-5" />
                Google Maps-д нээх
              </button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Хүргэх газрууд ({tasks.length})
            </h2>
            <Truck className="w-6 h-6 text-blue-600" />
          </div>

          {tasks.length === 0 ? (
            <p className="text-center text-gray-500 py-8">Хүргэх даалгавар байхгүй байна</p>
          ) : (
            <div className="space-y-3">
              {tasks.map((task, index) => (
                <div
                  key={task.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                >
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {index + 1}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{task.store_name}</h3>
                      <div className="flex items-start gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <p>{task.delivery_address}</p>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        {task.item_name} x {task.quantity}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(task.delivery_address)}`;
                        window.open(mapsUrl, '_blank');
                      }}
                      className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition"
                    >
                      <Navigation className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Зөвлөмж:</strong> Бүх газруудыг нэгэн зэрэг харахын тулд "Google Maps-д нээх" товчийг дарна уу.
          </p>
        </div>
      </div>
    </div>
  );
}
