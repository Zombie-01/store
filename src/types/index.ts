export type UserRole = 'admin' | 'store' | 'driver';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  phone?: string;
  store_id?: string;
}

export type OrderStatus = 'pending' | 'sent' | 'assigned' | 'delivered';

export interface Order {
  id: string;
  store_id: string;
  store_name: string;
  item_name: string;
  quantity: number;
  notes?: string;
  status: OrderStatus;
  driver_id?: string;
  driver_name?: string;
  delivery_address: string;
  created_at: string;
  updated_at: string;
  delivered_at?: string;
  proof_photo?: string;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  contact: string;
  latitude?: number;
  longitude?: number;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  active_orders: number;
  total_deliveries: number;
  current_latitude?: number;
  current_longitude?: number;
}
