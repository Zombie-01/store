import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  Plus,
  Clock,
  CheckCircle,
  Truck,
  Package as PackageIcon,
} from "lucide-react";
import {
  getOrders,
  addOrder,
  deleteOrder,
  getStores,
} from "../../data/mockData";
import { Order } from "../../types";

export default function StoreOrders() {
  const { user } = useAuth();
  const [ orders, setOrders] = useState<Order[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [canEdit, setCanEdit] = useState(true);

  useEffect(() => {
    loadOrders();
    checkEditTime();
  }, [user]);

  const checkEditTime = () => {
    const now = new Date();
    const hour = now.getHours();
    setCanEdit(hour < 9);
  };

  const loadOrders = () => {
    const allOrders = getOrders();
    const storeOrders = allOrders.filter((o) => o.store_id === user?.store_id);
    setOrders(storeOrders);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!user?.store_id) return;

    const store = getStores().find((s) => s.id === user.store_id);
    if (!store) return;

    const newOrder: Order = {
      id: `order-${Date.now()}`,
      store_id: user.store_id,
      store_name: store.name,
      item_name: itemName,
      quantity: parseInt(quantity),
      notes,
      status: "pending",
      delivery_address: store.address,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    addOrder(newOrder);
    loadOrders();
    setShowForm(false);
    setItemName("");
    setQuantity("");
    setNotes("");
  };

  const handleDelete = (orderId: string) => {
    if (confirm("Захиалгыг устгах уу?")) {
      deleteOrder(orderId);
      loadOrders();
    }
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

  const todayOrders = orders.filter((o) => {
    const orderDate = new Date(o.created_at).toDateString();
    const today = new Date().toDateString();
    return orderDate === today;
  });

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Захиалга үүсгэх
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              {canEdit
                ? "Өглөөний 09:00 цаг хүртэл засах боломжтой"
                : "Засах цаг дууссан (09:00)"}
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition">
            <Plus className="w-5 h-5" />
            Захиалга нэмэх
          </button>
        </div>

        {!canEdit && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg mb-6">
            Захиалга өглөөний 09:00 цаг хүртэл үүсгэх боломжтой. Маргааш дахин
            оролдоно уу.
          </div>
        )}

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-gray-50 p-6 rounded-lg space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Бүтээгдэхүүний нэр
              </label>
              <input
                type="text"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Жишээ: Цагаан талх"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Тоо ширхэг
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
                min="1"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Тэмдэглэл
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Нэмэлт мэдээлэл..."
                rows={3}
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                Захиалга үүсгэх
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-300 transition">
                Болих
              </button>
            </div>
          </form>
        )}

        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Өнөөдрийн захиалга ({todayOrders.length})
          </h2>

          {todayOrders.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <PackageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Өнөөдөр захиалга байхгүй байна</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayOrders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">
                        {order.item_name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Тоо ширхэг: {order.quantity}
                      </p>
                      {order.notes && (
                        <p className="text-sm text-gray-500 mt-1">
                          {order.notes}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(order.status)}
                      <span className="text-sm font-medium">
                        {getStatusText(order.status)}
                      </span>
                    </div>
                  </div>

                  {order.driver_name && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded">
                      <Truck className="w-4 h-4" />
                      <span>Жолооч: {order.driver_name}</span>
                    </div>
                  )}

                  {canEdit && order.status === "pending" && (
                    <button
                      onClick={() => handleDelete(order.id)}
                      className="mt-3 text-sm text-red-600 hover:text-red-800 font-medium">
                      Устгах
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
