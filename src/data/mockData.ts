import { Store, Order, Driver, User, UserRole } from "../types";

export const mockStores: Store[] = [
  {
    id: "1",
    name: "Төв дэлгүүр",
    address: "СБД, 1-р хороо",
    contact: "99001122",
    latitude: 47.9186,
    longitude: 106.9177,
  },
  {
    id: "2",
    name: "Баруун дэлгүүр",
    address: "СБД, 5-р хороо",
    contact: "99002233",
    latitude: 47.922,
    longitude: 106.892,
  },
  {
    id: "3",
    name: "Зүүн дэлгүүр",
    address: "СБД, 10-р хороо",
    contact: "99003344",
    latitude: 47.915,
    longitude: 106.945,
  },
  {
    id: "4",
    name: "Хангай дэлгүүр",
    address: "ХУД, 2-р хороо",
    contact: "99004455",
    latitude: 47.928,
    longitude: 106.91,
  },
  {
    id: "5",
    name: "Сэлбэ дэлгүүр",
    address: "БГД, 3-р хороо",
    contact: "99005566",
    latitude: 47.905,
    longitude: 106.93,
  },
  {
    id: "6",
    name: "Чингэлтэй дэлгүүр",
    address: "ЧД, 1-р хороо",
    contact: "99006677",
    latitude: 47.91,
    longitude: 106.92,
  },
  {
    id: "7",
    name: "Сонгинохайрхан дэлгүүр",
    address: "СХД, 4-р хороо",
    contact: "99007788",
    latitude: 47.9,
    longitude: 106.88,
  },
  {
    id: "8",
    name: "Баянгол дэлгүүр",
    address: "БГД, 5-р хороо",
    contact: "99008899",
    latitude: 47.913,
    longitude: 106.935,
  },
  {
    id: "9",
    name: "Баянзүрх дэлгүүр",
    address: "БЗД, 6-р хороо",
    contact: "99009900",
    latitude: 47.92,
    longitude: 106.95,
  },
  {
    id: "10",
    name: "Налайх дэлгүүр",
    address: "Налайх дүүрэг",
    contact: "99010011",
    latitude: 47.89,
    longitude: 107.05,
  },
  {
    id: "11",
    name: "Хан-Уул дэлгүүр",
    address: "ХУД, 8-р хороо",
    contact: "99011122",
    latitude: 47.93,
    longitude: 106.9,
  },
  {
    id: "12",
    name: "Яармаг дэлгүүр",
    address: "СХД, 9-р хороо",
    contact: "99012233",
    latitude: 47.895,
    longitude: 106.87,
  },
  {
    id: "13",
    name: "Амгалан дэлгүүр",
    address: "БЗД, 11-р хороо",
    contact: "99013344",
    latitude: 47.925,
    longitude: 106.96,
  },
  {
    id: "14",
    name: "Дархан дэлгүүр",
    address: "ЧД, 12-р хороо",
    contact: "99014455",
    latitude: 47.908,
    longitude: 106.915,
  },
  {
    id: "15",
    name: "Толгойт дэлгүүр",
    address: "СБД, 13-р хороо",
    contact: "99015566",
    latitude: 47.919,
    longitude: 106.925,
  },
  {
    id: "16",
    name: "Зайсан дэлгүүр",
    address: "БГД, 14-р хороо",
    contact: "99016677",
    latitude: 47.912,
    longitude: 106.928,
  },
  {
    id: "17",
    name: "Их тэнгэр дэлгүүр",
    address: "СХД, 15-р хороо",
    contact: "99017788",
    latitude: 47.898,
    longitude: 106.885,
  },
  {
    id: "18",
    name: "Хүннү дэлгүүр",
    address: "ХУД, 16-р хороо",
    contact: "99018899",
    latitude: 47.932,
    longitude: 106.905,
  },
  {
    id: "19",
    name: "Эрдэнэт дэлгүүр",
    address: "БЗД, 17-р хороо",
    contact: "99019900",
    latitude: 47.921,
    longitude: 106.955,
  },
  {
    id: "20",
    name: "Замын-Үүд дэлгүүр",
    address: "ЧД, 18-р хороо",
    contact: "99020011",
    latitude: 47.909,
    longitude: 106.918,
  },
];

export const mockDrivers: Driver[] = [
  {
    id: "d1",
    name: "Бат",
    phone: "88001122",
    active_orders: 0,
    total_deliveries: 45,
    current_latitude: 47.9186,
    current_longitude: 106.9177,
  },
  {
    id: "d2",
    name: "Дорж",
    phone: "88002233",
    active_orders: 0,
    total_deliveries: 38,
    current_latitude: 47.922,
    current_longitude: 106.892,
  },
  {
    id: "d3",
    name: "Болд",
    phone: "88003344",
    active_orders: 0,
    total_deliveries: 52,
    current_latitude: 47.915,
    current_longitude: 106.945,
  },
  {
    id: "d4",
    name: "Ганбат",
    phone: "88004455",
    active_orders: 0,
    total_deliveries: 41,
    current_latitude: 47.91,
    current_longitude: 106.92,
  },
  {
    id: "d5",
    name: "Эрдэнэ",
    phone: "88005566",
    active_orders: 0,
    total_deliveries: 36,
    current_latitude: 47.9,
    current_longitude: 106.88,
  },
];

export const mockOrders: Order[] = [
  {
    id: "o1",
    store_id: "1",
    driver_id: "d1",
    customer_name: "Жавхлан",
    customer_phone: "99112233",
    address: "СБД, 2-р хороо",
    status: "pending",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "o2",
    store_id: "2",
    driver_id: "d2",
    customer_name: "Сувд",
    customer_phone: "99113344",
    address: "СБД, 6-р хороо",
    status: "delivered",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "o3",
    store_id: "3",
    driver_id: "d3",
    customer_name: "Тэмүүлэн",
    customer_phone: "99114455",
    address: "СБД, 10-р хороо",
    status: "in-progress",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "o4",
    store_id: "4",
    driver_id: "d4",
    customer_name: "Номин",
    customer_phone: "99115566",
    address: "ХУД, 2-р хороо",
    status: "pending",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "o5",
    store_id: "5",
    driver_id: "d5",
    customer_name: "Билгүүн",
    customer_phone: "99116677",
    address: "БГД, 3-р хороо",
    status: "cancelled",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const mockUsers: User[] = [
  { id: "admin1", email: "admin@system.mn", role: "admin", name: "Админ" },
  ...mockStores.map((store) => ({
    id: `store-${store.id}`,
    email: `store${store.id}@system.mn`,
    role: "store" as UserRole,
    name: store.name,
    store_id: store.id,
  })),
  ...mockDrivers.map((driver) => ({
    id: driver.id,
    email: `${driver.id}@system.mn`,
    role: "driver" as UserRole,
    name: driver.name,
    phone: driver.phone,
  })),
];

// In-memory storage
let ordersData: Order[] = [...mockOrders];
let driversData: Driver[] = [...mockDrivers];

export const getOrders = () => ordersData;
export const getDrivers = () => driversData;
export const getStores = () => mockStores;
export const getUsers = () => mockUsers;

export const addOrder = (order: Order) => {
  ordersData.push(order);
  return order;
};

export const updateOrder = (id: string, updates: Partial<Order>) => {
  const index = ordersData.findIndex((o) => o.id === id);
  if (index !== -1) {
    ordersData[index] = {
      ...ordersData[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    return ordersData[index];
  }
  return null;
};

export const updateDriver = (id: string, updates: Partial<Driver>) => {
  const index = driversData.findIndex((d) => d.id === id);
  if (index !== -1) {
    driversData[index] = { ...driversData[index], ...updates };
    return driversData[index];
  }
  return null;
};

export const deleteOrder = (id: string) => {
  ordersData = ordersData.filter((o) => o.id !== id);
};
