import React, { useState, useEffect } from 'react';
import { ShoppingCart, Heart, Search, Menu, X, MapPin, MessageCircle, Send, Minimize2, Globe, ChevronUp, Clock, User } from 'lucide-react';

const FacebookIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const TikTokIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
  </svg>
);

const languageOptions = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'zh', label: '中文', short: '中文' },
  { code: 'ms', label: 'Melayu', short: 'MS' },
];

const JewelleryStore = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [chatOpen, setChatOpen] = useState(false);
  const [language, setLanguage] = useState('en');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [email, setEmail] = useState('');

  const translations = {
    en: {
      home: 'Home',
      about: 'About Us',
      collections: 'Collections',
      shop: 'Shop',
      contact: 'Contact',
      heroine: 'Timeless Beauty, Crafted with Heart',
      subheading: 'Discover authentic 916 and 999 gold jewellery designed to celebrate life\'s precious moments.',
      shopNow: 'Shop Now',
      whatsappEnquiry: 'WhatsApp Inquiry',
      featured: 'Featured Collections',
      newArrivals: 'New Arrivals',
      whyChoose: 'Why Choose XIN LIAN GOLD JEWELLERY',
      genuine: 'Genuine 916 & 999 Gold',
      transparentPrice: 'Transparent Pricing',
      craftsmanship: 'Quality Craftsmanship',
      service: 'Friendly Customer Service',
      installment: 'Convenient CCM Installment',
      addCart: 'Add to Cart',
      buyNow: 'Buy Now',
      viewDetails: 'View Details',
      aboutText: 'At XIN LIAN GOLD JEWELLERY, we pride ourselves on offering authentic, beautifully crafted gold jewellery.',
      visitStore: 'Visit Us Today',
      visitOurStore: 'Visit Our Store',
      openDaily: 'Open Daily',
      storeHours: '10:00 AM – 7:15 PM',
      whatsappCall: 'WhatsApp / Call',
      whatsappLabel: 'WhatsApp',
      customerService: 'Customer Service',
      storeLocation: 'Store Location',
      customerEnquiries: 'Have Questions?',
      messageNow: 'Message Now',
      callUs: 'Call Us',
      followUs: 'Follow Us',
      tiktokFollow: 'Follow us on TikTok @xinliangoldjewellery for new arrivals and gold jewellery updates.',
      tiktokBtn: 'Follow on TikTok',
      sendMessage: 'Send Message',
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      assistant: 'XIN LIAN GOLD Assistant',
      online: 'Online',
      typeMessage: 'Type message...',
      specialOffer: 'Special Offer',
      bannerTagline: 'Authentic Gold Jewellery',
      subscribe: 'Join Our Members',
      subscribeDesc: 'Want to stay updated with our latest gold collections and special offers?',
      subscribeBtn: 'WhatsApp Us',
      subscribeNote: 'WhatsApp us and we\'ll keep you informed.',
      ourStory: 'Our Story',
      goldGuide: 'Gold Jewellery Guide',
      careGuide: 'Care & Maintenance',
      backToTop: 'Back to Top',
      rating: 'Rating',
      search: 'Search products...',
      noResults: 'No products found',
      premium: 'Premium Quality',
      exclusive: 'Exclusive Designs',
      paymentMethods: 'Payment Methods',
      payCash: 'Cash',
      payBankTransfer: 'Bank Transfer',
      payDebitCard: 'Debit Card',
      payCreditCard: 'Credit Card',
      payDuitNow: 'QR DuitNow',
      col916: '916 Gold Jewellery',
      col999: '999 Gold Jewellery',
      colRings: 'Gold Rings',
      colBracelets: 'Gold Bracelets',
      colNecklaces: 'Gold Necklaces',
      colEarrings: 'Gold Earrings',
      colAll: 'All'
    },
    zh: {
      home: '首页',
      about: '关于我们',
      collections: '系列',
      shop: '店铺',
      contact: '联系',
      heroine: '永恒之美，用心打造',
      subheading: '发现精心设计的真正916和999纯金珠宝，庆祝生活中的珍贵时刻。',
      shopNow: '现在购物',
      whatsappEnquiry: 'WhatsApp 询询',
      featured: '精选系列',
      newArrivals: '最新产品',
      whyChoose: '为什么选择 XIN LIAN GOLD JEWELLERY',
      genuine: '真正的916和999黄金',
      transparentPrice: '透明定价',
      craftsmanship: '优质工艺',
      service: '友好的客户服务',
      installment: '便捷的CCM分期付款',
      addCart: '加入购物车',
      buyNow: '立即购买',
      viewDetails: '查看详情',
      aboutText: '在XIN LIAN GOLD JEWELLERY，我们为提供真正精心打造的纯金珠宝而自豪。',
      visitStore: '今天就来访',
      visitOurStore: '到访本店',
      openDaily: '每日营业',
      storeHours: '10:00 AM – 7:15 PM',
      whatsappCall: 'WhatsApp / 致电',
      whatsappLabel: 'WhatsApp',
      customerService: '客服',
      storeLocation: '店铺位置',
      customerEnquiries: '有问题吗？',
      messageNow: '立即留言',
      callUs: '致电我们',
      followUs: '关注我们',
      tiktokFollow: '在 TikTok 关注 @xinliangoldjewellery，获取新品和黄金首饰最新资讯。',
      tiktokBtn: '关注 TikTok',
      sendMessage: '发送信息',
      name: '名字',
      email: '电子邮件',
      subject: '主题',
      message: '信息',
      assistant: 'XIN LIAN GOLD 助手',
      online: '在线',
      typeMessage: '输入信息...',
      specialOffer: '特别优惠',
      bannerTagline: '正品黄金首饰',
      subscribe: '加入会员',
      subscribeDesc: '想第一时间了解我们的最新黄金系列和特别优惠吗？',
      subscribeBtn: 'WhatsApp 我们',
      subscribeNote: 'WhatsApp 联系我们，我们会及时为您更新。',
      ourStory: '我们的故事',
      goldGuide: '黄金珠宝指南',
      careGuide: '保养与维护',
      backToTop: '返回顶部',
      rating: '评分',
      search: '搜索产品...',
      noResults: '未找到产品',
      premium: '高级品质',
      exclusive: '独家设计',
      paymentMethods: '付款方式',
      payCash: '现金',
      payBankTransfer: '银行转账',
      payDebitCard: '借记卡',
      payCreditCard: '信用卡',
      payDuitNow: 'QR DuitNow',
      col916: '916黄金珠宝',
      col999: '999黄金珠宝',
      colRings: '黄金戒指',
      colBracelets: '黄金手镯',
      colNecklaces: '黄金项链',
      colEarrings: '黄金耳环',
      colAll: '全部'
    },
    ms: {
      home: 'Utama',
      about: 'Tentang Kami',
      collections: 'Koleksi',
      shop: 'Kedai',
      contact: 'Hubungi',
      heroine: 'Keindahan Abadi, Dibuat dengan Hati',
      subheading: 'Temukan perhiasan emas 916 dan 999 yang asli dan dirancang dengan indah.',
      shopNow: 'Belanja Sekarang',
      whatsappEnquiry: 'Pertanyaan WhatsApp',
      featured: 'Koleksi Unggulan',
      newArrivals: 'Kedatangan Terbaru',
      whyChoose: 'Mengapa Pilih XIN LIAN GOLD JEWELLERY',
      genuine: 'Emas 916 & 999 Asli',
      transparentPrice: 'Harga Transparan',
      craftsmanship: 'Keahlian Berkualitas',
      service: 'Layanan Pelanggan yang Ramah',
      installment: 'Cicilan CCM Yang Mudah',
      addCart: 'Tambah ke Keranjang',
      buyNow: 'Beli Sekarang',
      viewDetails: 'Lihat Detail',
      aboutText: 'Di XIN LIAN GOLD JEWELLERY, kami bangga menawarkan perhiasan emas asli.',
      visitStore: 'Kunjungi Kami Hari Ini',
      visitOurStore: 'Lawati Kedai Kami',
      openDaily: 'Buka Setiap Hari',
      storeHours: '10:00 AM – 7:15 PM',
      whatsappCall: 'WhatsApp / Panggilan',
      whatsappLabel: 'WhatsApp',
      customerService: 'Khidmat Pelanggan',
      storeLocation: 'Lokasi Toko',
      customerEnquiries: 'Ada Pertanyaan?',
      messageNow: 'Pesan Sekarang',
      callUs: 'Hubungi Kami',
      followUs: 'Ikuti Kami',
      tiktokFollow: 'Ikuti kami di TikTok @xinliangoldjewellery untuk kedatangan baharu dan kemas kini barang kemas emas.',
      tiktokBtn: 'Ikuti di TikTok',
      sendMessage: 'Kirim Pesan',
      name: 'Nama',
      email: 'Email',
      subject: 'Subjek',
      message: 'Pesan',
      assistant: 'Asisten XIN LIAN GOLD',
      online: 'Dalam Talian',
      typeMessage: 'Ketik pesan...',
      specialOffer: 'Tawaran Khusus',
      bannerTagline: 'Barangan Emas Asli',
      subscribe: 'Sertai Ahli Kami',
      subscribeDesc: 'Ingin kekal dikemas kini dengan koleksi emas dan tawaran istimewa kami?',
      subscribeBtn: 'WhatsApp Kami',
      subscribeNote: 'WhatsApp kami dan kami akan maklumkan anda.',
      ourStory: 'Kisah Kami',
      goldGuide: 'Panduan Perhiasan Emas',
      careGuide: 'Perawatan & Pemeliharaan',
      backToTop: 'Kembali ke Atas',
      rating: 'Penilaian',
      search: 'Cari produk...',
      noResults: 'Produk tidak ditemukan',
      premium: 'Kualitas Premium',
      exclusive: 'Desain Eksklusif',
      paymentMethods: 'Kaedah Pembayaran',
      payCash: 'Tunai',
      payBankTransfer: 'Pemindahan Bank',
      payDebitCard: 'Kad Debit',
      payCreditCard: 'Kad Kredit',
      payDuitNow: 'QR DuitNow',
      col916: 'Perhiasan Emas 916',
      col999: 'Perhiasan Emas 999',
      colRings: 'Cincin Emas',
      colBracelets: 'Gelang Emas',
      colNecklaces: 'Rantai Emas',
      colEarrings: 'Anting-anting Emas',
      colAll: 'Semua'
    }
  };

  const t = (key) => translations[language][key] || translations['en'][key];

  const businessInfo = {
    name: '鑫莲金铺珠宝行',
    nameEng: 'XIN LIAN GOLD JEWELLERY',
    phone: '+60 19-207 3368',
    displayPhone: '019-207 3368',
    customerServiceDisplay: '017-820 0394',
    customerServiceTel: '60178200394',
    whatsapp: '+60192073368',
    whatsappLink: '60192073368',
    whatsappMessage: 'Hello Xin Lian Gold Jewellery,\nI would like to know more about your gold products.',
    address: 'Lot 12, City Parade,\nCentre Point Sabah,\n88000 Kota Kinabalu, Sabah',
    addressFull: 'Lot 12, City Parade, Centre Point Sabah, Kota Kinabalu, Sabah',
    facebook: 'https://www.facebook.com/share/1Ce1uBni24/',
    tiktok: 'https://www.tiktok.com/@xinliangoldjewellery',
    seoKeywords: [
      '916 Gold KK',
      'Gold Jewellery Sabah',
      'Kota Kinabalu Gold Shop',
    ],
  };

  const whatsappUrl = `https://wa.me/${businessInfo.whatsappLink}?text=${encodeURIComponent(businessInfo.whatsappMessage)}`;

  const products = [
    { id: 1, name: 'Elegant Wide Gold Ring', price: 'RM 1,450', category: 'rings', image: '/products/ring1.jpg', gold: '916', material: '916 Gold', description: 'Beautifully textured dome design', rating: 4.8, reviews: 45, new: true },
    { id: 2, name: 'Infinity Gold Ring', price: 'RM 1,280', category: 'rings', image: '/products/ring2.jpg', gold: '916', material: '916 Gold', description: 'Timeless infinity symbol', rating: 4.9, reviews: 52 },
    { id: 3, name: 'Diamond Style Gold Ring', price: 'RM 1,680', category: 'rings', image: '/products/ring3.jpg', gold: '916', material: '916 Gold', description: 'Elegant solitaire', rating: 4.7, reviews: 38, new: true },
    { id: 4, name: 'Minimal Wave Gold Ring', price: 'RM 1,350', category: 'rings', image: '/products/ring4.jpg', gold: '916', material: '916 Gold', description: 'Contemporary wave design', rating: 4.6, reviews: 30 },
    { id: 5, name: 'Crystal Gold Ring', price: 'RM 1,520', category: 'rings', image: '/products/ring1.jpg', gold: '916', material: '916 Gold', description: 'Exquisite filigree pattern', rating: 4.9, reviews: 48, new: true },
  ];

  const whyChooseUs = [
    { title: t('genuine'), desc: '100% authentic certified', icon: '✓', color: 'text-amber-600' },
    { title: t('transparentPrice'), desc: 'Fair prices guaranteed', icon: '💰', color: 'text-green-600' },
    { title: t('craftsmanship'), desc: 'Expert jewellers', icon: '🎨', color: 'text-blue-600' },
    { title: t('service'), desc: 'Always ready to help', icon: '😊', color: 'text-pink-600' },
    { title: t('installment'), desc: 'Interest-free plans', icon: '📅', color: 'text-purple-600' },
  ];

  const paymentMethods = [
    t('payCash'),
    t('payBankTransfer'),
    t('payDebitCard'),
    t('payCreditCard'),
    t('payDuitNow'),
  ];

  const collections = [
    { id: '916', label: t('col916') },
    { id: '999', label: t('col999') },
    { id: 'rings', label: t('colRings') },
    { id: 'bracelets', label: t('colBracelets') },
    { id: 'necklaces', label: t('colNecklaces') },
    { id: 'earrings', label: t('colEarrings') },
  ];

  const shopCategories = [
    { id: 'all', label: t('colAll') },
    ...collections,
  ];

  const suggestedQuestions = [
    "Today's gold price",
    '916 gold jewellery',
    '999 gold jewellery',
    'CCM 6-month installment',
    'Store location',
    'Contact staff'
  ];

  const handleSendMessage = (message) => {
    if (!message.trim()) return;
    setChatMessages([...chatMessages, { id: chatMessages.length + 1, text: message, sender: 'user' }]);
    setUserInput('');
    setTimeout(() => {
      let botResponse = '';
      if (
        message.toLowerCase().includes('price') ||
        message.includes('金价')
      ) {
        botResponse =
          'Gold prices change daily. Please WhatsApp +60 19-207 3368 for the latest 916 and 999 gold prices.';
      } else if (message.includes('916')) {
        botResponse = 'We have beautiful 916 gold designs including rings, bracelets, necklaces and more.';
      } else if (message.includes('999')) {
        botResponse = 'Our 999 gold collection features premium pure gold pieces perfect for investment.';
      } else if (message.toLowerCase().includes('ccm') || message.toLowerCase().includes('installment')) {
        botResponse = 'Yes! We offer CCM 6-month interest-free installment plans. Contact us for details.';
      } else if (message.toLowerCase().includes('location') || message.toLowerCase().includes('address')) {
        botResponse = `We're located at: ${businessInfo.address}`;
      } else {
        botResponse = 'Thank you for your enquiry! Please call +60 19-207 3368 or WhatsApp us for more info.';
      }
      setChatMessages(prev => [...prev, { id: prev.length + 1, text: botResponse, sender: 'bot' }]);
    }, 500);
  };

  useEffect(() => {
    window.addEventListener('scroll', () => setShowScrollTop(window.scrollY > 300));
  }, []);

  useEffect(() => {
    const welcomeMessages = {
      en: 'Hello! Welcome to XIN LIAN GOLD JEWELLERY 😊 How can I help you today?',
      zh: '您好！欢迎来到鑫莲金铺珠宝行 😊 我能如何帮您？',
      ms: 'Halo! Selamat datang di XIN LIAN GOLD JEWELLERY 😊 Bagaimana saya boleh membantu?'
    };
    setChatMessages([{ id: 1, text: welcomeMessages[language], sender: 'bot' }]);
  }, [language]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const filteredProducts = searchQuery
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : selectedCategory === 'all'
    ? products
    : selectedCategory === '916' || selectedCategory === '999'
    ? products.filter(p => p.gold === selectedCategory)
    : products.filter(p => p.category === selectedCategory);

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage products={products} addToCart={(p) => setCartItems([...cartItems, p])} toggleWishlist={(p) => setWishlist(wishlist.find(w => w.id === p.id) ? wishlist.filter(w => w.id !== p.id) : [...wishlist, p])} wishlist={wishlist} whyChooseUs={whyChooseUs} paymentMethods={paymentMethods} businessInfo={businessInfo} whatsappUrl={whatsappUrl} t={t} setSelectedProduct={setSelectedProduct} />;
      case 'shop':
        return <ShopPage filteredProducts={filteredProducts} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} shopCategories={shopCategories} products={products} addToCart={(p) => setCartItems([...cartItems, p])} toggleWishlist={(p) => setWishlist(wishlist.find(w => w.id === p.id) ? wishlist.filter(w => w.id !== p.id) : [...wishlist, p])} wishlist={wishlist} t={t} setSelectedProduct={setSelectedProduct} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />;
      case 'contact':
        return <ContactPage businessInfo={businessInfo} whatsappUrl={whatsappUrl} t={t} email={email} setEmail={setEmail} />;
      default:
        return <HomePage products={products} addToCart={(p) => setCartItems([...cartItems, p])} toggleWishlist={(p) => setWishlist(wishlist.find(w => w.id === p.id) ? wishlist.filter(w => w.id !== p.id) : [...wishlist, p])} wishlist={wishlist} whyChooseUs={whyChooseUs} paymentMethods={paymentMethods} businessInfo={businessInfo} whatsappUrl={whatsappUrl} t={t} setSelectedProduct={setSelectedProduct} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white text-gray-900 font-['Segoe UI', sans-serif]">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-700 text-white py-3 px-4 text-center font-bold">
        ✨ {businessInfo.name} • {t('bannerTagline')}
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-amber-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between gap-3 h-16 lg:h-[4.5rem]">
            <button
              type="button"
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2.5 sm:gap-3 min-w-0 group text-left shrink-0"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 flex items-center justify-center text-white text-sm sm:text-base font-serif shadow-md ring-2 ring-amber-200/60 group-hover:shadow-lg transition-shadow shrink-0">
                金
              </div>
              <div className="min-w-0 leading-tight">
                <div className="text-amber-700 text-[11px] sm:text-xs font-medium tracking-[0.12em] truncate">
                  {businessInfo.name}
                </div>
                <div className="text-xs sm:text-sm font-bold tracking-[0.08em] text-amber-600 truncate">
                  {businessInfo.nameEng}
                </div>
              </div>
            </button>

            <div className="hidden md:flex items-center gap-1 bg-amber-50/90 rounded-full px-1.5 py-1 border border-amber-100">
              {[
                { key: 'home', label: t('home') },
                { key: 'shop', label: t('shop') },
                { key: 'contact', label: t('contact') }
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setCurrentPage(item.key)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    currentPage === item.key
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'text-gray-600 hover:text-amber-700 hover:bg-amber-100/80'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  className="flex items-center gap-1.5 text-gray-600 hover:text-amber-700 transition-colors bg-amber-50 hover:bg-amber-100 pl-2.5 pr-3 py-2 rounded-full border border-amber-200/80 text-sm font-semibold"
                  aria-expanded={langMenuOpen}
                  aria-haspopup="listbox"
                >
                  <Globe size={16} className="text-amber-600 shrink-0" />
                  <span className="hidden sm:inline text-gray-500">
                    {languageOptions.find((l) => l.code === language)?.label}
                  </span>
                  <span className="sm:hidden text-amber-700">
                    {languageOptions.find((l) => l.code === language)?.short}
                  </span>
                </button>
                {langMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 bg-white border border-amber-200 rounded-xl overflow-hidden z-50 shadow-xl min-w-[140px]">
                    {languageOptions.map(({ code, label }) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => { setLanguage(code); setLangMenuOpen(false); }}
                        className={`block w-full text-left px-4 py-2.5 text-sm font-medium transition ${
                          language === code
                            ? 'bg-amber-50 text-amber-700'
                            : 'text-gray-700 hover:bg-amber-500 hover:text-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-0.5 sm:gap-1 pl-1 sm:pl-1.5 border-l border-amber-200/80">
                <a
                  href={businessInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-full transition"
                  aria-label="Facebook"
                >
                  <FacebookIcon size={18} />
                </a>
                <a
                  href={businessInfo.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-full transition"
                  aria-label="TikTok"
                >
                  <TikTokIcon size={18} />
                </a>

                <button
                  type="button"
                  className="relative p-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-full transition"
                  aria-label="Shopping cart"
                >
                  <ShoppingCart size={20} />
                  {cartItems.length > 0 && (
                    <span className="absolute top-0.5 right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                      {cartItems.length}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="md:hidden p-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-full transition"
                  aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                >
                  {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-amber-50 border-t-2 border-amber-600 py-4 px-4 space-y-4 animate-in">
            {['home', 'shop', 'contact'].map(key => (
              <button
                key={key}
                onClick={() => {
                  setCurrentPage(key);
                  setMenuOpen(false);
                }}
                className="block w-full text-left text-amber-600 hover:text-amber-700 py-2 font-bold"
              >
                {t(key)}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content */}
      {renderPage()}

      {/* Join Our Members */}
      <section className="bg-gradient-to-r from-amber-100 to-amber-50 py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">💎 {t('subscribe')}</h2>
          <p className="text-gray-600 mb-4">{t('subscribeDesc')}</p>
          <p className="text-gray-500 mb-8">{t('subscribeNote')}</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition transform hover:scale-105 shadow-lg"
          >
            <MessageCircle size={20} /> {t('subscribeBtn')}
          </a>
        </div>
      </section>

      {/* TikTok Section */}
      <section className="relative bg-gradient-to-br from-[#25F4EE] via-[#5CE1FF] to-[#FE2C55] text-gray-900 py-10 px-4 overflow-hidden">
        <div className="relative max-w-2xl mx-auto text-center">
          <p className="text-lg mb-6 leading-relaxed font-semibold">
            🎥 {t('tiktokFollow')}
          </p>
          <a
            href={businessInfo.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-900 text-white hover:bg-black font-bold py-3 px-8 rounded-lg transition shadow-lg"
          >
            <TikTokIcon size={20} /> {t('tiktokBtn')}
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white border-t-2 border-amber-600 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div>
            <h3 className="text-amber-500 font-bold text-lg mb-4">{businessInfo.name}</h3>
            <p className="text-gray-400 text-sm">{businessInfo.nameEng} — Premium 916 & 999 gold jewellery in Kota Kinabalu.</p>
          </div>
          <div>
            <h3 className="text-amber-500 font-bold text-lg mb-4">{t('collections')}</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              {collections.map(({ id, label }) => (
                <li key={id}>{label}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-amber-500 font-bold text-lg mb-4">{t('paymentMethods')}</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              {paymentMethods.map((method) => (
                <li key={method} className="flex items-start gap-2">
                  <span className="text-amber-500 shrink-0">•</span>
                  <span>{method}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-amber-500 font-bold text-lg mb-4">{t('storeLocation')}</h3>
            <p className="text-gray-400 text-sm whitespace-pre-line">{businessInfo.addressFull}</p>
            <p className="text-gray-400 text-sm mt-2">{t('whatsappLabel')}: {businessInfo.displayPhone}</p>
            <p className="text-gray-400 text-sm">{t('customerService')}: {businessInfo.customerServiceDisplay}</p>
            <p className="text-gray-400 text-sm mt-2">{t('openDaily')} · {t('storeHours')}</p>
          </div>
          <div>
            <h3 className="text-amber-500 font-bold text-lg mb-4">{t('followUs')}</h3>
            <div className="flex space-x-4">
              <a href={businessInfo.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-500 transition">
                <FacebookIcon size={20} />
              </a>
              <a href={businessInfo.tiktok} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-500 transition" aria-label="TikTok">
                <TikTokIcon size={20} />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-500 transition">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 pb-4">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-2 px-4">
            {businessInfo.seoKeywords.map((keyword) => (
              <span
                key={keyword}
                className="text-xs text-gray-500 bg-gray-800 border border-gray-700 rounded-full px-3 py-1"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} {businessInfo.name} | {businessInfo.nameEng}. All rights reserved.</p>
        </div>
      </footer>

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-36 left-8 bg-amber-600 hover:bg-amber-700 text-white rounded-full p-3 shadow-lg z-40 transition"
          title={t('backToTop')}
        >
          <ChevronUp size={24} />
        </button>
      )}

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg z-40 transition transform hover:scale-110"
        title={t('whatsappEnquiry')}
      >
        <MessageCircle size={28} />
      </a>

      {/* AI Chat Widget */}
      <div className="fixed bottom-24 right-8 z-40">
        {chatOpen && (
          <div className="bg-white border-2 border-amber-600 rounded-lg shadow-2xl w-80 max-w-sm overflow-hidden flex flex-col max-h-96">
            <div className="bg-amber-600 text-white p-4 flex justify-between items-center">
              <div>
                <h3 className="font-bold">{t('assistant')}</h3>
                <p className="text-xs">{t('online')}</p>
              </div>
              <button onClick={() => setChatOpen(false)} className="hover:bg-amber-700 rounded p-1">
                <Minimize2 size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-56 bg-amber-50">
              {chatMessages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    msg.sender === 'user' ? 'bg-amber-600 text-white' : 'bg-white border border-amber-200 text-gray-800'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            {chatMessages.length <= 1 && (
              <div className="px-4 py-2 border-t border-amber-200 space-y-2 max-h-24 overflow-y-auto bg-white">
                {suggestedQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(q)}
                    className="w-full text-left text-xs bg-amber-50 hover:bg-amber-100 text-amber-700 p-2 rounded transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div className="border-t border-amber-200 p-3 flex gap-2 bg-white">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(userInput)}
                placeholder={t('typeMessage')}
                className="flex-1 bg-amber-50 text-gray-900 text-sm p-2 rounded border border-amber-200 focus:outline-none focus:border-amber-600"
              />
              <button onClick={() => handleSendMessage(userInput)} className="bg-amber-600 hover:bg-amber-700 text-white p-2 rounded transition">
                <Send size={16} />
              </button>
            </div>
          </div>
        )}
        {!chatOpen && (
          <button
            onClick={() => setChatOpen(true)}
            className="bg-amber-600 hover:bg-amber-700 text-white rounded-full p-4 shadow-lg transition transform hover:scale-110"
          >
            <MessageCircle size={24} />
          </button>
        )}
      </div>
    </div>
  );
};

const StoreContactDetails = ({ businessInfo, whatsappUrl, t }) => (
  <div className="bg-white rounded-xl border border-amber-100 shadow-md divide-y divide-amber-100">
    <div className="flex items-start gap-4 p-6">
      <MessageCircle className="text-amber-600 shrink-0 mt-0.5" size={22} />
      <div>
        <p className="font-semibold text-gray-900 mb-1">{t('whatsappLabel')}</p>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-amber-700 hover:text-amber-800 font-semibold">
          {businessInfo.displayPhone}
        </a>
      </div>
    </div>
    <div className="flex items-start gap-4 p-6">
      <User className="text-amber-600 shrink-0 mt-0.5" size={22} />
      <div>
        <p className="font-semibold text-gray-900 mb-1">{t('customerService')}</p>
        <a href={`tel:+${businessInfo.customerServiceTel}`} className="text-amber-700 hover:text-amber-800 font-semibold">
          {businessInfo.customerServiceDisplay}
        </a>
      </div>
    </div>
    <div className="flex items-start gap-4 p-6">
      <Clock className="text-amber-600 shrink-0 mt-0.5" size={22} />
      <div>
        <p className="font-semibold text-gray-900 mb-1">{t('openDaily')}</p>
        <p className="text-gray-600">{t('storeHours')}</p>
      </div>
    </div>
    <div className="flex items-start gap-4 p-6">
      <MapPin className="text-amber-600 shrink-0 mt-0.5" size={22} />
      <div>
        <p className="text-gray-600 leading-relaxed">{businessInfo.addressFull}</p>
      </div>
    </div>
  </div>
);

const HomePage = ({ products, addToCart, toggleWishlist, wishlist, whyChooseUs, paymentMethods, businessInfo, whatsappUrl, t, setSelectedProduct }) => (
  <div>
    <section className="bg-gradient-to-b from-amber-100 to-white py-24 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">{t('heroine')}</h1>
        <p className="text-lg text-gray-600 mb-8">{t('subheading')}</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-8 rounded-lg transition">{t('shopNow')}</button>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="border-2 border-amber-600 text-amber-700 hover:bg-amber-50 font-bold py-4 px-8 rounded-lg transition flex items-center justify-center gap-2">
            <MessageCircle size={20} /> {t('whatsappEnquiry')}
          </a>
        </div>
      </div>
    </section>
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">{t('featured')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl border border-amber-100 transition">
            <img src={product.image} alt={product.name} className="w-full h-40 object-cover" />
            <div className="p-4">
              <p className="text-amber-600 text-xs font-bold">{product.gold} Gold</p>
              <h3 className="font-bold text-sm mb-1">{product.name}</h3>
              <p className="text-amber-700 font-bold mb-3">{product.price}</p>
              <div className="flex gap-2">
                <button onClick={() => addToCart(product)} className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 rounded text-sm">{t('addCart')}</button>
                <button onClick={() => toggleWishlist(product)} className={`py-2 px-3 rounded ${wishlist.find(p => p.id === product.id) ? 'bg-red-500 text-white' : 'bg-amber-50 text-gray-600'}`}>
                  <Heart size={16} fill={wishlist.find(p => p.id === product.id) ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
    <section className="bg-amber-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">{t('whyChoose')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {whyChooseUs.map((item, idx) => (
            <div key={idx} className="text-center bg-white p-6 rounded-lg shadow border border-amber-100">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className={`font-bold mb-2 ${item.color}`}>{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">{t('paymentMethods')}</h2>
      <div className="max-w-md mx-auto bg-white rounded-xl border border-amber-100 shadow-md p-8">
        <ul className="space-y-4">
          {paymentMethods.map((method) => (
            <li key={method} className="flex items-center gap-3 text-gray-700 font-medium">
              <span className="text-amber-600 font-bold text-lg">•</span>
              {method}
            </li>
          ))}
        </ul>
      </div>
    </section>
    <section className="bg-gradient-to-b from-amber-50 to-white py-16 px-4">
      <div className="max-w-xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">{t('visitOurStore')}</h2>
        <StoreContactDetails businessInfo={businessInfo} whatsappUrl={whatsappUrl} t={t} />
      </div>
    </section>
  </div>
);

const ShopPage = ({ filteredProducts, selectedCategory, setSelectedCategory, shopCategories, addToCart, toggleWishlist, wishlist, t, searchQuery, setSearchQuery }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center text-amber-700 mb-8">{t('shop')}</h1>
      <div className="max-w-md mx-auto mb-8 relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('search')}
          className="w-full pl-10 pr-4 py-3 border-2 border-amber-200 rounded-lg focus:outline-none focus:border-amber-600"
        />
      </div>
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {shopCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-6 py-2 rounded-lg font-semibold transition ${selectedCategory === cat.id ? 'bg-amber-600 text-white' : 'bg-amber-50 text-gray-700 hover:bg-amber-100'}`}
          >
            {cat.label}
          </button>
        ))}
      </div>
      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500">{t('noResults')}</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-md border border-amber-100">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-bold mb-2">{product.name}</h3>
                <p className="text-amber-700 font-bold text-lg mb-4">{product.price}</p>
                <div className="flex gap-2">
                  <button onClick={() => addToCart(product)} className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 rounded">{t('buyNow')}</button>
                  <button onClick={() => toggleWishlist(product)} className={`py-2 px-4 rounded ${wishlist.find(p => p.id === product.id) ? 'bg-red-500 text-white' : 'bg-amber-50'}`}>
                    <Heart size={18} fill={wishlist.find(p => p.id === product.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ContactPage = ({ businessInfo, whatsappUrl, t, email, setEmail }) => (
  <div className="max-w-7xl mx-auto px-4 py-16">
    <h1 className="text-4xl font-bold text-center text-amber-700 mb-12">{t('contact')}</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="space-y-6">
        <StoreContactDetails businessInfo={businessInfo} whatsappUrl={whatsappUrl} t={t} />
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition">
          <MessageCircle size={20} /> {t('messageNow')}
        </a>
      </div>
      <div className="bg-white p-8 rounded-lg border-2 border-amber-200 shadow-md">
        <h3 className="text-2xl font-bold text-amber-700 mb-6">{t('sendMessage')}</h3>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder={t('name')} className="w-full border-2 border-amber-200 p-3 rounded-lg focus:outline-none focus:border-amber-600" />
          <input type="email" placeholder={t('email')} className="w-full border-2 border-amber-200 p-3 rounded-lg focus:outline-none focus:border-amber-600" />
          <input type="text" placeholder={t('subject')} className="w-full border-2 border-amber-200 p-3 rounded-lg focus:outline-none focus:border-amber-600" />
          <textarea placeholder={t('message')} rows="5" className="w-full border-2 border-amber-200 p-3 rounded-lg focus:outline-none focus:border-amber-600" />
          <button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-lg transition">{t('sendMessage')}</button>
        </form>
      </div>
    </div>
  </div>
);

export default JewelleryStore;
