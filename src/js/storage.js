const STORAGE_KEY = 'delivery-orders';

const initialOrders = [
  {
    id: 1,
    customer: 'Олена',
    product: 'Ноутбук',
    quantity: 1,
    isAvailable: true,
    status: 'new',
  },
  {
    id: 2,
    customer: 'Максим',
    product: 'Навушники',
    quantity: 2,
    isAvailable: false,
    status: 'new',
  },
  {
    id: 3,
    customer: 'Ірина',
    product: 'Клавіатура',
    quantity: 1,
    isAvailable: true,
    status: 'new',
  },
];

export function saveOrders(orders) {
  // Перетворіть orders на JSON-рядок і збережіть його за ключем STORAGE_KEY.
  const json = JSON.stringify(orders);
  localStorage.setItem(STORAGE_KEY, json);
}

export function loadOrders() {
  // Отримайте дані зі сховища.
  // Якщо їх немає, поверніть [].
  // Виконайте JSON.parse() у try, а в catch поверніть [].
  const savedJson = localStorage.getItem(STORAGE_KEY);

  if (!savedJson) {
    return [];
  }
  try {
    const parsed = JSON.parse(savedJson);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

let savedOrders = loadOrders();

if (savedOrders.length === 0) {
  // Створіть копію initialOrders.
  // Збережіть savedOrders у localStorage.
  savedOrders = [...initialOrders];
  saveOrders(savedOrders);
}
// Запишіть у savedOrders результат loadOrders().
// Якщо масив порожній, створіть копію initialOrders і збережіть її.

export let orders = savedOrders;
