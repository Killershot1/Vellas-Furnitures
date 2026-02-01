import { FurnitureRequest, Product, AppSettings, BeforeAfterSet } from '../types';
import { INITIAL_SETTINGS, INITIAL_PRODUCTS, INITIAL_TRANSFORMATIONS } from '../constants';

const KEYS = {
  REQUESTS: 'vellas_requests',
  PRODUCTS: 'vellas_products',
  SETTINGS: 'vellas_settings',
  TRANSFORMATIONS: 'vellas_transformations'
};

export const StorageService = {
  // Requests
  getRequests: (): FurnitureRequest[] => {
    const data = localStorage.getItem(KEYS.REQUESTS);
    return data ? JSON.parse(data) : [];
  },
  saveRequest: (request: FurnitureRequest) => {
    const requests = StorageService.getRequests();
    requests.unshift(request);
    localStorage.setItem(KEYS.REQUESTS, JSON.stringify(requests));
  },
  updateRequestStatus: (id: string, status: FurnitureRequest['status']) => {
    const requests = StorageService.getRequests();
    const updated = requests.map(r => r.id === id ? { ...r, status } : r);
    localStorage.setItem(KEYS.REQUESTS, JSON.stringify(updated));
  },
  updateEmailStatus: (id: string, emailStatus: FurnitureRequest['emailStatus']) => {
    const requests = StorageService.getRequests();
    const updated = requests.map(r => r.id === id ? { ...r, emailStatus } : r);
    localStorage.setItem(KEYS.REQUESTS, JSON.stringify(updated));
  },

  // Transformations (Before & After)
  getTransformations: (): BeforeAfterSet[] => {
    const data = localStorage.getItem(KEYS.TRANSFORMATIONS);
    return data ? JSON.parse(data) : INITIAL_TRANSFORMATIONS;
  },
  saveTransformation: (set: BeforeAfterSet) => {
    const sets = StorageService.getTransformations();
    const index = sets.findIndex(s => s.id === set.id);
    if (index >= 0) {
      sets[index] = set;
    } else {
      sets.push(set);
    }
    localStorage.setItem(KEYS.TRANSFORMATIONS, JSON.stringify(sets));
  },
  deleteTransformation: (id: string) => {
    const sets = StorageService.getTransformations().filter(s => s.id !== id);
    localStorage.setItem(KEYS.TRANSFORMATIONS, JSON.stringify(sets));
  },

  // Products
  getProducts: (): Product[] => {
    const data = localStorage.getItem(KEYS.PRODUCTS);
    return data ? JSON.parse(data) : INITIAL_PRODUCTS;
  },
  saveProduct: (product: Product) => {
    const products = StorageService.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index >= 0) {
      products[index] = product;
    } else {
      products.push(product);
    }
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  },
  deleteProduct: (id: string) => {
    const products = StorageService.getProducts().filter(p => p.id !== id);
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  },

  // Settings
  getSettings: (): AppSettings => {
    const data = localStorage.getItem(KEYS.SETTINGS);
    return data ? JSON.parse(data) : INITIAL_SETTINGS;
  },
  saveSettings: (settings: AppSettings) => {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  }
};