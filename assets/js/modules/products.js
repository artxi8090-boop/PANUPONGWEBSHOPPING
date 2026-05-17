/**
 * Products Module
 *
 * ข้อมูลสินค้า 8 รายการ
 * - ชื่อ 3 ภาษา (name, nameTH, nameZH)
 * - คำอธิบาย 3 ภาษา (description, descriptionTH, descriptionZH)
 * - ราคา 3 สกุลเงิน (price=USD, priceTHB, priceCNY)
 * - รูปภาพจาก Unsplash (ลิขสิทธิ์ฟรี)
 */

export const products = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    nameTH: 'หูฟังบลูทูธไร้สาย',
    nameZH: '无线蓝牙耳机',
    price: 29.99,
    priceTHB: 1099,
    priceCNY: 219,
    description: 'High-quality wireless headphones with noise cancellation and 20-hour battery life',
    descriptionTH: 'หูฟังไร้สายคุณภาพสูงพร้อมระบบตัดเสียงรบกวน แบตเตอรี่ใช้งานได้นาน 20 ชั่วโมง',
    descriptionZH: '高品质无线耳机，带降噪功能，电池续航20小时',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    category: 'electronics',
    discount: 15,
    badge: 'HOT'
  },
  {
    id: 2,
    name: 'Organic Cotton T-Shirt',
    nameTH: 'เสื้อยืดผ้าออร์แกนิก',
    nameZH: '有机棉T恤',
    price: 39.99,
    priceTHB: 1499,
    priceCNY: 289,
    description: 'Comfortable organic cotton t-shirt available in multiple colors and sizes',
    descriptionTH: 'เสื้อยืดผ้าฝ้ายออร์แกนิกสวมใส่สบาย มีหลายสีและหลายขนาด',
    descriptionZH: '舒适有机棉T恤，多种颜色和尺码可选',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
    category: 'clothing',
    discount: 10,
    badge: 'NEW'
  },
  {
    id: 3,
    name: 'Stainless Steel Water Bottle',
    nameTH: 'กระบอกน้ำสแตนเลส',
    nameZH: '不锈钢水瓶',
    price: 19.99,
    priceTHB: 699,
    priceCNY: 145,
    description: 'Double-walled insulated water bottle keeps drinks cold for 24 hours',
    descriptionTH: 'กระบอกน้ำสแตนเลสผนังสองชั้น เก็บความเย็นได้นาน 24 ชั่วโมง',
    descriptionZH: '双层隔热不锈钢水瓶，保冷24小时',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop',
    category: 'accessories',
    discount: 0,
    badge: null
  },
  {
    id: 4,
    name: 'Mechanical Keyboard RGB',
    nameTH: 'คีย์บอร์ดแมคคานิคอล RGB',
    nameZH: '机械键盘 RGB',
    price: 49.99,
    priceTHB: 1799,
    priceCNY: 359,
    description: 'Premium mechanical keyboard with Cherry MX switches and customizable RGB lighting',
    descriptionTH: 'คีย์บอร์ดแมคคานิคอลระดับพรีเมียมพร้อมสวิตช์ Cherry MX และไฟ RGB ปรับแต่งได้',
    descriptionZH: '高端机械键盘，Cherry MX轴，可自定义RGB灯光',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop',
    category: 'electronics',
    discount: 20,
    badge: 'SALE'
  },
  {
    id: 5,
    name: 'Yoga Mat Premium',
    nameTH: 'เสื่อโยคะพรีเมียม',
    nameZH: '高级瑜伽垫',
    price: 34.99,
    priceTHB: 1299,
    priceCNY: 249,
    description: 'Non-slip yoga mat with extra cushioning and carrying strap included',
    descriptionTH: 'เสื่อโยคะกันลื่นพร้อมเบาะเสริมพิเศษ มีสายสะพายสำหรับพกพา',
    descriptionZH: '防滑瑜伽垫，加厚缓冲，附带便携背带',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop',
    category: 'fitness',
    discount: 0,
    badge: null
  },
  {
    id: 6,
    name: 'Smart Watch Fitness Tracker',
    nameTH: 'สมาร์ทวอทช์ติดตามสุขภาพ',
    nameZH: '智能健康手表',
    price: 89.99,
    priceTHB: 3299,
    priceCNY: 649,
    description: 'Track your heart rate, steps, and sleep with this waterproof smart watch',
    descriptionTH: 'ติดตามอัตราการเต้นของหัวใจ จำนวนก้าว และการนอนหลับ ด้วยสมาร์ทวอทช์กันน้ำ',
    descriptionZH: '防水智能手表，可追踪心率、步数和睡眠',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    category: 'electronics',
    discount: 25,
    badge: 'BEST'
  },
  {
    id: 7,
    name: 'Leather Crossbody Bag',
    nameTH: 'กระเป๋าสะพายข้างหนังแท้',
    nameZH: '真皮斜挎包',
    price: 59.99,
    priceTHB: 2199,
    priceCNY: 429,
    description: 'Genuine leather crossbody bag with adjustable strap and multiple compartments',
    descriptionTH: 'กระเป๋าสะพายข้างหนังแท้พร้อมสายปรับได้และช่องเก็บของหลายช่อง',
    descriptionZH: '真皮斜挎包，可调节肩带，多隔层设计',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop',
    category: 'accessories',
    discount: 0,
    badge: null
  },
  {
    id: 8,
    name: 'Running Shoes Pro',
    nameTH: 'รองเท้าวิ่งโปร',
    nameZH: '专业跑鞋',
    price: 74.99,
    priceTHB: 2799,
    priceCNY: 549,
    description: 'Lightweight running shoes with responsive cushioning and breathable mesh upper',
    descriptionTH: 'รองเท้าวิ่งน้ำหนักเบาพร้อมระบบรองรับแรงกระแทกและผ้าตาข่ายระบายอากาศ',
    descriptionZH: '轻量跑鞋，灵敏缓震，透气网面鞋面',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
    category: 'footwear',
    discount: 30,
    badge: 'FLASH'
  }
];

export const discountCodes = {
  'WELCOME10': { percent: 10, label: 'ส่วนลด 10%', maxDiscount: null, minOrder: 0 },
  'SAVE20': { percent: 20, label: 'ส่วนลด 20%', maxDiscount: 500, minOrder: 1000 },
  'FLASH50': { percent: 50, label: 'ส่วนลด 50%', maxDiscount: 1000, minOrder: 2000 },
  'FREESHIP': { percent: 0, label: 'ส่งฟรี', maxDiscount: null, minOrder: 500, freeShipping: true },
  'VIP15': { percent: 15, label: 'ส่วนลด 15% สำหรับสมาชิก VIP', maxDiscount: 300, minOrder: 0 }
};

export function applyDiscountCode(code, subtotal) {
  const upperCode = code.toUpperCase().trim();
  const discount = discountCodes[upperCode];

  if (!discount) {
    return { valid: false, message: 'โค้ดส่วนลดไม่ถูกต้อง' };
  }

  if (subtotal < discount.minOrder) {
    return { valid: false, message: `สั่งซื้อขั้นต่ำ ฿${discount.minOrder.toLocaleString()} สำหรับโค้ดนี้` };
  }

  let discountAmount = 0;
  if (discount.percent > 0) {
    discountAmount = (subtotal * discount.percent) / 100;
    if (discount.maxDiscount && discountAmount > discount.maxDiscount) {
      discountAmount = discount.maxDiscount;
    }
  }

  return {
    valid: true,
    code: upperCode,
    percent: discount.percent,
    label: discount.label,
    discountAmount: Math.round(discountAmount),
    freeShipping: discount.freeShipping || false,
    message: `${discount.label} (-฿${Math.round(discountAmount).toLocaleString()})`
  };
}

export function getDiscountedPrice(price, discountPercent) {
  if (!discountPercent || discountPercent <= 0) return null;
  return Math.round(price - (price * discountPercent) / 100);
}

export function getProductById(productId) {
  return products.find(product => product.id === productId);
}

export function getProductsByCategory(category) {
  if (!category) return products;
  return products.filter(product => product.category === category);
}
