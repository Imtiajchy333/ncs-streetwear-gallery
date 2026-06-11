import { Product, Order } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Shirtology Signature Minimalist Dropshoulder',
    nameBN: 'শার্টোলজি সিগনেচার মিনিমালিস্ট ড্রপশোল্ডার',
    description: 'Developed with 250 GSM ultra-dense compact combed cotton. Double-stitched neckline and relaxed shoulders for the ultimate clean streetwear silhouette.',
    descriptionBN: '২৫০ জিএসএম আল্ট্রা-ডেনস কম্বড কটনে বোনা প্রিমিয়াম ড্রপশোল্ডার টি-শার্ট। নিখুঁত সেলাই এবং ড্রপ-ফিটিং যা দিনের সাধারণ ব্যবহারে দেবে চমৎকার প্রিমিয়াম ভাইব।',
    price: 1190,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600',
    category: 'Dropshoulders',
    categoryBN: 'ড্রপ শোল্ডার',
    rating: 4.9,
    reviewsCount: 238,
    stock: 24,
    featured: true
  },
  {
    id: 'prod-2',
    name: 'Shirtology Vintage Disturbed Acid Wash Tee',
    nameBN: 'শার্টোলজি ভিন্টেজ ডিস্টার্বড অ্যাসিড ওয়াশ',
    description: 'Authentic stone-washed Heavyweight cotton with metal-head culture graphics. Relaxed streetwear texture, breathable and durable build.',
    descriptionBN: 'স্টোন-ওয়াশড এবং অ্যাসিড ফেড ফিনিशिंग হিল মেটাল গ্রাফিক গ্রেট কমফোর্ট টি-শার্ট। কলার লাইনে ডাবল নিডেল নকশা এবং হাই-এন্ড গ্রেঞ্জ লুক।',
    price: 1390,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=600',
    category: 'Oversized Tees',
    categoryBN: 'ওভারসাইজড টি-শার্ট',
    rating: 4.8,
    reviewsCount: 164,
    stock: 15,
    featured: true
  },
  {
    id: 'prod-3',
    name: 'Shirtology Cyberpunk Neon Dropshoulder',
    nameBN: 'শার্টোলজি সাইবারপাঙ্ক নিওন ড্রপশোল্ডার',
    description: 'High-density puff ink backend graphic on 100% heavy terry cotton. Eye-catching cyberpunk typography with skin-safe breathable neon inks.',
    descriptionBN: 'পেছনে হাই-ডেনসিটি ভাইব্রেন্ট নিওন স্ক্রিন-প্রিন্টে বোনা ইউনিক ড্রপ-শোল্ডার সাইবারপাঙ্ক কালেকশন। ১০০% প্রিমিয়াম সুতি সুতা ও ব্রিদেবল ইঙ্ক।',
    price: 1290,
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=600',
    category: 'Dropshoulders',
    categoryBN: 'ড্রপ শোল্ডার',
    rating: 4.7,
    reviewsCount: 112,
    stock: 18,
    featured: true
  },
  {
    id: 'prod-4',
    name: 'Shirtology Premium Pique Rib-Knit Polo',
    nameBN: 'শার্টোলজি লাক্সারি পিকেরিব নিট পোলো',
    description: 'Crafted with premium dual-ply cotton honeycomb structure, absolute comfort. Ribbed cuff detailing and an understated Shirtology tone-on-tone embroidery.',
    descriptionBN: 'দ্বি-স্তরের প্রিমিয়াম কম্বড সুতার পিল-ফ্রি হানিকম্ব পোলো শার্ট। বুকে শার্টোলজির সূক্ষ্ম মিনিমাল একই রঙের সুতার লোগো এমব্রয়ডারি ডিজাইন।',
    price: 1490,
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=600',
    category: 'Polo Shirts',
    categoryBN: 'পোলো শার্ট',
    rating: 4.9,
    reviewsCount: 182,
    stock: 32,
    featured: true
  },
  {
    id: 'prod-5',
    name: 'Shirtology Japanese Streetwear Cargo Pants',
    nameBN: 'শার্টোলজি ক্যাজুয়াল কার্গো ট্রাউজার',
    description: 'Deep heavy canvas cotton with smart-fit side utility pockets and adjustable ankle strings. Built for heavy aesthetic wear and versatility.',
    descriptionBN: 'উন্নত ক্যানভাস কটন ম্যাটেরিয়ালে তৈরি স্মার্ট ফিট স্ট্রিটওয়্যার মাল্টি-পকেট কার্গো প্যান্ট। কাস্টমাইজড কোমর ফিতা ও চমৎকার অ্যাংকলেট গ্রিপ।',
    price: 1850,
    image: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&q=80&w=600',
    category: 'Essential Basics',
    categoryBN: 'বেসিক টি-শার্ট',
    rating: 4.6,
    reviewsCount: 79,
    stock: 20,
    featured: true
  },
  {
    id: 'prod-6',
    name: 'Shirtology Tokyo Aesthetics Oversized Tee',
    nameBN: 'শার্টোলজি টোকিও অ্যাসথেটিকস ওভারসাইজড',
    description: 'Inked with authentic water-base screen illustration print. Rich vintage grey background on breathable structure cotton.',
    descriptionBN: 'আরামদায়ক ভারী কটনে ওয়াটার-বেইজড পিগমেন্ট দিয়ে প্রিন্ট করা চমৎকার টোকিও স্ট্রিট ল্যান্ডস্কেপ মোটিফ ওভারসাইজড টি-শার্ট।',
    price: 1350,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600',
    category: 'Oversized Tees',
    categoryBN: 'ওভারসাইজড টি-শার্ট',
    rating: 4.7,
    reviewsCount: 94,
    stock: 22,
    featured: false
  },
  {
    id: 'prod-7',
    name: 'Shirtology Essential Premium Pack (3-Pack)',
    nameBN: 'শার্টোলজি ক্রু বেসিক ৩টি কালার কম্বো সেট',
    description: 'A box set of three premium heavyweight solid colors: Carbon Obsidian, Bone Off-White, and Storm Charcoal. Your absolute daily luxurious armor.',
    descriptionBN: '৩টি অতি প্রয়োজনীয় ও হাই ডিমান্ড কালার (অবসিডিয়ান ব্ল্যাক, অফ-হোয়াইট এবং ডার্ক গ্রে) এর বেসিক হেভি ক্রুনেক প্যাক কম্বো সেট।',
    price: 2850,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=600',
    category: 'Essential Basics',
    categoryBN: 'বেসিক টি-শার্ট',
    rating: 4.8,
    reviewsCount: 143,
    stock: 14,
    featured: false
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    date: '2026-06-10',
    items: [
      {
        productName: 'Shirtology Signature Heavyweight Oversized Tee',
        productNameBN: 'শার্টোলজি সিগনেচার ওভারসাইজড টি-শার্ট',
        price: 1250,
        quantity: 2
      },
      {
        productName: 'Shirtology Minimalist Premium Pocket Tee',
        productNameBN: 'শার্টোলজি মিনিমালিস্ট পকেট টি-শার্ট',
        price: 1100,
        quantity: 1
      }
    ],
    total: 3600,
    status: 'Pending',
    paymentMethod: 'Stripe',
    customerName: 'Imtiaj Chowdhury',
    customerEmail: 'imtiajchowdhury333@gmail.com'
  },
  {
    id: 'ord-1002',
    date: '2026-06-08',
    items: [
      {
        productName: 'Shirtology Retro Vintage Acid Wash Tee',
        productNameBN: 'শার্টোলজি রেট্রো ভিন্টেজ অ্যাসিড ওয়াশ টি-শার্ট',
        price: 1350,
        quantity: 1
      }
    ],
    total: 1350,
    status: 'Delivered',
    paymentMethod: 'SSLCommerz',
    customerName: 'Muktadir Rahman',
    customerEmail: 'muktadir@gmail.com'
  }
];

// Backend Routing Structure Tree for nodejs + mongodb
export const FOLDER_STRUCTURE_DATA = [
  {
    path: 'my-shop-backend/ (Root)',
    type: 'dir',
    desc: 'Backend Node.js standard app root directory',
    descBN: 'ব্যাকএন্ড নোড জেএস অ্যাপের মূল ডিরেক্টরি'
  },
  {
    path: '├── config/',
    type: 'dir',
    desc: 'Database and third party configurations (MongoDB connection, stripe configs, etc.)',
    descBN: 'ডাটাবেস এবং থার্ড পার্টি কনফিগারেশন যেমন মনগোডিবি কানেকশন ও স্ট্রাইপ কনফিগ।'
  },
  {
    path: '│   ├── db.js',
    type: 'file',
    desc: 'Mongoose connection logic to MongoDB Atlas',
    descBN: 'মঙ্গুজ ব্যবহার করে মনগোডিবি এটলাসের কানেকশন লজিক।'
  },
  {
    path: '├── controllers/',
    type: 'dir',
    desc: 'Handles the request-response business logic for endpoints',
    descBN: 'প্রতিটি এন্ডপয়েন্টের বিজনেস লজিক হ্যান্ডেল করে।'
  },
  {
    path: '│   ├── authController.js',
    type: 'file',
    desc: 'Registration, Sign in, OTP, and Reset Password control handlers',
    descBN: 'ইউজার সাইনআপ, লগইন, ফরগট এবং রিসেট পাসওয়ার্ড কন্ট্রোলার।'
  },
  {
    path: '│   ├── productController.js',
    type: 'file',
    desc: 'Query products, search, category filter, Admin CRUD products',
    descBN: 'প্রোডাক্ট কুয়েরি, সার্চ, ক্যাটাগরি ফিল্টার এবং অ্যাডমিন CRUD প্রোডাক্টস।'
  },
  {
    path: '│   ├── cartController.js',
    type: 'file',
    desc: 'Database cart management for persistent users',
    descBN: 'ডাটাবেজে ইউজারের কার্ট আপডেট এবং সিনক্রোনাইজ করা।'
  },
  {
    path: '│   ├── paymentController.js',
    type: 'file',
    desc: 'Stripe Payment Intents or SSLCommerz session initiations',
    descBN: 'স্ট্রাইপ পেমেন্ট ইন্টেন্ট বা এসএসএলকমার্জ সেশন ক্রিয়েশন।'
  },
  {
    path: '│   └── orderController.js',
    type: 'file',
    desc: 'Order booking, tracing and status updates for users and admins',
    descBN: 'ইউজার ও অ্যাডমিনের জন্য অর্ডার বুকিং এবং স্ট্যাটাস ট্র্যাকিং।'
  },
  {
    path: '├── models/',
    type: 'dir',
    desc: 'Mongoose Database schemas definition for MongoDB',
    descBN: 'মনগোডিবির জন্য মঙ্গুজ স্কিমা বা মডেলসমূহ।'
  },
  {
    path: '│   ├── User.js',
    type: 'file',
    desc: 'User Schema (Name, Email, passwordHash, role: user/admin, wishlist)',
    descBN: 'ইউজার স্কিমা (নাম, ইমেইল, পাসওয়ার্ড হ্যাশ, রোল এবং উইশলিস্ট)।'
  },
  {
    path: '│   ├── Product.js',
    type: 'file',
    desc: 'Product description schema with price, inventory, images, category',
    descBN: 'প্রোডাক্ট স্কিমা (মূল্য, স্টক, ইমেজ, ক্যাটাগরি ইত্যাদি)।'
  },
  {
    path: '│   └── Order.js',
    type: 'file',
    desc: 'Order details Schema (Items list, shipping details, payment, transaction state)',
    descBN: 'অর্ডার বিবরণ ডেটা মডেল (প্রোডাক্ট তালিকা, পেমেন্ট, স্টেট ইত্যাদি)।'
  },
  {
    path: '├── middleware/',
    type: 'dir',
    desc: 'Express middlewares (Authentication checks, roles validations, global error handlers)',
    descBN: 'এক্সপ্রেস মিডলওয়্যার (অথেনটিকেশন যাচাই, অ্যাডমিন ভ্যালিডেশন, এরর হ্যান্ডলিং)।'
  },
  {
    path: '│   ├── authMiddleware.js',
    type: 'file',
    desc: 'JWT Token authentication and validation for private requests',
    descBN: 'জেডব্লিউটি টোকেন অথরাইজেশন যাচাইকরণ মিডলওয়্যার।'
  },
  {
    path: '│   └── adminMiddleware.js',
    type: 'file',
    desc: 'Protects admin only routes from general users',
    descBN: 'অ্যাডমিন রাউট সুরক্ষিত রাখার জন্য রোল ভেরিফিকেশন।'
  },
  {
    path: '├── routes/',
    type: 'dir',
    desc: 'Express routers splitting API paths cleanly',
    descBN: 'এক্সপ্রেস রাউটার যা বিভিন্ন এপিআই এন্ডপয়েন্ট বিভক্ত করে।'
  },
  {
    path: '│   ├── authRoutes.js',
    type: 'file',
    desc: 'Authentication endpoints mapping (/register, /login, /forgot-password)',
    descBN: 'সাইইনআপ, লগইন ইত্যাদি রাউট ম্যাপিং।'
  },
  {
    path: '│   ├── productRoutes.js',
    type: 'file',
    desc: 'Product endpoints mapping (Public and authenticated Admin CRUD endpoints)',
    descBN: 'প্রোডাক্ট রাউট ও অ্যাডমিন সিআরইউডি রাউট।'
  },
  {
    path: '│   └── orderRoutes.js',
    type: 'file',
    desc: 'Order endpoints mapping (/create, /history, /all-orders for admin)',
    descBN: 'অর্ডার ক্রিয়েশন, হিস্ট্রি এবং অ্যাডমিন অর্ডার টেম্পলেট রাউট।'
  },
  {
    path: '├── server.js',
    type: 'file',
    desc: 'Entry file. Prepares server, initiates database connection, mounts router and listens to port',
    descBN: 'মূল ফাইল। এক্সপ্রেস সার্ভার রেডি, ডাটাবেজ কানেক্ট এবং মিডলওয়্যার মাউন্ট করে।'
  },
  {
    path: '├── .env',
    type: 'file',
    desc: 'Environment secrets (PORT, MONGO_URI, JWT_SECRET, STRIPE_SECRET_KEY)',
    descBN: 'গোপন এনভায়রনমেন্ট ভ্যারিয়েবলস (ডাটাবেজ লিংক, পেমেন্ট চাবি ইত্যাদি)।'
  },
  {
    path: '└── package.json',
    type: 'file',
    desc: 'Metadata, scripts, and production server packages listing',
    descBN: 'প্যাকেজ মেটাডেটা, স্ক্রিপ্ট এবং ডিপেন্ডেন্সি তালিকা।'
  }
];

export const FRONTEND_STRUCTURE_DATA = [
  {
    path: 'my-shop-frontend/ (Root)',
    type: 'dir',
    desc: 'Vite React application directory'
  },
  {
    path: '├── src/components/',
    type: 'dir',
    desc: 'Isolated layout components (Navbar, Sidebar Filters, Modals, Admin components, Custom Product Cards)'
  },
  {
    path: '├── src/context/',
    type: 'dir',
    desc: 'Context Providers (AuthContext, CartContext, WishlistContext) managing shared global client states'
  },
  {
    path: '├── src/hooks/',
    type: 'dir',
    desc: 'Custom hooks (e.g., useFetchProducts, useLocalStorage) for cleaner side effects'
  },
  {
    path: '├── src/pages/',
    type: 'dir',
    desc: 'Primary page containers (Homepage, ProductCatalog, ProductDetails, WishlistPage, AdminDashboard, CheckoutPage)'
  },
  {
    path: '├── src/App.tsx',
    type: 'file',
    desc: 'The centralized router and layout wrapper of the application'
  },
  {
    path: '└── package.json',
    type: 'file',
    desc: 'Frontend package manager configuration'
  }
];

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  endpoint: string;
  description: string;
  descriptionBN: string;
  auth: 'Public' | 'User JWT' | 'Admin JWT';
}

export const API_ENDPOINTS: ApiEndpoint[] = [
  // Auth endpoints
  {
    method: 'POST',
    endpoint: '/api/auth/signup',
    description: 'Registers a new shopper and generates password hash.',
    descriptionBN: 'নতুন কাস্টমার সাইনআপ/রেজিস্টার করে পাসওয়ার্ড হ্যাশ তৈরি করা।',
    auth: 'Public'
  },
  {
    method: 'POST',
    endpoint: '/api/auth/login',
    description: 'Verifies shopper credentials and returns JWT Bearer token.',
    descriptionBN: 'লগইন তথ্য যাচাই করে ইউজারকে একটি জেডব্লিউটি টোকেন প্রদান করা।',
    auth: 'Public'
  },
  {
    method: 'POST',
    endpoint: '/api/auth/forgot-password',
    description: 'Sends password reset linked tokens over registered email ID.',
    descriptionBN: 'রেজিস্টার্ড ইমেইল আইডিতে পাসওয়ার্ড রিসেট লিংক বা ওটিপি টেম্পলেট পাঠানো।',
    auth: 'Public'
  },
  {
    method: 'POST',
    endpoint: '/api/auth/reset-password',
    description: 'Validates reset token and modifies password with encrypted credentials.',
    descriptionBN: 'পাসওয়ার্ড রিসেট টোকেন বা ওটিপি ভেরিফাই করে পাসওয়ার্ড আপডেট করা।',
    auth: 'Public'
  },
  // Product endpoints
  {
    method: 'GET',
    endpoint: '/api/products',
    description: 'Retrieves all available items with active paginations, category and price queries and search keywords.',
    descriptionBN: 'সার্চ কিওয়ার্ড, ক্যাটাগরি এবং প্রাইস ফিল্টারসহ সব প্রোডাক্টস ডাটা রিটার্ন করা।',
    auth: 'Public'
  },
  {
    method: 'GET',
    endpoint: '/api/products/:id',
    description: 'Fetch detailed single product specifications.',
    descriptionBN: 'একটি নির্দিষ্ট প্রোডাক্টের সম্পূর্ণ বর্ণনা আইডিসহ খুঁজে নেয়া।',
    auth: 'Public'
  },
  {
    method: 'POST',
    endpoint: '/api/products',
    description: 'Create a new product inside the system.',
    descriptionBN: 'নতুন প্রোডাক্ট সিস্টেমে যুক্ত করা (কেবলমাত্র অ্যাডমিনরা করতে পারবেন)।',
    auth: 'Admin JWT'
  },
  {
    method: 'PUT',
    endpoint: '/api/products/:id',
    description: 'Modify dynamic parameters of the database product details.',
    descriptionBN: 'একটি নির্দিষ্ট প্রোডাক্টের তথ্য এডিট বা আপডেট করা।',
    auth: 'Admin JWT'
  },
  {
    method: 'DELETE',
    endpoint: '/api/products/:id',
    description: 'Removes the product from active index lists.',
    descriptionBN: 'ডাটাবেস থেকে একটি প্রোডাক্ট স্থায়ীভাবে ডিলিট বা মুছে ফেলা।',
    auth: 'Admin JWT'
  },
  // Order & Checkout endpoints
  {
    method: 'POST',
    endpoint: '/api/payments/create-intent',
    description: 'Initializes dynamic Stripe Payment Session or returns client secrets.',
    descriptionBN: 'স্ট্রাইপের পেমেন্ট সিক্রেট ইন্টেন্ট অথবা পেমেন্ট গেটওয় সেশন ইনিশিয়েট করা।',
    auth: 'User JWT'
  },
  {
    method: 'POST',
    endpoint: '/api/orders',
    description: 'Locks selected products into orders database and binds with paid transaction logs.',
    descriptionBN: 'নতুন কমপ্লিট করা বা পেন্ডিং অর্ডারের রেকর্ড ডাটাবেজে লক করা।',
    auth: 'User JWT'
  },
  {
    method: 'GET',
    endpoint: '/api/orders/my-orders',
    description: 'Fetch historical purchase ledger for currently authenticated profile.',
    descriptionBN: 'লগ-ইন থাকা ইউজারের পূর্বের সমস্ত অর্ডারের একটি তালিকা রিটার্ন করা।',
    auth: 'User JWT'
  },
  {
    method: 'GET',
    endpoint: '/api/orders/all-orders',
    description: 'Access complete client ordered index with state alterations.',
    descriptionBN: 'অ্যাডমিনের জন্য সমস্ত কাস্টমারদের অর্ডারের তালিকা স্ট্যাটাসসহ খুঁজে দেখা।',
    auth: 'Admin JWT'
  },
  {
    method: 'PUT',
    endpoint: '/api/orders/:id/status',
    description: 'Allows supervisors to alter order lifecycle status (Pending to Shipped/Delivered).',
    descriptionBN: 'অর্ডারের ডেলিভারি স্ট্যাটাস পরিবর্তন করা (যেমন: Pending -> Shipped/Delivered)।',
    auth: 'Admin JWT'
  }
];

export interface RoadmapPhase {
  phase: string;
  title: string;
  titleBN: string;
  duration: string;
  durationBN: string;
  steps: string[];
  stepsBN: string[];
  tips: string;
  tipsBN: string;
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    title: 'Project Setup & Design Initialization',
    titleBN: 'প্রজেক্ট সেটআপ ও ডিজাইন পরিকল্পনা',
    duration: 'Week 1',
    durationBN: 'সপ্তাহ ১',
    steps: [
      'Initialize Git repo, node structure, setup Express.js server boilerplate.',
      'Configure Mongoose Connection instance linking to MongoDB Atlas database.',
      'Design user experience journey, database schemas blueprints, and wireframe views.',
      'Configure Tailwind CSS alongside primary font configurations like Inter and Hind Siliguri.'
    ],
    stepsBN: [
      'গিট রেপো, ব্যাকএন্ড স্ট্রাকচার এবং এক্সপ্রেস সার্ভার ব্রয়লারপ্লেট সাজানো।',
      'মঙ্গুজ কানেকশন দিয়ে মঙ্গোডিবি এটলাসের ফ্রিতে তৈরি ক্লাস্টার ইন্টিগ্রেট করা।',
      'ইউজার এক্সপেরিয়েন্স, ডাটাবেজ মডেলে স্ক্রিপ্ট এবং প্রোডাক্ট ইআর ডায়াগ্রাম চূড়ান্ত করা।',
      'টেলউইন্ড সিএসএস এর সাথে বাংলা "হিন্দ শিলিগুড়ি" ও ইংরেজি "Inter" ফন্ট সেটআপ করা।'
    ],
    tips: 'Define clear configuration modules helper to keep DB secrets out from shared workspace code.',
    tipsBN: 'এনভায়রনমেন্ট ভ্যারিয়েবল সতর্কভাবে হ্যান্ডেল করুন যাতে গিটহাবে কোনো সিক্রেট ফাঁস না হয়।'
  },
  {
    phase: 'Phase 2',
    title: 'Model Database Blueprints & User Authentication',
    titleBN: 'ডাটাবেস স্ক্রিনিং ও ইউজার অথেন্টিকেশন',
    duration: 'Week 2',
    durationBN: 'সপ্তাহ ২',
    steps: [
      'Create dynamic mongoose schemas (User, Product, Order schemas with validators).',
      'Install bcryptjs library for securely hashing user raw password values.',
      'Generate JWT JSON token payloads to authenticate and sign public connections.',
      'Implement Signup, Login, and Forgot Password middleware inside controller actions.'
    ],
    stepsBN: [
      'মনগোডিবির জন্য ভ্যালিডেটরসহ মঙ্গুজ মডেল (User, Product, Order) তৈরি করা।',
      'ইউজারের প্লেইন পাসওয়ার্ড হ্যাশ করে রাখার জন্য bcryptjs প্যাকেজ ইনস্টল করা।',
      'ইউজার সেশন চেনার ও ভেরিফাইয়ের জন্য জেডব্লিউটি (JSON Web Token) ইন্টিগ্রেশন।',
      'কন্ট্রোলারে কাস্টম সাইনআপ, লগইন এবং ওটিপি ভিত্তিক রিসেট পাসওয়ার্ড লজিক সম্পন্ন করা।'
    ],
    tips: 'Store JWT Token value inside secure, HTTP-Only cookies to protect users against XSS vulnerabilities.',
    tipsBN: 'XSS অ্যাটাক রুখতে জেডব্লিউটি টোকেন ব্রাউজারের লোকালস্টোরেজের বদলে HTTP-Only কুকিতে সেট করুন।'
  },
  {
    phase: 'Phase 3',
    title: 'API Development & Filtering Utilities',
    titleBN: 'সার্চ ফিল্টারিং ও প্রধান ডেভেলপমেন্ট এপিআই',
    duration: 'Week 3',
    durationBN: 'সপ্তাহ ৩',
    steps: [
      'Build product index CRUD operations endpoints (/products, search, add, delete).',
      'Configure regular expression based search with category selectors and range pricing filters.',
      'Store Cart state on the database side for authenticated users to persist between devices.',
      'Use Express middlewares to enforce secure JWT access and admin boundary controls.'
    ],
    stepsBN: [
      'প্রোডাক্ট লিস্ট তৈরি, সার্চ এবং মডিফাইয়ের জন্য CRUD এন্ডপয়েন্ট ডিজাইন করা।',
      'রিকেক্স (Regex) সার্চ, ক্যাটাগরি ফিল্টার এবং মিনিমাম ও ম্যাক্সিমাম প্রাইস সিলেকশন তৈরি।',
      'ইউজারের শপিং কার্ট ডাটাবেজে স্টোর করা যাতে যেকোনো ডিভাইস থেকে কার্ট সংরক্ষিত থাকে।',
      'কাস্টম এক্সপ্রেস মিডলওয়্যার ব্যবহার করে ইউজার ও অ্যাডবোর্ডের সিকিউর বাউন্ডারি তৈরি।'
    ],
    tips: 'Use indexing on searched database keys in MongoDB (like name and category) to speed up performance.',
    tipsBN: 'মনগোডিবি-তে সার্চের গতি বৃদ্ধির জন্য প্রোডাক্টের নাম এবং ক্যাটাগরিতে Mongoose Indexing ব্যবহার করুন।'
  },
  {
    phase: 'Phase 4',
    title: 'Secure Merchant Gateway Integration',
    titleBN: 'পেমেন্ট গেটওয়ে ইন্টিগ্রেশন',
    duration: 'Week 4',
    durationBN: 'সপ্তাহ ৪',
    steps: [
      'Install Stripe NPM libraries or prepare SSLCommerz merchant webhook parameters.',
      'Create custom /api/payments/create-intent route returning signed Payment Intent payload.',
      'Configure webhooks handlers to respond to successful events (payment.succeeded).',
      'Update Order model states to Paid and capture transactional ID tracking directly.'
    ],
    stepsBN: [
      'স্ট্রাইপ এনপিএম লাইব্রেরি ইনস্টল অথবা এসএসএলকমার্জ মার্চেন্ট ওয়েব হুক স্ক্রিপ্ট সেট করা।',
      'পেমেন্ট সিক্রেট ইন্টেন্ট বা সেশন জেনারেট করতে /api/payments/create-intent রাউট গঠন।',
      'পেমেন্ট সম্পূর্ণ ট্র্যাকিংয়ের জন্য ওয়েব হুক (Webhook) ইন্টিগ্রেট করা।',
      'পেমেন্ট সফল হলে অর্ডার স্ট্যাটাস সরাসরি "Paid"-এ কনভার্ট করা ও ট্রানজেকশন আইডি স্টোর করা।'
    ],
    tips: 'Always process purchase math on the backend. Never rely on price input sent from client requests.',
    tipsBN: 'পেমেন্টের হিসাব সবসময় ব্যাকএন্ডে করুন। ফ্রন্টএন্ড থেকে পাঠানো প্রাইস কখনো অন্ধভাবে বিশ্বাস করবেন না।'
  },
  {
    phase: 'Phase 5',
    title: 'Admin Analytics Portal & Production Deployments',
    titleBN: 'অ্যাডমিন ড্যাশবোর্ড ও ক্লাউডে ডিপ্লয়মেন্ট',
    duration: 'Week 5',
    durationBN: 'সপ্তাহ ৫',
    steps: [
      'Create high contrast interactive Admin Dashboards displaying total sales, product stats, and pending deliveries.',
      'Construct intuitive forms to insert new stock items, edit product text, or instantly delete items.',
      'Configure server build commands (npm run build) alongside continuous deployment rules globally.',
      'Configure Cloud tools (Render, Vercel, or Heroku alongside Mongo Atlas) to host the website live.'
    ],
    stepsBN: [
      'অ্যাডমিনের জন্য মোট সেলস, মোট ইউজার ও পেন্ডিং অর্ডারের ইন্টারঅ্যাক্টিভ ভিজ্যুয়াল স্ট্যাটস গঠন।',
      'নতুন প্রোডাক্ট লিস্টিং অ্যাড করা, এডিট করা অথবা কোনো প্রোডাক্ট ডিলিট করার ফর্ম হ্যান্ডেল করা।',
      'সার্ভার বিল্ড কমান্ড এবং কোড সিঙ্কিং নিশ্চিত করার সিআই/সিডি স্ক্রিপ্ট সাজানো।',
      'অ্যাপ্লিকেশনটি লাইভ করতে Render, AWS বা Vercel হোস্টিংয়ে MongoDB Atlas কানেক্ট করে লাইভ করা।'
    ],
    tips: 'Limit file uploads directly to specialized asset servers (such as Cloudinary or AWS S3 buckets).',
    tipsBN: 'সার্ভারে ইমেজ ডিরেক্ট স্টোর না করে Cloudinary অথবা AWS S3 বাকেট ব্যবহার করুন।'
  }
];
