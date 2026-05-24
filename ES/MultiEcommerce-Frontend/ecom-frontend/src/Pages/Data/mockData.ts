export type Product = {
  id: string
  title: string
  price: number
  mrp?: number
  category: string
  image: string
  rating: number
  stock: number
  deliveryEta?: string
  sellerName?: string
  type: 'b2c' | 'b2b' | 'qcommerce' | 'c2c'
}

export type Service = {
  id: string
  name: string
  category: string
  title: string
  rate: string
  verified: boolean
  rating: number
  skills: string[]
}

export const categoriesB2C = [
  'Mobiles',
  'Electronics',
  'Fashion',
  'Home',
  'Books',
  'Beauty',
]

export const categoriesQ = [
  'Fruits',
  'Vegetables',
  'Rice & Atta',
  'Dairy',
  'Snacks',
  'Personal Care',
]

export const products: Product[] = [
  {
    id: 'b2c-1',
    title: 'Wireless Headphones',
    price: 1499,
    mrp: 2499,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/headphone/600/600',
    rating: 4.4,
    stock: 20,
    type: 'b2c',
  },
  {
    id: 'b2c-2',
    title: 'Men Solid Cotton Shirt',
    price: 799,
    mrp: 1299,
    category: 'Fashion',
    image: 'https://picsum.photos/seed/shirt/600/600',
    rating: 4.2,
    stock: 15,
    type: 'b2c',
  },
  {
    id: 'b2c-3',
    title: 'Smartphone 6GB/128GB',
    price: 15999,
    mrp: 18999,
    category: 'Mobiles',
    image: 'https://picsum.photos/seed/phone/600/600',
    rating: 4.5,
    stock: 10,
    type: 'b2c',
  },

  // B2B
  {
    id: 'b2b-1',
    title: 'Wholesale Cotton T-Shirts (Pack of 50)',
    price: 5999,
    category: 'Fashion',
    image: 'https://picsum.photos/seed/b2bshirt/600/600',
    rating: 4.3,
    stock: 999,
    sellerName: 'RK Garments',
    type: 'b2b',
  },
  {
    id: 'b2b-2',
    title: 'Bulk LED Bulbs (Box of 100)',
    price: 3499,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/bulb/600/600',
    rating: 4.1,
    stock: 999,
    sellerName: 'BrightLite Traders',
    type: 'b2b',
  },

  // Q-Commerce
  {
    id: 'q-1',
    title: 'Toothpaste 200g',
    price: 99,
    category: 'Personal Care',
    image: 'https://picsum.photos/seed/toothpaste/600/600',
    rating: 4.6,
    stock: 50,
    deliveryEta: '10-20 mins',
    type: 'qcommerce',
  },
  {
    id: 'q-2',
    title: '1kg Rice',
    price: 79,
    category: 'Rice & Atta',
    image: 'https://picsum.photos/seed/rice/600/600',
    rating: 4.4,
    stock: 100,
    deliveryEta: '15-30 mins',
    type: 'qcommerce',
  },
  {
    id: 'q-3',
    title: 'Fresh Tomatoes 1kg',
    price: 49,
    category: 'Vegetables',
    image: 'https://picsum.photos/seed/tomato/600/600',
    rating: 4.2,
    stock: 80,
    deliveryEta: '10-25 mins',
    type: 'qcommerce',
  },

  // C2C
  {
    id: 'c2c-1',
    title: 'Used iPhone (Good Condition)',
    price: 12999,
    category: 'Mobiles',
    image: 'https://picsum.photos/seed/usediphone/600/600',
    rating: 4.0,
    stock: 1,
    type: 'c2c',
  },
  {
    id: 'c2c-2',
    title: 'Second-hand Study Table',
    price: 1999,
    category: 'Home',
    image: 'https://picsum.photos/seed/table/600/600',
    rating: 4.1,
    stock: 1,
    type: 'c2c',
  },
]

export const services: Service[] = [
  {
    id: 's-1',
    name: 'Arun',
    category: 'Technology & IT',
    title: 'Full Stack Web Developer',
    rate: '₹800/hr',
    verified: true,
    rating: 4.8,
    skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
  },
  {
    id: 's-2',
    name: 'Meera',
    category: 'Creative & Design',
    title: 'Graphic Designer',
    rate: '₹600/hr',
    verified: true,
    rating: 4.7,
    skills: ['Branding', 'UI Design', 'Figma', 'Illustration'],
  },
  {
    id: 's-3',
    name: 'Rahul',
    category: 'Marketing & Business',
    title: 'SEO/SEM Specialist',
    rate: '₹700/hr',
    verified: true,
    rating: 4.6,
    skills: ['SEO', 'Google Ads', 'Analytics', 'Content'],
  },
  {
    id: 's-4',
    name: 'Kavya',
    category: 'Others',
    title: 'Event Management',
    rate: '₹900/hr',
    verified: false,
    rating: 4.2,
    skills: ['Planning', 'Vendor Mgmt', 'Execution'],
  },
]
