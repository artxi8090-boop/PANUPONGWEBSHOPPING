/**
 * Secure Storage Module
 *
 * ใช้ Web Crypto API (AES-GCM) สำหรับเข้ารหัสข้อมูลก่อนเก็บใน localStorage
 * ป้องกันข้อมูลรั่วไหลจากการอ่าน localStorage โดยตรง
 */

const STORAGE_KEYS = {
  ADDRESS: 'panupong_addr_data',
  SALT: 'panupong_addr_salt',
  IV: 'panupong_addr_iv'
};

/**
 * สร้าง key สำหรับเข้ารหัสจาก device fingerprint
 * ใช้ค่าที่ไม่เปลี่ยนแปลง + salt สุ่ม
 */
async function deriveKey() {
  const encoder = new TextEncoder();

  // ดึง salt ที่เก็บไว้ หรือสร้างใหม่
  let saltHex = localStorage.getItem(STORAGE_KEYS.SALT);
  let salt;

  if (saltHex) {
    salt = hexToBytes(saltHex);
  } else {
    salt = crypto.getRandomValues(new Uint8Array(16));
    localStorage.setItem(STORAGE_KEYS.SALT, bytesToHex(salt));
  }

  // สร้าง key material จาก navigator properties ที่คงที่
  const keyMaterial = await getKeyMaterial();

  // ใช้ PBKDF2 เพื่อ derive key
  const baseKey = await crypto.subtle.importKey(
    'raw',
    keyMaterial,
    'PBKDF2',
    false,
    ['deriveBits', 'deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: 100000,
      hash: 'SHA-256'
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * สร้าง key material จาก browser properties
 */
async function getKeyMaterial() {
  const encoder = new TextEncoder();

  // ใช้ค่าที่คงที่ใน browser นี้
  const components = [
    navigator.userAgent,
    navigator.language,
    navigator.platform,
    screen.width.toString(),
    screen.height.toString(),
    new Date().getTimezoneOffset().toString()
  ];

  const rawKey = components.join('|');

  // Hash เพื่อสร้าง key material ที่สม่ำเสมอ
  const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(rawKey));
  return new Uint8Array(hashBuffer);
}

/**
 * เข้ารหัสข้อมูล
 */
async function encryptData(data) {
  const key = await deriveKey();
  const encoder = new TextEncoder();
  const iv = crypto.getRandomValues(new Uint8Array(12));

  const encrypted = await crypto.subtle.encrypt(
    {
      name: 'AES-GCM',
      iv: iv
    },
    key,
    encoder.encode(JSON.stringify(data))
  );

  // เก็บ iv ไว้สำหรับถอดรหัส
  localStorage.setItem(STORAGE_KEYS.IV, bytesToHex(iv));

  return bytesToHex(new Uint8Array(encrypted));
}

/**
 * ถอดรหัสข้อมูล
 */
async function decryptData(encryptedHex) {
  try {
    const key = await deriveKey();
    const ivHex = localStorage.getItem(STORAGE_KEYS.IV);

    if (!ivHex) return null;

    const iv = hexToBytes(ivHex);
    const encryptedData = hexToBytes(encryptedHex);

    const decrypted = await crypto.subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: iv
      },
      key,
      encryptedData
    );

    const decoder = new TextDecoder();
    return JSON.parse(decoder.decode(decrypted));
  } catch (error) {
    console.error('[SecureStorage] Decryption failed:', error);
    return null;
  }
}

/**
 * บันทึกข้อมูลแบบเข้ารหัส
 */
async function saveSecure(data) {
  try {
    const encrypted = await encryptData(data);
    localStorage.setItem(STORAGE_KEYS.ADDRESS, encrypted);
    return true;
  } catch (error) {
    console.error('[SecureStorage] Save failed:', error);
    return false;
  }
}

/**
 * โหลดข้อมูลแบบถอดรหัส
 */
async function loadSecure() {
  try {
    const encrypted = localStorage.getItem(STORAGE_KEYS.ADDRESS);
    if (!encrypted) return null;

    return await decryptData(encrypted);
  } catch (error) {
    console.error('[SecureStorage] Load failed:', error);
    return null;
  }
}

/**
 * ลบข้อมูล
 */
function clearSecure() {
  localStorage.removeItem(STORAGE_KEYS.ADDRESS);
  localStorage.removeItem(STORAGE_KEYS.SALT);
  localStorage.removeItem(STORAGE_KEYS.IV);
}

/**
 * แปลง bytes เป็น hex string
 */
function bytesToHex(bytes) {
  return Array.from(bytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * แปลง hex string เป็น bytes
 */
function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substr(i, 2), 16);
  }
  return bytes;
}

export const SecureStorage = {
  save: saveSecure,
  load: loadSecure,
  clear: clearSecure,
  STORAGE_KEYS
};
