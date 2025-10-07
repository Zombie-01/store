import { useState, useEffect } from 'react';
import { MapPin, Truck, Store } from 'lucide-react';
import { getOrders, getDrivers, getStores } from '../../data/mockData';

export default function AdminMap() {
  const [activeOrders, setActiveOrders] = useState<any[]>([]);
  const [drivers, setDrivers] = useState<any[]>([]);
  const [stores, setStores] = useState<any[]>([]);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadData = () => {
    const allOrders = getOrders();
    const active = allOrders.filter(o => o.status === 'assigned');
    setActiveOrders(active);
    setDrivers(getDrivers());
    setStores(getStores());
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Газрын зураг</h1>

        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-8 mb-6 border-2 border-dashed border-gray-300">
          <div className="text-center">
            <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 mb-4">
              Google Maps integration оруулах хэсэг
            </p>
            <p className="text-sm text-gray-500">
              Энд дэлгүүр, жолооч болон хүргэлтийн замыг харуулна
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-600 p-2 rounded-full">
                <Store className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-blue-900">Дэлгүүрүүд</h3>
            </div>
            <p className="text-3xl font-bold text-blue-600 mb-2">{stores.length}</p>
            <p className="text-sm text-blue-700">Нийт бүртгэлтэй</p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-600 p-2 rounded-full">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-green-900">Жолооч</h3>
            </div>
            <p className="text-3xl font-bold text-green-600 mb-2">{drivers.length}</p>
            <p className="text-sm text-green-700">Идэвхтэй жолооч</p>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-600 p-2 rounded-full">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-purple-900">Хүргэлт</h3>
            </div>
            <p className="text-3xl font-bold text-purple-600 mb-2">{activeOrders.length}</p>
            <p className="text-sm text-purple-700">Одоо явж буй</p>
          </div>
        </div>

        <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-800 mb-3">Идэвхтэй хүргэлтүүд</h3>

          {activeOrders.length === 0 ? (
            <p className="text-center text-gray-500 py-8">Одоо идэвхтэй хүргэлт байхгүй</p>
          ) : (
            <div className="space-y-3">
              {activeOrders.map(order => (
                <div
                  key={order.id}
                  className="bg-white border border-gray-200 rounded-lg p-3 flex items-center justify-between"
                >
                  <div>
                    <p className="font-medium text-gray-800">{order.store_name}</p>
                    <p className="text-sm text-gray-600">{order.delivery_address}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Truck className="w-4 h-4 text-purple-600" />
                    <span className="font-medium text-purple-600">{order.driver_name}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <strong>Анхаар:</strong> Google Maps API холбох шаардлагатай.
            Одоогоор дэлгүүр болон жолоочийн байршлын өгөгдлийг жагсаалтаар харуулж байна.
          </p>
        </div>
      </div>
    </div>
  );
}
