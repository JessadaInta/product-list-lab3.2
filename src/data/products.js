// src/data/products.js
export const categories = [
    { id: 'all', name: 'ทั้งหมด' },
    { id: 'electronics', name: 'อิเล็กทรอนิกส์' },
    { id: 'clothing', name: 'เสื้อผ้า' },
    { id: 'books', name: 'หนังสือ' }
];

// เพิ่ม originalPrice และ discount
export const products = [
    {
        id: 1,
        name: 'iPhone 17 Pro',
        category: 'electronics',
        price: 45900,
        originalPrice: 49900,
        discount: 8, // %
        image: 'https://placehold.co/300x300/007bff/ffffff?text=iPhone+15',
        description: 'สมาร์ทโฟนล่าสุดจาก Apple',
        inStock: true,
        rating: 3.9
    },
    {
        id: 2,
        name: 'เสื้อยืดผ้าฝ้าย',
        category: 'clothing',
        price: 299,
        originalPrice: 350,
        discount: 15,
        image: 'https://placehold.co/300x300/ffc107/000000?text=T-Shirt',
        description: 'เสื้อยืดผ้าฝ้าย 100% นุ่มสบาย',
        inStock: true,
        rating: 4.0
    },
    {
        id: 3,
        name: 'หนังสือ React.js Guide',
        category: 'books',
        price: 650,
        originalPrice: 650,
        discount: 0,
        image: 'https://placehold.co/300x300/17a2b8/ffffff?text=React+Book',
        description: 'คู่มือเรียนรู้ React.js ฉบับสมบูรณ์',
        inStock: false,
        rating: 4.7
    },
    {
        id: 4,
        name: 'หนังสือปรัชญา',
        category: 'books',
        price: 250,
        originalPrice: 300,
        discount: 17,
        image: 'https://placehold.co/300x300/17a2b8/fffff?text=Book',
        description: 'ปรัชญาชีวิตสำหรับทุกเพศทุกวัย',
        inStock: true,
        rating: 5.0
    },
    {
        id: 5,
        name: 'Razer BlackWidow V4 X',
        category: 'electronics',
        price: 6540,
        originalPrice: 7000,
        discount: 6,
        image: 'https://placehold.co/300x300/17a2b8/001000?text=Keyboard',
        description: 'limited edition collaboration keyboard ',
        inStock: false,
        rating: 5.0
    },
    {
        id: 6,
        name: 'yued pao',
        category: 'clothing',
        price: 150,
        originalPrice: 180,
        discount: 17,
        image: 'https://placehold.co/300x300/17a2b8/ffffff?text=T-shrit',
        description: 'เสื้อยืดสำหรับทุกวัย',
        inStock: false,
        rating: 4.8
    }
];
