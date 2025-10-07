import { useState, useEffect } from "react";
import {
  Clock,
  CheckCircle,
  Truck,
  Package as PackageIcon,
  RefreshCw,
} from "lucide-react";
import { getOrders } from "../../data/mockData";
import { Order } from "../../types";

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<"all" | Order["status"]>("all");

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadOrders = () => {
    setOrders(getOrders());
  };

  const filteredOrders = orders;

  const sortedOrders = [...filteredOrders].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  const statusCounts = {
    all: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    sent: orders.filter((o) => o.status === "sent").length,
    assigned: orders.filter((o) => o.status === "assigned").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
  };

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "sent":
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case "assigned":
        return <Truck className="w-5 h-5 text-purple-500" />;
      case "delivered":
        return <PackageIcon className="w-5 h-5 text-green-500" />;
    }
  };

  const getStatusText = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "Хүлээгдэж буй";
      case "sent":
        return "Илгээсэн";
      case "assigned":
        return "Хуваарилсан";
      case "delivered":
        return "Хүргэгдсэн";
    }
  };

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "sent":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "assigned":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "delivered":
        return "bg-green-100 text-green-800 border-green-200";
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Нийт захиалга</h1>
          <button
            onClick={loadOrders}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
            <RefreshCw className="w-4 h-4" />
            Шинэчлэх
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
          <button
            onClick={() => setFilter("all")}
            className={`p-4 rounded-lg border-2 transition ${
              filter === "all"
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 hover:border-gray-300"
            }`}>
            <p className="text-2xl font-bold text-gray-800">
              {statusCounts.all}
            </p>
            <p className="text-sm text-gray-600">Бүгд</p>
          </button>

          <button
            onClick={() => setFilter("pending")}
            className={`p-4 rounded-lg border-2 transition ${
              filter === "pending"
                ? "border-yellow-500 bg-yellow-50"
                : "border-gray-200 hover:border-gray-300"
            }`}>
            <p className="text-2xl font-bold text-yellow-600">
              {statusCounts.pending}
            </p>
            <p className="text-sm text-gray-600">Хүлээгдэж буй</p>
          </button>

          <button
            onClick={() => setFilter("sent")}
            className={`p-4 rounded-lg border-2 transition ${
              filter === "sent"
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 hover:border-gray-300"
            }`}>
            <p className="text-2xl font-bold text-blue-600">
              {statusCounts.sent}
            </p>
            <p className="text-sm text-gray-600">Илгээсэн</p>
          </button>

          <button
            onClick={() => setFilter("assigned")}
            className={`p-4 rounded-lg border-2 transition ${
              filter === "assigned"
                ? "border-purple-500 bg-purple-50"
                : "border-gray-200 hover:border-gray-300"
            }`}>
            <p className="text-2xl font-bold text-purple-600">
              {statusCounts.assigned}
            </p>
            <p className="text-sm text-gray-600">Хуваарилсан</p>
          </button>

          <button
            onClick={() => setFilter("delivered")}
            className={`p-4 rounded-lg border-2 transition ${
              filter === "delivered"
                ? "border-green-500 bg-green-50"
                : "border-gray-200 hover:border-gray-300"
            }`}>
            <p className="text-2xl font-bold text-green-600">
              {statusCounts.delivered}
            </p>
            <p className="text-sm text-gray-600">Хүргэгдсэн</p>
          </button>
        </div>

        {sortedOrders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <PackageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>Захиалга байхгүй байна</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedOrders.map((order) => (
              <div
                key={order.id}
                className={`border-2 rounded-lg p-4 ${getStatusColor(
                  order.status
                )}`}>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusIcon(order.status)}
                      <h3 className="font-semibold text-gray-800">
                        {order.item_name}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600">
                      Дэлгүүр: {order.store_name}
                    </p>
                    <p className="text-sm text-gray-600">
                      Хаяг: {order.delivery_address}
                    </p>
                    <p className="text-sm text-gray-600">
                      Тоо ширхэг: {order.quantity}
                    </p>
                    {order.notes && (
                      <p className="text-sm text-gray-500 mt-1">
                        Тэмдэглэл: {order.notes}
                      </p>
                    )}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                      order.status
                    )}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-white bg-opacity-50 px-3 py-2 rounded">
                    <p className="text-xs text-gray-500">Үүсгэсэн</p>
                    <p className="font-medium text-gray-800">
                      {new Date(order.created_at).toLocaleString("mn-MN")}
                    </p>
                  </div>

                  {order.driver_name && (
                    <div className="bg-white bg-opacity-50 px-3 py-2 rounded">
                      <p className="text-xs text-gray-500">Жолооч</p>
                      <p className="font-medium text-gray-800">
                        {order.driver_name}
                      </p>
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
