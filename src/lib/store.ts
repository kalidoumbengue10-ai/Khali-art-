import { DEFAULT_PRODUCTS } from '../data';
import type { Order, OrderStatus, Product } from '../types';

const PRODUCTS_KEY = 'kda_products_v1';
const ORDERS_KEY = 'kda_orders_v1';
const PIN_KEY = 'kda_owner_pin_v1';
const STORE_EVENT = 'kda-store-update';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(STORE_EVENT));
}

export function subscribeStore(callback: () => void) {
  window.addEventListener(STORE_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(STORE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

export function getProducts(): Product[] {
  const products = read<Product[]>(PRODUCTS_KEY, []);
  return products.length ? products : DEFAULT_PRODUCTS;
}

export function saveProducts(products: Product[]) {
  write(PRODUCTS_KEY, products);
}

export function resetProducts() {
  write(PRODUCTS_KEY, DEFAULT_PRODUCTS);
}

export function getOrders(): Order[] {
  return read<Order[]>(ORDERS_KEY, []);
}

export function createOrder(order: Order) {
  write(ORDERS_KEY, [order, ...getOrders()]);
}

export function updateOrderStatus(orderId: string, status: OrderStatus) {
  write(ORDERS_KEY, getOrders().map((order) => order.id === orderId ? { ...order, status } : order));
}

async function hash(value: string) {
  const bytes = new TextEncoder().encode(`kda-owner:${value}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function hasOwnerPin() {
  return Boolean(localStorage.getItem(PIN_KEY));
}

export async function setOwnerPin(pin: string) {
  localStorage.setItem(PIN_KEY, await hash(pin));
}

export async function verifyOwnerPin(pin: string) {
  return localStorage.getItem(PIN_KEY) === await hash(pin);
}

export function resetOwnerPin() {
  localStorage.removeItem(PIN_KEY);
}
