import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Download, Package as PackageIcon } from 'lucide-react';
import { getOrders } from '../../data/mockData';
import { Order } from '../../types';

export default function StoreHistory() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<'all' | 'delivered'>('all');

  useEffect(() => {
    loadOrders();
  }, [user, filter]);

  const loadOrders = () => {
    const allOrders = getOrders();
    let filtered = allOrders.filter(o => o.store_id === user?.store_id);

    if (filter === 'delivered') {
      filtered = filtered.filter(o => o.status === 'delivered');
    }

    filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    setOrders(filtered);
  };

  const exportToCSV = () => {
    const headers = ['Огноо', 'Бүтээгдэхүүн', 'Тоо ширхэг', 'Төлөв', 'Жолооч', 'Тэмдэглэл'];
    const rows = orders.map(order => [
      new Date(order.created_at).toLocaleDateString('mn-MN'),
      order.item_name,
      order.quantity.toString(),
      order.status === 'delivered' ? 'Хүргэгдсэн' : order.status === 'assigned' ? 'Хуваарилсан' : order.status === 'sent' ? 'Илгээсэн' : 'Хүлээгдэж буй',
      order.driver_name || '-',
      order.notes || '-'
    ]);

    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `захиалга_түүх_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'Хүлээгдэж буй';
      case 'sent': return 'Илгээсэн';
      case 'assigned': return 'Хуваарилсан';
      case 'delivered': return 'Хүргэгдсэн';
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'sent': return 'bg-blue-100 text-blue-800';
      case 'assigned': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Захиалгын түүх</h1>
          {orders.length > 0 && (
            <button
              onClick={exportToCSV}
              className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition"
            >
              <Download className="w-5 h-5" />
              Экспорт
            </button>
          )}
        </div>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Бүгд ({orders.length})
          </button>
          <button
            onClick={() => setFilter('delivered')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'delivered'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Хүргэгдсэн
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <PackageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>Түүх байхгүй байна</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map(order => (
              <div
                key={order.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{order.item_name}</h3>
                    <p className="text-sm text-gray-600">Тоо ширхэг: {order.quantity}</p>
                    {order.notes && (
                      <p className="text-sm text-gray-500 mt-1">{order.notes}</p>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded">
                  <div>
                    <p className="text-xs text-gray-500">Огноо</p>
                    <p className="font-medium">{new Date(order.created_at).toLocaleDateString('mn-MN')}</p>
                  </div>
                  {order.driver_name && (
                    <div>
                      <p className="text-xs text-gray-500">Жолооч</p>
                      <p className="font-medium">{order.driver_name}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
