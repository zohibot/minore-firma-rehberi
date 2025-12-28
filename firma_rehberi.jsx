import React, { useState, useEffect } from 'react';
import { Search, MapPin, Globe, Phone, MessageCircle, Star, Clock, Megaphone, Plus, MoreVertical, Menu, Bookmark, Grid, Wrench, Check, ArrowLeft, Download, User, X, Upload, LogOut, Settings, Building2, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const FirmaRehberi = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('Tümü');
  const [activeTab, setActiveTab] = useState('Rehber');
  const [savedFirms, setSavedFirms] = useState([]);
  const [selectedFirma, setSelectedFirma] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchSticky, setSearchSticky] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [claimFirma, setClaimFirma] = useState(null);
  const [showHoursModal, setShowHoursModal] = useState(false);
  const [selectedHours, setSelectedHours] = useState(null);
  const [bottomBarSticky, setBottomBarSticky] = useState(false);
  const [showAdPage, setShowAdPage] = useState(false);
  const [showBalancePage, setShowBalancePage] = useState(false);
  const [adKeywords, setAdKeywords] = useState([]);
  const [balanceAmount, setBalanceAmount] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [showVerifyPage, setShowVerifyPage] = useState(false);
  const [selectedBusinessForVerify, setSelectedBusinessForVerify] = useState('');
  const [authMode, setAuthMode] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const [authData, setAuthData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });

  const [formData, setFormData] = useState({
    isim: '',
    kategori: '',
    adres: '',
    telefon: '',
    whatsapp: '',
    website: '',
    logo: null,
    logoPreview: '',
    acikSaat: '',
    kapanisSaat: '',
    calismaSaatleri: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setSearchSticky(true);
      } else {
        setSearchSticky(false);
      }

      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      
      if (scrollTop + windowHeight < documentHeight - 100) {
        setBottomBarSticky(true);
      } else {
        setBottomBarSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const firmalar = [
    {
      id: 1,
      logoUrl: 'https://minore.tr/logo/zohi.png',
      logoText: 'ZB',
      logoColor: 'bg-blue-500',
      isim: 'Zohi Bilişim Teknolojileri',
      maviTik: true,
      sahiplenilmis: true,
      reklam: true,
      yorum: 98,
      yildiz: 5.0,
      kategori: 'Domain ve Hosting',
      adres: 'FSM Mah., Balkan Cad., No: 62A Ümraniye, İstanbul / Türkiye',
      acik: true,
      acikMesaj: 'Kapanmasına 7 sa 12 dk kaldı',
      calismaSaatleri: 'Pazartesi - Cuma',
      website: 'https://www.zohi.net',
      telefon: '0850 309 60 17',
      whatsapp: '905520716017',
      sosyalMedya: {
        instagram: 'https://instagram.com/zohibilisim',
        facebook: 'https://facebook.com/zohibilisim',
        twitter: 'https://twitter.com/zohibilisim',
        linkedin: 'https://linkedin.com/company/zohi',
        youtube: 'https://youtube.com/@zohibilisim'
      },
      yorumlar: [
        { id: 1, isim: 'Ahmet Yılmaz', yildiz: 5, yorum: 'Harika hizmet, çok memnun kaldım!', tarih: '2 gün önce' },
        { id: 2, isim: 'Ayşe Demir', yildiz: 5, yorum: 'Profesyonel ekip, kesinlikle tavsiye ederim.', tarih: '1 hafta önce' }
      ]
    },
    {
      id: 2,
      logoUrl: 'https://minore.tr/logo/frechu.png',
      logoText: 'FY',
      logoColor: 'bg-purple-500',
      isim: 'Frechu Yazılım',
      maviTik: true,
      sahiplenilmis: true,
      reklam: true,
      yorum: 63,
      yildiz: 5.0,
      kategori: 'Yazılım',
      adres: '71-75 Shelton Street, Covent Garden, London WC2H 9JQ',
      acik: true,
      acikMesaj: 'Kapanmasına 5 sa 30 dk kaldı',
      website: 'https://www.frechu.com',
      telefon: '+90 850 308 92 51',
      whatsapp: '905309137407',
      sosyalMedya: {
        instagram: 'https://instagram.com/frechuyazilim',
        facebook: null,
        twitter: 'https://twitter.com/frechuyazilim',
        linkedin: 'https://linkedin.com/company/frechu',
        youtube: null
      },
      yorumlar: [
        { id: 1, isim: 'Mehmet Kaya', yildiz: 5, yorum: 'Yazılım konusunda çok başarılılar.', tarih: '3 gün önce' }
      ]
    },
    {
      id: 3,
      logoUrl: 'https://minore.tr/logo/teknikraf.png',
      logoText: 'TR',
      logoColor: 'bg-green-500',
      isim: 'Teknik Raf Sistemleri',
      maviTik: true,
      sahiplenilmis: true,
      reklam: true,
      yorum: 192,
      yildiz: 5.0,
      kategori: 'Raf Sistemleri',
      adres: 'İstiklal Cd. Şahin Plaza No:21 K:4 D:503 Asmalı Mescit Beyoğlu / İstanbul',
      acik: true,
      acikMesaj: 'Kapanmasına 6 sa 15 dk kaldı',
      website: 'https://teknikraf.com/',
      telefon: '0212 293 29 59',
      whatsapp: '905532912107',
      sosyalMedya: {
        instagram: 'https://instagram.com/teknikraf',
        facebook: 'https://facebook.com/teknikraf',
        twitter: null,
        linkedin: null,
        youtube: 'https://youtube.com/@teknikraf'
      },
      yorumlar: [
        { id: 1, isim: 'Fatma Öz', yildiz: 5, yorum: 'Kaliteli ürünler ve hızlı teslimat.', tarih: '1 gün önce' }
      ]
    },
    {
      id: 4,
      logoUrl: 'https://minore.tr/logo/clove.png',
      logoText: 'CF',
      logoColor: 'bg-pink-500',
      isim: 'Clove Flowers Çiçekçi',
      maviTik: false,
      sahiplenilmis: true,
      reklam: false,
      yorum: 28,
      yildiz: 5.0,
      kategori: 'Çiçekçi',
      adres: 'Bostancı Mah. Bostanlararası Sk. No:35/B Kadıköy/İstanbul',
      acik: true,
      acikMesaj: 'Kapanmasına 4 sa 45 dk kaldı',
      website: 'https://cloveflowers.com/',
      telefon: null,
      whatsapp: '905307299283',
      sosyalMedya: {
        instagram: 'https://instagram.com/cloveflowers',
        facebook: 'https://facebook.com/cloveflowers',
        twitter: null,
        linkedin: null,
        youtube: null
      },
      yorumlar: [
        { id: 1, isim: 'Zeynep Aydın', yildiz: 5, yorum: 'Çiçekler çok taze ve güzeldi.', tarih: '5 gün önce' }
      ]
    },
    {
      id: 5,
      logoUrl: 'https://minore.tr/logo/bozkaya.png',
      logoText: 'BB',
      logoColor: 'bg-green-600',
      isim: 'Bozkaya Baklavaları',
      maviTik: false,
      sahiplenilmis: false,
      reklam: true,
      yorum: 791,
      yildiz: 5.0,
      kategori: 'Baklavacı',
      adres: '23 Nisan Cad. No:36/A Ümraniye/İSTANBUL',
      acik: true,
      acikMesaj: 'Kapanmasına 9 sa 43 dk kaldı',
      website: 'https://www.bozkayabaklava.com',
      telefon: '0216 505 68 65',
      whatsapp: '905055956865',
      sosyalMedya: {
        instagram: 'https://instagram.com/bozkayabaklava',
        facebook: 'https://facebook.com/bozkayabaklava',
        twitter: null,
        linkedin: null,
        youtube: 'https://youtube.com/@bozkayabaklava'
      },
      yorumlar: [
        { id: 1, isim: 'Ali Yıldız', yildiz: 5, yorum: 'En lezzetli baklava!', tarih: '1 saat önce' },
        { id: 2, isim: 'Merve Şahin', yildiz: 5, yorum: 'Çok taze ve lezzetli, kesinlikle tavsiye ederim.', tarih: '2 gün önce' }
      ]
    }
  ];

  const kategoriler = [
    { id: 1, isim: 'Domain ve Hosting', icon: '💻', renk: 'bg-blue-100 text-blue-700' },
    { id: 2, isim: 'Yazılım', icon: '🖥️', renk: 'bg-purple-100 text-purple-700' },
    { id: 3, isim: 'Raf Sistemleri', icon: '📦', renk: 'bg-green-100 text-green-700' },
    { id: 4, isim: 'Çiçekçi', icon: '🌸', renk: 'bg-pink-100 text-pink-700' },
    { id: 5, isim: 'Baklavacı', icon: '🥐', renk: 'bg-amber-100 text-amber-700' }
  ];

  const [selectedCategory, setSelectedCategory] = useState(null);
  const filters = ['Tümü', 'Açık', 'Onaylı', 'Reklam'];

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setCurrentUser({ name: authData.name || 'Kullanıcı', email: authData.email });
    setShowAuthModal(false);
    setShowProfileMenu(false);
    alert('Giriş başarılı!');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (authData.password !== authData.confirmPassword) {
      alert('Şifreler eşleşmiyor!');
      return;
    }
    setIsLoggedIn(true);
    setCurrentUser({ name: authData.name, email: authData.email });
    setShowAuthModal(false);
    setShowProfileMenu(false);
    alert('Kayıt başarılı!');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setShowProfileMenu(false);
    alert('Çıkış yapıldı!');
  };

  const toggleSaveFirm = (firmId) => {
    if (savedFirms.includes(firmId)) {
      setSavedFirms(savedFirms.filter(id => id !== firmId));
    } else {
      setSavedFirms([...savedFirms, firmId]);
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          logo: file,
          logoPreview: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    alert('Firma başarıyla eklendi! (Demo)');
    setShowAddForm(false);
    setFormData({
      isim: '',
      kategori: '',
      adres: '',
      telefon: '',
      whatsapp: '',
      website: '',
      logo: null,
      logoPreview: '',
      acikSaat: '',
      kapanisSaat: '',
      calismaSaatleri: ''
    });
  };

  const generateQRCode = (firma) => {
    const canvas = document.createElement('canvas');
    const size = 200;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#000000';
    const gridSize = 8;
    const cellSize = size / gridSize;
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        if (Math.random() > 0.5) {
          ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize);
        }
      }
    }
    return canvas.toDataURL();
  };

  const downloadQRCode = (firma) => {
    const qrCode = generateQRCode(firma);
    const link = document.createElement('a');
    link.download = `${firma.isim}-QR.png`;
    link.href = qrCode;
    link.click();
  };

  const filteredFirmalar = firmalar.filter(firma => {
    const matchesSearch = firma.isim.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          firma.adres.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          firma.kategori.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'Tümü' || 
                         (activeFilter === 'Açık' && firma.acik) ||
                         (activeFilter === 'Onaylı' && firma.maviTik) ||
                         (activeFilter === 'Reklam' && firma.reklam);
    const matchesTab = activeTab === 'Rehber' || 
                       (activeTab === 'Kayıtlı' && savedFirms.includes(firma.id));
    const matchesCategory = !selectedCategory || firma.kategori === selectedCategory;
    return matchesSearch && matchesFilter && matchesTab && matchesCategory;
  });

  const popularKeywords = [
    { keyword: 'web tasarım', competition: '₺2.50', defaultBid: 2.50, trend: 'up' },
    { keyword: 'hosting', competition: '₺1.80', defaultBid: 1.80, trend: 'stable' },
    { keyword: 'yazılım', competition: '₺3.20', defaultBid: 3.20, trend: 'up' },
    { keyword: 'domain', competition: '₺1.50', defaultBid: 1.50, trend: 'down' },
    { keyword: 'seo', competition: '₺2.00', defaultBid: 2.00, trend: 'up' },
    { keyword: 'raf sistemi', competition: '₺1.20', defaultBid: 1.20, trend: 'down' },
    { keyword: 'çiçek', competition: '₺0.80', defaultBid: 0.80, trend: 'down' },
    { keyword: 'baklava', competition: '₺1.00', defaultBid: 1.00, trend: 'stable' }
  ];

  const addKeyword = (keyword, bid) => {
    if (!adKeywords.find(k => k.keyword === keyword)) {
      setAdKeywords([...adKeywords, { keyword, bid }]);
    }
  };

  const removeKeyword = (keyword) => {
    setAdKeywords(adKeywords.filter(k => k.keyword !== keyword));
  };

  const updateKeywordBid = (keyword, newBid) => {
    setAdKeywords(adKeywords.map(k => 
      k.keyword === keyword ? { ...k, bid: newBid } : k
    ));
  };

  // İşletme Doğrulama Sayfası
  if (showVerifyPage) {
    return (
      <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col">
        <div className="bg-white shadow-sm p-4 flex items-center gap-3">
          <button onClick={() => setShowVerifyPage(false)} className="text-gray-700">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-900 flex-1">İşletmeni Doğrula</h1>
        </div>
        <div className="flex-1 overflow-auto p-4">
          <div className="bg-white rounded-2xl p-6 mb-4">
            <h3 className="font-bold text-gray-900 mb-2">Mavi Tik Kazanın</h3>
            <p className="text-sm text-gray-600 mb-6">
              İşletmenizi doğrulayarak güvenilirliğinizi artırın ve mavi tik kazanın.
            </p>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-2">İşletmenizi Seçin *</label>
              <select 
                value={selectedBusinessForVerify}
                onChange={(e) => setSelectedBusinessForVerify(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">İşletme Seçin</option>
                {firmalar.filter(f => !f.maviTik).map(firma => (
                  <option key={firma.id} value={firma.id}>{firma.isim}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-2">Sadece doğrulanmamış işletmeler listeleniyor</p>
            </div>

            {selectedBusinessForVerify && (
              <>
                <h3 className="font-bold text-gray-900 mb-4">Doğrulama Yöntemi Seçin</h3>
                
                <button 
                  onClick={() => alert('Telefon doğrulama başlatılıyor... Size arama yapılacak. (Demo)')}
                  className="w-full bg-white border-2 border-gray-200 rounded-xl p-5 mb-3 hover:border-blue-500 hover:bg-blue-50 transition-all flex items-start gap-4"
                >
                  <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="font-bold text-gray-900 text-base mb-1">Telefon ile Aranarak Doğrula</h4>
                    <p className="text-sm text-gray-500">İşletme telefon numaranıza doğrulama araması yapılacak ve sesli kod alacaksınız</p>
                    <p className="text-xs text-green-600 mt-2 font-medium">✓ En hızlı yöntem</p>
                  </div>
                </button>

                <button 
                  onClick={() => alert('SMS doğrulama başlatılıyor... Size SMS gönderilecek. (Demo)')}
                  className="w-full bg-white border-2 border-gray-200 rounded-xl p-5 mb-3 hover:border-green-500 hover:bg-green-50 transition-all flex items-start gap-4"
                >
                  <div className="bg-green-100 text-green-700 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={24} />
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="font-bold text-gray-900 text-base mb-1">SMS ile Doğrula</h4>
                    <p className="text-sm text-gray-500">İşletme telefon numaranıza SMS ile doğrulama kodu gönderilecek</p>
                    <p className="text-xs text-blue-600 mt-2 font-medium">✓ Güvenli ve pratik</p>
                  </div>
                </button>

                <button 
                  onClick={() => alert('WhatsApp doğrulama başlatılıyor... Size WhatsApp mesajı gönderilecek. (Demo)')}
                  className="w-full bg-white border-2 border-gray-200 rounded-xl p-5 hover:border-emerald-500 hover:bg-emerald-50 transition-all flex items-start gap-4"
                >
                  <div className="bg-emerald-100 text-emerald-700 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={24} />
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="font-bold text-gray-900 text-base mb-1">WhatsApp Kodu ile Doğrula</h4>
                    <p className="text-sm text-gray-500">WhatsApp numaranıza doğrulama kodu gönderilecek</p>
                    <p className="text-xs text-purple-600 mt-2 font-medium">✓ Hızlı ve kolay</p>
                  </div>
                </button>

                <div className="bg-blue-50 rounded-xl p-4 mt-6">
                  <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                    <div className="bg-blue-500 rounded-full p-1">
                      <Check className="text-white" size={12} strokeWidth={3} />
                    </div>
                    Mavi Tik Avantajları
                  </h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Güvenilir işletme olarak öne çıkın</li>
                    <li>• Arama sonuçlarında üst sıralarda yer alın</li>
                    <li>• Müşteri güvenini artırın</li>
                    <li>• Profesyonel görünüm kazanın</li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Bakiye Yükleme Sayfası
  if (showBalancePage) {
    return (
      <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col">
        <div className="bg-white shadow-sm p-4 flex items-center gap-3">
          <button onClick={() => setShowBalancePage(false)} className="text-gray-700">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-900 flex-1">Bakiye Yükle</h1>
        </div>
        <div className="flex-1 overflow-auto p-4">
          <div className="bg-white rounded-2xl p-6 mb-4">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-6 text-white mb-6">
              <p className="text-sm opacity-90 mb-1">Mevcut Bakiye</p>
              <p className="text-3xl font-bold">₺0.00</p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Yüklenecek Tutar *</label>
              <input
                type="number"
                value={balanceAmount}
                onChange={(e) => setBalanceAmount(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
                placeholder="₺ 0.00"
                min="10"
              />
              <p className="text-xs text-gray-500 mt-2">Minimum yükleme tutarı: ₺10</p>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-6">
              {['50', '100', '250'].map(amount => (
                <button
                  key={amount}
                  onClick={() => setBalanceAmount(amount)}
                  className="py-3 bg-gray-100 hover:bg-purple-50 hover:text-purple-700 rounded-lg font-semibold transition-colors"
                >
                  ₺{amount}
                </button>
              ))}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Kupon Kodu</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  className="flex-1 px-4 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="KUPON KODU"
                />
                <button className="px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors">
                  Uygula
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Varsa kupon kodunuzu girin</p>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-700">Yüklenecek Tutar</span>
                <span className="font-semibold">₺{balanceAmount || '0.00'}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-700">İndirim</span>
                <span className="font-semibold text-green-600">₺0.00</span>
              </div>
              <div className="border-t border-blue-200 pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900">Toplam</span>
                  <span className="text-xl font-bold text-purple-600">₺{balanceAmount || '0.00'}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert('Ödeme sayfasına yönlendiriliyorsunuz... (Demo)')}
              disabled={!balanceAmount || parseFloat(balanceAmount) < 10}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Ödemeye Geç
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Reklam Ver Sayfası
  if (showAdPage) {
    return (
      <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col">
        <div className="bg-white shadow-sm p-4 flex items-center gap-3">
          <button onClick={() => setShowAdPage(false)} className="text-gray-700">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-900 flex-1">Reklam Ver</h1>
          <button 
            onClick={() => {
              setShowAdPage(false);
              setShowBalancePage(true);
            }}
            className="text-sm bg-green-100 text-green-700 px-3 py-1.5 rounded-lg font-medium hover:bg-green-200 transition-colors"
          >
            Bakiye Yükle
          </button>
          <button 
            onClick={() => setShowBalancePage(true)}
            className="text-sm bg-purple-100 text-purple-700 px-3 py-1.5 rounded-lg font-medium"
          >
            Bakiye: ₺0.00
          </button>
        </div>
        <div className="flex-1 overflow-auto p-4 pb-24">
          <div className="bg-white rounded-2xl p-6 mb-4">
            <h3 className="font-bold text-gray-900 mb-4">İşletmenizi Seçin</h3>
            <select className="w-full px-4 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 mb-6">
              <option value="">İşletme Seçin</option>
              {firmalar.map(firma => (
                <option key={firma.id} value={firma.id}>{firma.isim}</option>
              ))}
            </select>

            <h3 className="font-bold text-gray-900 mb-2">Anahtar Kelimeler</h3>
            <p className="text-sm text-gray-600 mb-4">Reklamınızın gösterileceği anahtar kelimeleri seçin</p>

            {adKeywords.length > 0 && (
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 text-sm">Seçili Anahtar Kelimeler</h4>
                {adKeywords.map(item => (
                  <div key={item.keyword} className="bg-purple-50 rounded-lg p-4 mb-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{item.keyword}</span>
                      <button onClick={() => removeKeyword(item.keyword)} className="text-red-600">
                        <X size={18} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600">Teklif:</span>
                      <input
                        type="number"
                        step="0.1"
                        value={item.bid}
                        onChange={(e) => updateKeywordBid(item.keyword, parseFloat(e.target.value))}
                        className="flex-1 px-3 py-1.5 bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <span className="text-sm font-medium">₺/tıklama</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Önerilen Anahtar Kelimeler</h4>
            <div className="grid grid-cols-2 gap-2">
              {popularKeywords.map(item => (
                <button
                  key={item.keyword}
                  onClick={() => addKeyword(item.keyword, item.defaultBid)}
                  disabled={adKeywords.find(k => k.keyword === item.keyword)}
                  className="p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-left transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <p className="font-medium text-gray-900 text-sm mb-1">{item.keyword}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-600">Rekabet: {item.competition}</p>
                    {item.trend === 'up' && <TrendingUp size={14} className="text-green-500" />}
                    {item.trend === 'down' && <TrendingDown size={14} className="text-red-500" />}
                    {item.trend === 'stable' && <Minus size={14} className="text-gray-400" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {adKeywords.length > 0 && (
            <div className="bg-white rounded-2xl p-6">
              <h3 className="font-bold text-gray-900 mb-4">Bütçe Özeti</h3>
              <div className="space-y-2 mb-4">
                {adKeywords.map(item => (
                  <div key={item.keyword} className="flex justify-between text-sm">
                    <span className="text-gray-700">{item.keyword}</span>
                    <span className="font-medium">₺{item.bid.toFixed(2)}/tıklama</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold text-gray-900">Toplam Anahtar Kelime</span>
                  <span className="text-lg font-bold text-purple-600">{adKeywords.length}</span>
                </div>
                <button
                  onClick={() => alert('Reklam kampanyanız oluşturuluyor... (Demo)')}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all"
                >
                  Kampanya Başlat
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Çalışma Saatleri Modal
  if (showHoursModal && selectedHours) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setShowHoursModal(false)}>
        <div className="bg-white rounded-2xl p-6 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
          <h3 className="font-bold text-gray-900 text-lg mb-4">Çalışma Saatleri</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Clock size={18} className="text-gray-600" />
              <div>
                <p className="text-sm font-semibold text-gray-900">{selectedHours.days}</p>
                <p className="text-sm text-gray-600">{selectedHours.hours}</p>
              </div>
            </div>
            <div className={`px-4 py-2 rounded-lg ${selectedHours.isOpen ? 'bg-green-50' : 'bg-red-50'}`}>
              <p className={`text-sm font-medium ${selectedHours.isOpen ? 'text-green-700' : 'text-red-700'}`}>
                {selectedHours.isOpen ? 'Şu anda AÇIK' : 'Şu anda KAPALI'}
              </p>
              {selectedHours.message && (
                <p className="text-xs text-gray-600 mt-1">{selectedHours.message}</p>
              )}
            </div>
          </div>
          <button
            onClick={() => setShowHoursModal(false)}
            className="w-full mt-4 bg-gray-900 text-white py-2.5 rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Kapat
          </button>
        </div>
      </div>
    );
  }

  // İşletmeyi Sahiplen Modal
  if (showClaimModal && claimFirma) {
    return (
      <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col">
        <div className="bg-white shadow-sm p-4 flex items-center gap-3">
          <button onClick={() => { setShowClaimModal(false); setClaimFirma(null); }} className="text-gray-700">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-900 flex-1">İşletmeyi Sahiplen</h1>
        </div>
        <div className="flex-1 overflow-auto p-4">
          <div className="bg-white rounded-2xl p-6 mb-4">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
              <div className={`${claimFirma.logoColor} text-white font-bold text-xl rounded-xl w-16 h-16 flex items-center justify-center`}>
                {claimFirma.logoText}
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{claimFirma.isim}</h3>
                <p className="text-sm text-gray-500">{claimFirma.kategori}</p>
              </div>
            </div>
            <h2 className="font-bold text-gray-900 mb-2">Doğrulama Yöntemi Seçin</h2>
            <p className="text-sm text-gray-600 mb-6">
              İşletme sahipliğini doğrulamak için aşağıdaki yöntemlerden birini seçin.
            </p>
            
            <button 
              onClick={() => alert('Telefon ile doğrulama başlatılıyor... (Demo)')}
              className="w-full bg-white border-2 border-gray-200 rounded-xl p-5 mb-3 hover:border-blue-500 hover:bg-blue-50 transition-all flex items-start gap-4"
            >
              <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone size={24} />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-bold text-gray-900 text-base mb-1">Telefon ile Arama Doğrulama</h3>
                <p className="text-sm text-gray-500">İşletme telefon numaranıza doğrulama araması yapılacak</p>
              </div>
            </button>

            <button 
              onClick={() => alert('SMS ile doğrulama başlatılıyor... (Demo)')}
              className="w-full bg-white border-2 border-gray-200 rounded-xl p-5 mb-3 hover:border-green-500 hover:bg-green-50 transition-all flex items-start gap-4"
            >
              <div className="bg-green-100 text-green-700 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                <MessageCircle size={24} />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-bold text-gray-900 text-base mb-1">SMS ile Doğrulama</h3>
                <p className="text-sm text-gray-500">İşletme telefon numaranıza doğrulama kodu gönderilecek</p>
              </div>
            </button>

            <button 
              onClick={() => alert('Belge yükleme sayfası açılıyor... (Demo)')}
              className="w-full bg-white border-2 border-gray-200 rounded-xl p-5 hover:border-purple-500 hover:bg-purple-50 transition-all flex items-start gap-4"
            >
              <div className="bg-purple-100 text-purple-700 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                <Upload size={24} />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-bold text-gray-900 text-base mb-1">Belge ile Doğrulama</h3>
                <p className="text-sm text-gray-500">Vergi levhası veya ticari sicil belgesi yükleyin</p>
              </div>
            </button>
          </div>

          <div className="bg-blue-50 rounded-xl p-4">
            <h4 className="font-semibold text-blue-900 mb-2">💡 Bilgi</h4>
            <p className="text-sm text-blue-800">
              İşletme sahipliğini doğruladıktan sonra işletmenizi yönetebilir, bilgileri güncelleyebilir ve mavi tik kazanabilirsiniz.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Auth Modal
  if (showAuthModal) {
    return (
      <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col">
        <div className="bg-white shadow-sm p-4 flex items-center gap-3">
          <button onClick={() => setShowAuthModal(false)} className="text-gray-700">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-900 flex-1">{authMode === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}</h1>
        </div>
        <div className="flex-1 overflow-auto p-4">
          <form onSubmit={authMode === 'login' ? handleLogin : handleRegister} className="bg-white rounded-2xl p-6">
            {authMode === 'register' && (
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Ad Soyad *</label>
                <input
                  type="text"
                  required
                  value={authData.name}
                  onChange={(e) => setAuthData({...authData, name: e.target.value})}
                  className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Ad Soyad"
                />
              </div>
            )}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">E-posta *</label>
              <input
                type="email"
                required
                value={authData.email}
                onChange={(e) => setAuthData({...authData, email: e.target.value})}
                className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="ornek@email.com"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Şifre *</label>
              <input
                type="password"
                required
                value={authData.password}
                onChange={(e) => setAuthData({...authData, password: e.target.value})}
                className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="••••••••"
              />
            </div>
            {authMode === 'register' && (
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Şifre Tekrar *</label>
                <input
                  type="password"
                  required
                  value={authData.confirmPassword}
                  onChange={(e) => setAuthData({...authData, confirmPassword: e.target.value})}
                  className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="••••••••"
                />
              </div>
            )}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all mb-4"
            >
              {authMode === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
            </button>
            <button
              type="button"
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              className="w-full text-purple-600 text-sm font-medium"
            >
              {authMode === 'login' ? 'Hesabınız yok mu? Kayıt olun' : 'Zaten hesabınız var mı? Giriş yapın'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Firma Form
  if (showAddForm) {
    return (
      <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col">
        <div className="bg-white shadow-sm p-4 flex items-center gap-3">
          <button onClick={() => setShowAddForm(false)} className="text-gray-700">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-900 flex-1">Rehbere İşletme Ekle</h1>
        </div>
        <div className="flex-1 overflow-auto p-4">
          <form onSubmit={handleSubmitForm} className="bg-white rounded-2xl p-6 mb-4">
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Logo *</label>
              <div className="flex items-center gap-4">
                {formData.logoPreview ? (
                  <img src={formData.logoPreview} alt="Logo" className="w-20 h-20 rounded-xl object-cover" />
                ) : (
                  <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center">
                    <Upload size={24} className="text-gray-400" />
                  </div>
                )}
                <label className="flex-1 cursor-pointer">
                  <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium text-center hover:bg-blue-100 transition-colors">
                    Logo Yükle
                  </div>
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" required={!formData.logoPreview} />
                </label>
              </div>
              <p className="text-xs text-gray-500 mt-2">İşletmenizin logosunu yükleyin (Zorunlu)</p>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">İşletme Adı *</label>
              <input
                type="text"
                required
                value={formData.isim}
                onChange={(e) => setFormData({...formData, isim: e.target.value})}
                className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Örn: Zohi Bilişim Teknolojileri"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Kategori *</label>
              <select
                required
                value={formData.kategori}
                onChange={(e) => setFormData({...formData, kategori: e.target.value})}
                className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Kategori Seçin</option>
                {kategoriler.map(kat => (
                  <option key={kat.id} value={kat.isim}>{kat.isim}</option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Adres *</label>
              <textarea
                required
                value={formData.adres}
                onChange={(e) => setFormData({...formData, adres: e.target.value})}
                rows="3"
                className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="İşletmenizin tam adresi"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Çalışma Saatleri *</label>
              <div className="grid grid-cols-2 gap-3 mb-2">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Açılış Saati</label>
                  <input
                    type="time"
                    required
                    value={formData.acikSaat}
                    onChange={(e) => setFormData({...formData, acikSaat: e.target.value})}
                    className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Kapanış Saati</label>
                  <input
                    type="time"
                    required
                    value={formData.kapanisSaat}
                    onChange={(e) => setFormData({...formData, kapanisSaat: e.target.value})}
                    className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <input
                type="text"
                required
                value={formData.calismaSaatleri}
                onChange={(e) => setFormData({...formData, calismaSaatleri: e.target.value})}
                className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Örn: Pazartesi - Cumartesi veya 7/24"
              />
              <p className="text-xs text-gray-500 mt-2">Hangi günler açık olduğunuzu belirtin</p>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Telefon *</label>
              <input
                type="tel"
                required
                value={formData.telefon}
                onChange={(e) => setFormData({...formData, telefon: e.target.value})}
                className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0XXX XXX XX XX"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">WhatsApp</label>
              <input
                type="tel"
                value={formData.whatsapp}
                onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="905XXXXXXXXX"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Website</label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({...formData, website: e.target.value})}
                className="w-full px-4 py-2.5 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://ornek.com"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all"
            >
              İşletmeyi Ekle
            </button>
          </form>

          {!isLoggedIn && (
            <div className="bg-white rounded-2xl p-6">
              <h3 className="font-bold text-gray-900 mb-2">Hesabınız var mı?</h3>
              <p className="text-sm text-gray-600 mb-4">Giriş yaparak işletmenizi yönetebilir, düzenleyebilir ve takip edebilirsiniz.</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setShowAuthModal(true);
                    setShowAddForm(false);
                  }}
                  className="flex-1 bg-gray-900 text-white py-2.5 rounded-lg font-medium hover:bg-gray-800 transition-colors"
                >
                  Giriş Yap
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setShowAuthModal(true);
                    setShowAddForm(false);
                  }}
                  className="flex-1 bg-purple-600 text-white py-2.5 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                >
                  Kayıt Ol
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Firma Profile
  if (selectedFirma) {
    const firma = firmalar.find(f => f.id === selectedFirma);
    return (
      <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col">
        <div className="bg-white shadow-sm p-4 flex items-center gap-3">
          <button onClick={() => setSelectedFirma(null)} className="text-gray-700">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-900 flex-1">İşletme Profili</h1>
          <button 
            onClick={() => toggleSaveFirm(firma.id)}
            className={savedFirms.includes(firma.id) ? 'text-green-600' : 'text-gray-400'}
          >
            {savedFirms.includes(firma.id) ? <Check size={24} /> : <Plus size={24} />}
          </button>
        </div>
        <div className="flex-1 overflow-auto pb-20">
          <div className="bg-white p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className={`${firma.logoColor} text-white font-bold text-2xl rounded-2xl w-20 h-20 flex items-center justify-center flex-shrink-0`}>
                {firma.logoText}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-xl font-bold text-gray-900">{firma.isim}</h2>
                  {firma.maviTik && (
                    <div className="bg-blue-500 rounded-full p-1">
                      <Check className="text-white" size={12} strokeWidth={3} />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Star className="text-orange-500 fill-orange-500" size={18} />
                  <span className="text-base font-semibold text-gray-900">{firma.yildiz.toFixed(1)}</span>
                  <span className="text-sm text-gray-500">({firma.yorum} yorum)</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {firma.reklam && (
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold">Reklam</span>
                  )}
                  <span className={`px-3 py-1 ${firma.acik ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} text-xs rounded-full font-semibold`}>
                    {firma.acik ? 'AÇIK' : 'KAPALI'}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">{firma.kategori}</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2 mb-4">
              <MapPin size={18} className="text-red-500 flex-shrink-0 mt-1" />
              <p className="text-sm text-gray-700">{firma.adres}</p>
            </div>

            {firma.acikMesaj && (
              <p className="text-sm text-gray-600 mb-4">
                <Clock size={16} className="inline mr-1" />
                {firma.acikMesaj}
              </p>
            )}

            <div className="grid grid-cols-3 gap-2 mb-4">
              {firma.website && (
                <a 
                  href={firma.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1.5 px-3 py-3 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-100 transition-colors"
                >
                  <Globe size={20} />
                  <span>Website</span>
                </a>
              )}
              {firma.telefon && (
                <a 
                  href={`tel:${firma.telefon.replace(/\s/g, '')}`}
                  className="flex flex-col items-center gap-1.5 px-3 py-3 bg-green-50 text-green-700 rounded-lg text-xs font-medium hover:bg-green-100 transition-colors"
                >
                  <Phone size={20} />
                  <span>Telefon</span>
                </a>
              )}
              {firma.whatsapp && (
                <a 
                  href={`https://wa.me/${firma.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1.5 px-3 py-3 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-medium hover:bg-emerald-100 transition-colors"
                >
                  <MessageCircle size={20} />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>

            {!firma.sahiplenilmis && (
              <button 
                onClick={() => {
                  setSelectedFirma(null);
                  setSelectedBusinessForVerify(firma.id);
                  setShowVerifyPage(true);
                }}
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all mb-4"
              >
                <User size={18} className="inline mr-2" />İşletmeyi Üzerine Al
              </button>
            )}

            {/* Sosyal Medya */}
            {firma.sosyalMedya && (
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">Sosyal Medya</h3>
                <div className="flex gap-3 flex-wrap">
                  {firma.sosyalMedya.instagram && (
                    <a 
                      href={firma.sosyalMedya.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-lg flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                  )}
                  {firma.sosyalMedya.facebook && (
                    <a 
                      href={firma.sosyalMedya.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                  )}
                  {firma.sosyalMedya.twitter && (
                    <a 
                      href={firma.sosyalMedya.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-black rounded-lg flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </a>
                  )}
                  {firma.sosyalMedya.linkedin && (
                    <a 
                      href={firma.sosyalMedya.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  )}
                  {firma.sosyalMedya.youtube && (
                    <a 
                      href={firma.sosyalMedya.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <h3 className="font-semibold text-gray-900 mb-3">QR Kod</h3>
              <div className="bg-white p-4 rounded-lg inline-block">
                <img src={generateQRCode(firma)} alt="QR Kod" className="w-40 h-40" />
              </div>
            </div>
          </div>

          <div className="bg-white mt-2 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Yorumlar ({firma.yorumlar.length})</h3>
              <button 
                onClick={() => alert('Yorum yapabilmeniz için hizmet almanız gerekmektedir.')}
                className="text-sm font-medium text-purple-600 hover:text-purple-700"
              >
                + Yorum Yap
              </button>
            </div>
            {firma.yorumlar.map(yorum => (
              <div key={yorum.id} className="mb-4 pb-4 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <User size={20} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{yorum.isim}</p>
                    <div className="flex items-center gap-1">
                      {[...Array(yorum.yildiz)].map((_, i) => (
                        <Star key={i} className="text-orange-500 fill-orange-500" size={12} />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">{yorum.tarih}</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-700">{yorum.yorum}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Alt Bar - Profilde de görünsün */}
        <div className={`bg-white border-t border-gray-200 px-4 py-3 flex items-center justify-around shadow-lg z-40 transition-all ${bottomBarSticky ? 'fixed bottom-0 left-0 right-0 max-w-md mx-auto' : ''}`}>
          <button onClick={() => { setSelectedFirma(null); setActiveTab('Rehber'); setSelectedCategory(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'Rehber' ? 'text-gray-900' : 'text-gray-400'}`}>
            <Menu size={24} />
            <span className="text-xs font-medium">Rehber</span>
          </button>
          <button onClick={() => { setSelectedFirma(null); setActiveTab('Kayıtlı'); setSelectedCategory(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'Kayıtlı' ? 'text-gray-900' : 'text-gray-400'}`}>
            <Bookmark size={24} />
            <span className="text-xs font-medium">Kayıtlı</span>
          </button>
          <button onClick={() => { setSelectedFirma(null); setActiveTab('Kategori'); setSelectedCategory(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'Kategori' ? 'text-gray-900' : 'text-gray-400'}`}>
            <Grid size={24} />
            <span className="text-xs font-medium">Kategori</span>
          </button>
          <button onClick={() => { setSelectedFirma(null); setActiveTab('Araçlar'); setSelectedCategory(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'Araçlar' ? 'text-gray-900' : 'text-gray-400'}`}>
            <Wrench size={24} />
            <span className="text-xs font-medium">Araçlar</span>
          </button>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    if (activeTab === 'Kategori' && !selectedCategory) {
      return (
        <div className="flex-1 overflow-auto px-4 py-3">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Kategoriler</h2>
          {kategoriler.map(kategori => (
            <button key={kategori.id} onClick={() => {
              setSelectedCategory(kategori.isim);
              setActiveTab('Rehber');
            }} className="w-full bg-white rounded-2xl p-4 mb-3 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
              <div className={`${kategori.renk} w-14 h-14 rounded-xl flex items-center justify-center text-2xl`}>{kategori.icon}</div>
              <div className="flex-1 text-left">
                <h3 className="font-bold text-gray-900 text-base">{kategori.isim}</h3>
                <p className="text-sm text-gray-500">{firmalar.filter(f => f.kategori === kategori.isim).length} işletme</p>
              </div>
            </button>
          ))}
        </div>
      );
    }

    if (activeTab === 'Araçlar') {
      return (
        <div className="flex-1 overflow-auto px-4 py-3">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Araçlar</h2>
          <button onClick={() => {
            setShowAddForm(true);
          }} className="w-full bg-white rounded-2xl p-5 mb-3 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
            <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-xl flex items-center justify-center">
              <Plus size={24} />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-gray-900 text-base">Rehbere Ekle</h3>
              <p className="text-sm text-gray-500">İşletmenizi rehbere ekleyin</p>
            </div>
          </button>
          <button onClick={() => {
            setShowAdPage(true);
          }} className="w-full bg-white rounded-2xl p-5 mb-3 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
            <div className="bg-green-100 text-green-700 w-12 h-12 rounded-xl flex items-center justify-center">
              <Megaphone size={24} />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-gray-900 text-base">Reklam Ver</h3>
              <p className="text-sm text-gray-500">İşletmenizi öne çıkarın</p>
            </div>
          </button>
          <button onClick={() => {
            setShowVerifyPage(true);
          }} className="w-full bg-white rounded-2xl p-5 mb-3 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
            <div className="bg-purple-100 text-purple-700 w-12 h-12 rounded-xl flex items-center justify-center">
              <div className="bg-blue-500 rounded-full p-1.5">
                <Check className="text-white" size={16} strokeWidth={3} />
              </div>
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-gray-900 text-base">İşletmeni Doğrula</h3>
              <p className="text-sm text-gray-500">Mavi tik kazanın</p>
            </div>
          </button>
        </div>
      );
    }

    return (
      <div className="flex-1 overflow-auto px-4 py-3">
        {selectedCategory && (
          <button onClick={() => setSelectedCategory(null)} className="mb-3 text-blue-600 text-sm font-medium">
            ← Kategorilere Dön
          </button>
        )}
        {filteredFirmalar.map(firma => {
          let borderColor = 'border-gray-200';
          if (firma.reklam) borderColor = 'border-green-500';
          else if (firma.maviTik) borderColor = 'border-blue-500';
          
          return (
          <div key={firma.id} className={`bg-white rounded-2xl mb-3 p-4 shadow-sm border-2 ${borderColor} relative`}>
            {firma.reklam && (
              <div className="absolute -top-1.5 right-2 bg-green-500 text-white text-[9px] px-2 py-0.5 rounded-full font-medium shadow-lg">
                REKLAM
              </div>
            )}
            <div onClick={() => setSelectedFirma(firma.id)} className="cursor-pointer">
            <div className="flex gap-3 mb-3">
              <div className={`${firma.logoColor} text-white font-bold text-lg rounded-2xl w-16 h-16 flex items-center justify-center flex-shrink-0`}>
                {firma.logoText}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-2 flex-1">
                    <h3 className="font-bold text-gray-900 text-base">{firma.isim}</h3>
                    {firma.maviTik && (
                      <div className="bg-blue-500 rounded-full p-0.5 flex-shrink-0">
                        <Check className="text-white" size={10} strokeWidth={4} />
                      </div>
                    )}
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); toggleSaveFirm(firma.id); }} className={`flex-shrink-0 ml-2 ${savedFirms.includes(firma.id) ? 'text-green-600' : 'text-gray-400'}`}>
                    {savedFirms.includes(firma.id) ? <Check size={20} /> : <Plus size={20} />}
                  </button>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Star className="text-orange-500 fill-orange-500" size={16} />
                  <span className="text-sm font-semibold text-gray-900">{firma.yildiz.toFixed(1)}</span>
                  <span className="text-sm text-gray-500">({firma.yorum})</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedHours({
                      days: firma.calismaSaatleri || 'Pazartesi - Cumartesi',
                      hours: '09:00 - 22:00',
                      isOpen: firma.acik,
                      message: firma.acikMesaj
                    });
                    setShowHoursModal(true);
                  }}
                  className="flex items-center gap-1.5 mb-3 text-sm text-gray-700 hover:text-green-600 transition-colors"
                >
                  <Clock size={14} className={firma.acik ? 'text-green-600' : 'text-red-600'} />
                  <span className={`font-medium ${firma.acik ? 'text-green-600' : 'text-red-600'}`}>
                    {firma.acik ? '09:00 - 22:00' : 'Kapalı'}
                  </span>
                </button>
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">{firma.adres}</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2" onClick={(e) => e.stopPropagation()}>
              {firma.website && (
                <a href={firma.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-100 transition-colors whitespace-nowrap flex-shrink-0">
                  <Globe size={14} />Website
                </a>
              )}
              {firma.telefon && (
                <a href={`tel:${firma.telefon.replace(/\s/g, '')}`} className="flex items-center gap-1.5 px-3 py-2 bg-green-50 text-green-700 rounded-lg text-xs font-medium hover:bg-green-100 transition-colors whitespace-nowrap flex-shrink-0">
                  <Phone size={14} />Telefon
                </a>
              )}
              {firma.whatsapp && (
                <a href={`https://wa.me/${firma.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-medium hover:bg-emerald-100 transition-colors whitespace-nowrap flex-shrink-0">
                  <MessageCircle size={14} />WhatsApp
                </a>
              )}
            </div>
            </div>
            {!firma.sahiplenilmis && (
              <div className="flex justify-end mt-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setClaimFirma(firma);
                    setShowClaimModal(true);
                  }}
                  className="text-xs text-gray-500 hover:text-purple-600 transition-colors"
                >
                  İşletmeyi Sahiplen
                </button>
              </div>
            )}
          </div>
        );
        })}
        {filteredFirmalar.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            {activeTab === 'Kayıtlı' ? 'Henüz kayıtlı firma yok' : 'Firma bulunamadı'}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col">
      <div className="bg-white shadow-sm p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Minore</h1>
        <div className="flex items-center gap-3">
          <button onClick={() => {
            setShowAddForm(true);
          }} className="flex items-center gap-1 text-gray-700 font-medium text-sm">
            <Plus size={20} />Rehbere ekle
          </button>
          <div className="relative">
            <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="text-gray-700">
              <MoreVertical size={20} />
            </button>
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
                {isLoggedIn ? (
                  <>
                    <div className="px-4 py-3 border-b border-gray-200">
                      <p className="font-semibold text-gray-900">{currentUser?.name}</p>
                      <p className="text-sm text-gray-500">{currentUser?.email}</p>
                    </div>
                    <button onClick={() => {
                      setShowAddForm(true);
                      setShowProfileMenu(false);
                    }} className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3">
                      <Building2 size={18} className="text-gray-600" />
                      <span className="text-sm font-medium">İşletmelerimi Yönet</span>
                    </button>
                    <button onClick={() => {
                      alert('Şifre değiştirme sayfası açılıyor... (Demo)');
                      setShowProfileMenu(false);
                    }} className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3">
                      <Settings size={18} className="text-gray-600" />
                      <span className="text-sm font-medium">Şifre Değiştir</span>
                    </button>
                    <button onClick={handleLogout} className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 text-red-600 border-t border-gray-200">
                      <LogOut size={18} />
                      <span className="text-sm font-medium">Çıkış Yap</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => {
                      setAuthMode('login');
                      setShowAuthModal(true);
                      setShowProfileMenu(false);
                    }} className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3">
                      <User size={18} className="text-gray-600" />
                      <span className="text-sm font-medium">Giriş Yap</span>
                    </button>
                    <button onClick={() => {
                      setAuthMode('register');
                      setShowAuthModal(true);
                      setShowProfileMenu(false);
                    }} className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3">
                      <Plus size={18} className="text-gray-600" />
                      <span className="text-sm font-medium">Kayıt Ol</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      {(activeTab === 'Rehber' || activeTab === 'Kayıtlı' || selectedCategory) && (
        <div className={`bg-white px-4 py-3 shadow-sm transition-all ${searchSticky ? 'sticky top-0 z-10' : ''}`}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 text-sm"
            />
          </div>
        </div>
      )}
      {renderContent()}
      <div className="bg-white border-t border-gray-200 px-4 py-3 flex items-center justify-around">
        <button onClick={() => { setActiveTab('Rehber'); setSelectedCategory(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'Rehber' ? 'text-gray-900' : 'text-gray-400'}`}>
          <Menu size={24} />
          <span className="text-xs font-medium">Rehber</span>
        </button>
        <button onClick={() => { setActiveTab('Kayıtlı'); setSelectedCategory(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'Kayıtlı' ? 'text-gray-900' : 'text-gray-400'}`}>
          <Bookmark size={24} />
          <span className="text-xs font-medium">Kayıtlı</span>
        </button>
        <button onClick={() => { setActiveTab('Kategori'); setSelectedCategory(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'Kategori' ? 'text-gray-900' : 'text-gray-400'}`}>
          <Grid size={24} />
          <span className="text-xs font-medium">Kategori</span>
        </button>
        <button onClick={() => { setActiveTab('Araçlar'); setSelectedCategory(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'Araçlar' ? 'text-gray-900' : 'text-gray-400'}`}>
          <Wrench size={24} />
          <span className="text-xs font-medium">Araçlar</span>
        </button>
      </div>
    </div>
  );
};

export default FirmaRehberi;