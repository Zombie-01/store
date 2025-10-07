import { useState, useEffect } from 'react';
import { UserCheck, Truck } from 'lucide-react';
import { getOrders, getDrivers, updateOrder, updateDriver } from '../../data/mockData';
import { Order, Driver } from '../../types';

export default function AdminAssign() {
  const [unassignedOrders, setUnassignedOrders] = useState<Order[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [selectedDriver, setSelectedDriver] = useState<string>('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allOrders = getOrders();
    const unassigned = allOrders.filter(o => o.status === 'pending' || o.status === 'sent');
    setUnassignedOrders(unassigned);
    setDrivers(getDrivers());
  };

  const handleAssign = (orderId: string) => {
    if (!selectedDriver) {
      alert('Жолооч сонгоно уу');
      return;
    }

    const driver = drivers.find(d => d.id === selectedDriver);
    if (!driver) return;

    updateOrder(orderId, {
      status: 'assigned',
      driver_id: driver.id,
      driver_name: driver.name,
    });

    updateDriver(driver.id, {
      active_orders: driver.active_orders + 1,
    });

    loadData();
  };

  const handleBatchAssign = () => {
    if (!selectedDriver) {
      alert('Жолооч сонгоно уу');
      return;
    }

    const driver = drivers.find(d => d.id === selectedDriver);
    if (!driver) return;

    let count = 0;
    unassignedOrders.forEach(order => {
      updateOrder(order.id, {
        status: 'assigned',
        driver_id: driver.id,
        driver_name: driver.name,
      });
      count++;
    });

    updateDriver(driver.id, {
      active_orders: driver.active_orders + count,
    });

    alert(`${count} захиалга хуваарилагдлаа`);
    loadData();
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Захиалга хуваарилах</h1>

        <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <UserCheck className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="font-semibold text-blue-900 mb-2">Жолооч сонгох</h3>
              <select
                value={selectedDriver}
                onChange={(e) => setSelectedDriver(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Жолооч сонгоно уу...</option>
                {drivers.map(driver => (
                  <option key={driver.id} value={driver.id}>
                    {driver.name} - Идэвхтэй: {driver.active_orders}, Нийт: {driver.total_deliveries}
                  </option>
                ))}
              </select>

              {selectedDriver && unassignedOrders.length > 0 && (
                <button
                  onClick={handleBatchAssign}
                  className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
                >
                  Бүх захиалгыг хуваарилах ({unassignedOrders.length})
                </button>
              )}
            </div>
          </div>
        </div>

        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Хуваарилаагүй захиалга ({unassignedOrders.length})
        </h2>

        {unassignedOrders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Truck className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>Хуваарилаагүй захиалга байхгүй байна</p>
          </div>
        ) : (
          <div className="space-y-3">
            {unassignedOrders.map(order => (
              <div
                key={order.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{order.item_name}</h3>
                    <p className="text-sm text-gray-600">Дэлгүүр: {order.store_name}</p>
                    <p className="text-sm text-gray-600">Хаяг: {order.delivery_address}</p>
                    <p className="text-sm text-gray-600">Тоо ширхэг: {order.quantity}</p>
                    {order.notes && (
                      <p className="text-sm text-gray-500 mt-1">Тэмдэглэл: {order.notes}</p>
                    )}
                  </div>
                  <button
                    onClick={() => handleAssign(order.id)}
                    disabled={!selectedDriver}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Хуваарилах
                  </button>
                </div>

                <p className="text-xs text-gray-500">
                  Үүсгэсэн: {new Date(order.created_at).toLocaleString('mn-MN')}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Жолоочийн мэдээлэл</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {drivers.map(driver => (
            <div
              key={driver.id}
              className={`border-2 rounded-lg p-4 transition ${
                selectedDriver === driver.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-800">{driver.name}</h3>
                  <p className="text-sm text-gray-600">{driver.phone}</p>
                </div>
                <Truck className={`w-6 h-6 ${selectedDriver === driver.id ? 'text-blue-600' : 'text-gray-400'}`} />
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-yellow-50 border border-yellow-200 px-3 py-2 rounded">
                  <p className="text-xs text-yellow-700">Идэвхтэй</p>
                  <p className="text-lg font-bold text-yellow-800">{driver.active_orders}</p>
                </div>
                <div className="bg-green-50 border border-green-200 px-3 py-2 rounded">
                  <p className="text-xs text-green-700">Нийт</p>
                  <p className="text-lg font-bold text-green-800">{driver.total_deliveries}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
