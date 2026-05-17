/**
 * Cart Module (Singleton)
 *
 * จัดการตะกร้าสินค้าด้วย localStorage
 * ส่ง CustomEvent 'cart:updated' ทุกครั้งที่มีการอัปเดต
 */

const STORAGE_KEY = 'panupong_cart';

class CartManager {
  constructor() {
    if (CartManager._instance) return CartManager._instance;
    this.items = this._loadFromStorage();
    CartManager._instance = this;
  }

  _loadFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('[Cart] Failed to load from localStorage:', error);
      return [];
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
    } catch (error) {
      console.error('[Cart] Failed to save to localStorage:', error);
    }
  }

  add(product, quantity = 1) {
    if (!product || !product.id) {
      console.warn('[Cart] Invalid product data');
      return false;
    }

    const existingItem = this.items.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        nameTH: product.nameTH || product.name,
        nameZH: product.nameZH || product.name,
        price: product.price,
        priceTHB: product.priceTHB || product.price,
        priceCNY: product.priceCNY || product.price,
        image: product.image || '',
        quantity: quantity
      });
    }

    this.save();
    this._dispatchUpdate();
    return true;
  }

  remove(productId) {
    const beforeLength = this.items.length;
    this.items = this.items.filter(item => item.id !== productId);

    if (this.items.length !== beforeLength) {
      this.save();
      this._dispatchUpdate();
      return true;
    }

    return false;
  }

  updateQuantity(productId, quantity) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.remove(productId);
      } else {
        item.quantity = quantity;
        this.save();
        this._dispatchUpdate();
      }
    }
  }

  clear() {
    this.items = [];
    this.save();
    this._dispatchUpdate();
  }

  getTotalItems() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getTotalPrice() {
    const total = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return Math.round(total * 100) / 100;
  }

  getTotalPriceTHB() {
    const total = this.items.reduce((sum, item) => sum + ((item.priceTHB || item.price) * item.quantity), 0);
    return Math.round(total * 100) / 100;
  }

  getTotalPriceCNY() {
    const total = this.items.reduce((sum, item) => sum + ((item.priceCNY || item.price) * item.quantity), 0);
    return Math.round(total * 100) / 100;
  }

  getItems() {
    return [...this.items];
  }

  _dispatchUpdate() {
    window.dispatchEvent(new CustomEvent('cart:updated', {
      detail: {
        items: this.items,
        totalItems: this.getTotalItems(),
        totalPrice: this.getTotalPrice(),
        totalPriceTHB: this.getTotalPriceTHB(),
        totalPriceCNY: this.getTotalPriceCNY()
      }
    }));
  }
}

export const cart = new CartManager();
