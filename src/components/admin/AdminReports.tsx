import { useState, useEffect } from 'react';
import { Download, Calendar, TrendingUp } from 'lucide-react';
import { getOrders, getDrivers, getStores } from '../../data/mockData';

export default function AdminReports() {
  const [dateFilter, setDateFilter] = useState<'today' | 'week' | 'month'>('today');
  const [stats, setStats] = useState({
    totalOrders: 0,
    completedOrders: 0,
    pendingOrders: 0,
    totalDrivers: 0,
    totalStores: 0,
  });

  useEffect(() => {
    calculateStats();
  }, [dateFilter]);

  const calculateStats = () => {
    const orders = getOrders();
    const now = new Date();
    let filteredOrders = orders;

    if (dateFilter === 'today') {
      filteredOrders = orders.filter(o => {
        const orderDate = new Date(o.created_at).toDateString();
        return orderDate === now.toDateString();
      });
    } else if (dateFilter === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filteredOrders = orders.filter(o => new Date(o.created_at) >= weekAgo);
    } else if (dateFilter === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      filteredOrders = orders.filter(o => new Date(o.created_at) >= monthAgo);
    }

    setStats({
      totalOrders: filteredOrders.length,
      completedOrders: filteredOrders.filter(o => o.status === 'delivered').length,
      pendingOrders: filteredOrders.filter(o => o.status !== 'delivered').length,
      totalDrivers: getDrivers().length,
      totalStores: getStores().length,
    });
  };

  const exportReport = () => {
    const orders = getOrders();
    const headers = ['Огноо', 'Дэлгүүр', 'Бүтээгдэхүүн', 'Тоо ширхэг', 'Төлөв', 'Жолооч', 'Хаяг'];
    const rows = orders.map(order => [
      new Date(order.created_at).toLocaleDateString('mn-MN'),
      order.store_name,
      order.item_name,
      order.quantity.toString(),
      order.status === 'delivered' ? 'Хүргэгдсэн' : order.status === 'assigned' ? 'Хуваарилсан' : order.status === 'sent' ? 'Илгээсэн' : 'Хүлээгдэж буй',
      order.driver_name || '-',
      order.delivery_address
    ]);

    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `тайлан_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Тайлан</h1>
          <button
            onClick={exportReport}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition"
          >
            <Download className="w-5 h-5" />
            Татаж авах
          </button>
        </div>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setDateFilter('today')}
            className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
              dateFilter === 'today'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Өнөөдөр
          </button>
          <button
            onClick={() => setDateFilter('week')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              dateFilter === 'week'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            7 хоног
          </button>
          <button
            onClick={() => setDateFilter('month')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              dateFilter === 'month'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            30 хоног
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-blue-900">Нийт захиалга</h3>
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-4xl font-bold text-blue-600 mb-2">{stats.totalOrders}</p>
            <p className="text-sm text-blue-700">Сонгосон хугацаанд</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-green-900">Хүргэгдсэн</h3>
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-4xl font-bold text-green-600 mb-2">{stats.completedOrders}</p>
            <p className="text-sm text-green-700">
              {stats.totalOrders > 0
                ? `${Math.round((stats.completedOrders / stats.totalOrders) * 100)}% амжилттай`
                : 'Мэдээлэл байхгүй'}
            </p>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-yellow-900">Хүлээгдэж буй</h3>
              <TrendingUp className="w-6 h-6 text-yellow-600" />
            </div>
            <p className="text-4xl font-bold text-yellow-600 mb-2">{stats.pendingOrders}</p>
            <p className="text-sm text-yellow-700">Явц дээр</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-purple-900">Жолоочид</h3>
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-4xl font-bold text-purple-600 mb-2">{stats.totalDrivers}</p>
            <p className="text-sm text-purple-700">Идэвхтэй</p>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-pink-100 border border-pink-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-pink-900">Дэлгүүрүүд</h3>
              <TrendingUp className="w-6 h-6 text-pink-600" />
            </div>
            <p className="text-4xl font-bold text-pink-600 mb-2">{stats.totalStores}</p>
            <p className="text-sm text-pink-700">Бүртгэлтэй</p>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-indigo-900">Дундаж</h3>
              <TrendingUp className="w-6 h-6 text-indigo-600" />
            </div>
            <p className="text-4xl font-bold text-indigo-600 mb-2">
              {stats.totalDrivers > 0 ? Math.round(stats.totalOrders / stats.totalDrivers) : 0}
            </p>
            <p className="text-sm text-indigo-700">Жолооч тутамд</p>
          </div>
        </div>

        <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-800 mb-4">Тайлангийн тайлбар</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• Нийт захиалга: Сонгосон хугацаанд үүссэн бүх захиалгын тоо</p>
            <p>• Хүргэгдсэн: Амжилттай дууссан захиалгын тоо</p>
            <p>• Хүлээгдэж буй: Одоо явагдаж буй захиалгын тоо</p>
            <p>• Дундаж: Нэг жолооч дундажаар хичнээн захиалга хариуцдаг</p>
          </div>
        </div>
      </div>
    </div>
  );
}
