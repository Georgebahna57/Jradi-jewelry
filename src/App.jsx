import { useState, useEffect, useRef } from 'react';
import { db, auth } from './firebase'; 
import { collection, onSnapshot, addDoc, deleteDoc, doc, setDoc, getDoc } from 'firebase/firestore';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';

const translations = {
  en: {
    title: 'Jradi Jewelry',
    subtitle: 'Luxury Jewelry Collection',
    heroTitle: 'Timeless Beauty',
    heroSubtitle: 'Gold, Silver & Zircon',
    featured: 'Featured Pieces',
    shopByCategory: 'Shop by Category',
    zircon: 'Zircon', silver: 'Silver', gold: 'Gold',
    men: 'Men', women: 'Women', kids: 'Kids',
    viewAll: 'View All', collection: 'Our Collection', collectionDesc: 'Exquisite pieces crafted with passion',
    aboutUs: 'About Us', aboutDesc: 'Jradi Jewelry has been crafting fine jewelry since 1995. Our master artisans combine traditional techniques with modern design.',
    ourWorkshop: 'Our Workshop', watchVideo: 'Watch Our Story', contactUs: 'Contact Us',
    phone: 'Phone', whatsapp: 'WhatsApp', email: 'Email',
    addItem: '+ Add Item', cancel: '✕ Cancel', itemName: 'Item Name', nameAr: 'Arabic Name',
    weight: 'Weight (grams)', size: 'Size', laborCost: 'Labor Cost ($)', material: 'Material',
    itemCode: 'Item Code', category: 'Category', gender: 'Gender', featuredItem: 'Featured Item',
    uploadPhoto: 'Upload Your Photo', takePhoto: 'Take Photo', preview: 'Preview', close: 'Close',
    savePublish: '✨ Save & Publish', ref: 'Ref', deleteItem: '🗑️ Delete Item',
    footerTitle: 'Jradi Jewelry', rights: '© 2026 All Rights Reserved',
    contact: 'Contact us on WhatsApp', confirmDelete: 'Delete this item?', saveError: 'Error saving',
    loading: 'Loading...', grams: 'g', usd: '$', code: 'Code', inquire: 'Inquire on WhatsApp',
    clickToEnlarge: 'Click to enlarge', imageRequired: 'Please upload image',
    search: 'Search jewelry...', login: 'Admin Login', logout: 'Logout', email: 'Email', password: 'Password',
    loginBtn: 'Login', welcome: 'Welcome', 
    installApp: '📱 Install App',
    zoomIn: 'Zoom In', zoomOut: 'Zoom Out', close: 'Close',
    exportCSV: '📊 Export CSV',
    changeCover: '🖼️ Change Cover',
    settings: '⚙️ Settings',
    phoneNumber: 'Phone Number',
    whatsappNumber: 'WhatsApp Number',
    whatsappNumber2: 'WhatsApp Number 2',
    emailAddress: 'Email Address',
    gold18: '18K Gold', gold21: '21K Gold',
    address: 'Address',
    workingHours: 'Working Hours',
    socialMedia: 'Social Media',
    facebook: 'Facebook',
    instagram: 'Instagram',
    tiktok: 'Tiktok',
    saveSettings: 'Save Settings',
    aboutTitle: 'About Title',
    aboutDescription: 'About Description',
    yearsExperience: 'Years Experience',
    clientsCount: 'Clients Count',
    designsCount: 'Designs Count',
    contactInfo: 'Contact Information',
    followUs: 'Follow Us'
      },
  ar: {
    title: 'مجوهرات الجرادي', subtitle: 'مجموعة المجوهرات الفاخرة',
    heroTitle: 'جمال خالد', heroSubtitle: 'ذهب، فضة وزيركون',
    featured: 'قطع مختارة', shopByCategory: 'تسوق حسب القسم',
    zircon: 'زيركون', silver: 'فضة', gold: 'ذهب',
    men: 'رجالي', women: 'نسائي', kids: 'ولادي',
    viewAll: 'عرض الكل', collection: 'مجموعتنا', collectionDesc: 'قطع فاخرة صُنعت بشغف',
    aboutUs: 'من نحن', aboutDesc: 'مجوهرات الجرادي تصنع المجوهرات الراقية منذ عام 1995.',
    ourWorkshop: 'معملنا', watchVideo: 'شاهد قصتنا', contactUs: 'تواصل معنا',
    phone: 'هاتف', whatsapp: 'واتساب', email: 'بريد',
    weight: 'الوزن (غرام)', size: 'المقاس', laborCost: 'أجور الصناعة ($)', material: 'المادة',
    itemCode: 'كود القطعة', category: 'القسم', gender: 'الجنس', featuredItem: 'قطعة مختارة',
    uploadPhoto: 'ارفع صورتك', takePhoto: 'التقط صورة', preview: 'معاينة', close: 'إغلاق',
    savePublish: '✨ حفظ ونشر', ref: 'رقم', deleteItem: '🗑️ حذف المنتج',
    footerTitle: 'مجوهرات الجرادي', rights: '© 2026 جميع الحقوق محفوظة',
    contact: 'تواصل عبر الواتساب', confirmDelete: 'هل تريد الحذف؟', saveError: 'حدث خطأ',
    loading: 'جاري التحميل...', grams: 'غرام', usd: '$', code: 'الكود', inquire: 'استفسر عبر الواتساب',
    clickToEnlarge: 'اضغط للتكبير', imageRequired: 'الرجاء رفع صورة',
    search: 'ابحث في المجوهرات...', login: 'دخول المسؤول', logout: 'تسجيل خروج', email: 'البريد', password: 'كلمة المرور',
    loginBtn: 'دخول', welcome: 'أهلاً', 
    installApp: '📱 ثبت التطبيق',
    zoomIn: 'تكبير', zoomOut: 'تصغير', close: 'إغلاق',
    exportCSV: '📊 تصدير CSV',
    changeCover: '🖼️ تغيير الغلاف',
    settings: '⚙️ الإعدادات',
    phoneNumber: 'رقم الهاتف',
    whatsappNumber: 'رقم الواتساب',
    whatsappNumber2: 'رقم الواتساب 2',
    emailAddress: 'عنوان البريد',
    address: 'العنوان',
    gold18: 'ذهب 18 قيراط', gold21: 'ذهب 21 قيراط',
    workingHours: 'ساعات العمل',
    socialMedia: 'مواقع التواصل',
    facebook: 'فيسبوك',
    instagram: 'انستغرام',
    tiktok: 'تيك توك',
    saveSettings: 'حفظ الإعدادات',
    aboutTitle: 'عنوان من نحن',
    aboutDescription: 'وصف من نحن',
    yearsExperience: 'سنوات الخبرة',
    clientsCount: 'عدد العملاء',
    designsCount: 'عدد التصاميم',
    contactInfo: 'معلومات التواصل',
    followUs: 'تابعنا'
  }
};

const categories = ['zircon', 'silver', 'gold18', 'gold21'];
const genders = ['women', 'men', 'kids'];

const defaultCategoryCovers = {
  zircon: 'https://images.unsplash.com/photo-1515562140507-6238303fb340?w=400&q=80',
  silver: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80',
  gold18: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&q=80',
  gold21: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&q=80',
  women: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&q=80',
  men: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80',
  kids: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&q=80'
};

const defaultSettings = {
  whatsappNumber: '',
  whatsappNumber2: '',
  phoneNumber: '',
  emailAddress: '',
  address: '',
  workingHours: '',
  facebook: '',
  instagram: '',
  tiktok: '',
  aboutTitle: '',
  aboutDescription: '',
  yearsExperience: '29+',
  clientsCount: '10K+',
  designsCount: '50+'
};

const GoldShimmer = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-amber-100 opacity-30"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-amber-200/40 to-yellow-400/20 blur-3xl animate-pulse"
            style={{
              width: `${200 + i * 100}px`,
              height: `${200 + i * 100}px`,
              top: `${Math.random() * 80}%`,
              left: `${Math.random() * 80}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${4 + i}s`
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23d4af37%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
    </div>
  );
};

const SocialLinks = ({ settings, t, className = "" }) => {
  const hasSocial = settings?.facebook || settings?.instagram || settings?.tiktok;
  if (!hasSocial) return null;
  
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      {settings.facebook && (
        <a href={settings.facebook} target="_blank" rel="noopener noreferrer" 
          className="w-12 h-12 rounded-full bg-amber-600 hover:bg-amber-500 flex items-center justify-center text-white transition-all hover:scale-110 shadow-lg">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        </a>
      )}
      {settings.instagram && (
        <a href={settings.instagram} target="_blank" rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-600 via-orange-500 to-yellow-500 hover:opacity-90 flex items-center justify-center text-white transition-all hover:scale-110 shadow-lg">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
          </svg>
        </a>
      )}
      {settings.tiktok && (
        <a href={settings.tiktok} target="_blank" rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-amber-800 hover:bg-amber-700 flex items-center justify-center text-white transition-all hover:scale-110 shadow-lg border border-amber-600">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
          </svg>
        </a>
      )}
    </div>
  );
};

function App() {
  const [lang, setLang] = useState('en');
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedGender, setSelectedGender] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [enlargedImage, setEnlargedImage] = useState(null);
  const [imageZoom, setImageZoom] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  const [heroImage, setHeroImage] = useState('https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1200&q=80');
  const [showHeroPicker, setShowHeroPicker] = useState(false);
  
  const [categoryCovers, setCategoryCovers] = useState(defaultCategoryCovers);
  
  const [showLogin, setShowLogin] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstall, setShowInstall] = useState(false);
  
  const [newItem, setNewItem] = useState({ 
    code: '', nameEn: '', nameAr: '', weight: '', material: 'gold', 
    size: '', laborCost: '', category: 'gold18', gender: 'women', 
    featured: false, image: '' 
  });
  
  const [showCategoryCoverPicker, setShowCategoryCoverPicker] = useState(false);
  const [selectedCategoryForCover, setSelectedCategoryForCover] = useState(null);
  
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState(defaultSettings);
  const [settingsForm, setSettingsForm] = useState(defaultSettings);
  
  const productImageRef = useRef(null);
  
  const t = translations[lang];
  const isRTL = lang === 'ar';

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsAdmin(!!user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstall(true);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const installPWA = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') setShowInstall(false);
  };

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'hero'), (docSnap) => {
      if (docSnap.exists()) {
        setHeroImage(docSnap.data().url);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'settings'), (snapshot) => {
      const covers = { ...defaultCategoryCovers };
      snapshot.docs.forEach(d => {
        if (d.id.endsWith('_cover')) {
          const cat = d.id.replace('_cover', '');
          if ([...categories, ...genders].includes(cat)) {
            covers[cat] = d.data().url;
          }
        }
      });
      setCategoryCovers(covers);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'products'), (snapshot) => {
      const items = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setProducts(items);
      setFeaturedProducts(items.filter(p => p.featured));
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const loadSettings = async () => {
      const docRef = doc(db, 'settings', 'general');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setSettings({ ...defaultSettings, ...data });
        setSettingsForm({ ...defaultSettings, ...data });
      }
    };
    loadSettings();
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    const results = products.filter(p => 
      p.nameEn?.toLowerCase().includes(q) ||
      p.nameAr?.includes(q) ||
      p.code?.toLowerCase().includes(q) ||
      p.category?.toLowerCase().includes(q)
    );
    setSearchResults(results);
  }, [searchQuery, products]);

  const generateCode = () => {
    const prefix = 'JRD';
    const random = Math.floor(100 + Math.random() * 900);
    return `${prefix}-${random}`;
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => setNewItem(prev => ({ ...prev, image: event.target.result }));
    reader.readAsDataURL(file);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!newItem.image) { alert(t.imageRequired); return; }
    try {
      await addDoc(collection(db, 'products'), {
        code: newItem.code || generateCode(), nameEn: newItem.nameEn, nameAr: newItem.nameAr,
        weight: parseFloat(newItem.weight) || 0, material: newItem.material || 'gold',
        size: newItem.size, laborCost: parseFloat(newItem.laborCost) || 0,
        category: newItem.category, gender: newItem.gender, featured: newItem.featured,
        image: newItem.image, createdAt: Date.now()
      });
      setNewItem({ code: '', nameEn: '', nameAr: '', weight: '', material: 'gold', size: '', laborCost: '', category: 'gold', gender: 'women', featured: false, image: '' });
      setShowForm(false);
    } catch (err) { alert(t.saveError); }
  };

  const deleteProduct = async (id) => {
    if (window.confirm(t.confirmDelete)) {
      try { await deleteDoc(doc(db, 'products', id)); } catch (err) {}
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
      setShowLogin(false);
      setLoginEmail(''); setLoginPassword('');
    } catch (err) { alert('Login failed: ' + err.message); }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const getProductName = (product) => isRTL && product.nameAr ? product.nameAr : (product.nameEn || product.name);

  const getFilteredProducts = () => {
    let filtered = products;
    if (selectedCategory) filtered = filtered.filter(p => p.category === selectedCategory);
    if (selectedGender) filtered = filtered.filter(p => p.gender === selectedGender);
    return filtered;
  };

  const handleWhatsAppClick = async (product) => {
  const phone = settings.whatsappNumber || '';
  const prefix = lang === 'ar' ? 'استفسار عن القطعة:' : 'Inquiry about item:';
  
  const details = lang === 'ar'
    ? `كود: ${product.code || 'N/A'}
الاسم: ${getProductName(product)}
الوزن: ${product.weight || 'N/A'}g
المادة: ${product.material || 'N/A'}
المقاس: ${product.size || 'N/A'}
أجور الصناعة: $${product.laborCost || 'N/A'}
القسم: ${t[product.category] || product.category}
الجنس: ${t[product.gender] || product.gender}`
    : `Code: ${product.code || 'N/A'}
Name: ${getProductName(product)}
Weight: ${product.weight || 'N/A'}g
Material: ${product.material || 'N/A'}
Size: ${product.size || 'N/A'}
Labor Cost: $${product.laborCost || 'N/A'}
Category: ${t[product.category] || product.category}
Gender: ${t[product.gender] || product.gender}`;

  const fullMessage = `${prefix}\n\n${details}`;

  try {
    if (navigator.share && navigator.canShare) {
      const response = await fetch(product.image);
      const blob = await response.blob();
      const file = new File([blob], `${product.code || 'product'}.jpg`, { type: 'image/jpeg' });

      const shareData = {
        title: getProductName(product),
        text: fullMessage,
        files: [file]
      };

      if (navigator.canShare(shareData)) {
        await navigator.share(shareData);
        return;
      }
    }
  } catch (err) {
    console.log('Web Share failed or cancelled:', err);
  }

  const message = encodeURIComponent(fullMessage);
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
};

  const exportToCSV = () => {
    const headers = ['Code', 'Name (EN)', 'Name (AR)', 'Weight', 'Material', 'Size', 'Labor Cost', 'Category', 'Gender','Gold Type', 'Featured', 'Image URL'];
    
    const rows = products.map(p => [
      p.code || '',
      p.nameEn || '',
      p.nameAr || '',
      p.weight || '',
      p.material || '',
      p.size || '',
      p.laborCost || '',
      p.category || '',
      p.gender || '',
      p.featured ? 'Yes' : 'No',
      p.image || ''
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `jradi-jewelry-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, 'settings', 'general'), { ...settingsForm, updatedAt: Date.now() });
      setSettings({ ...settingsForm });
      setShowSettings(false);
      alert(lang === 'ar' ? 'تم حفظ الإعدادات!' : 'Settings saved!');
    } catch (err) {
      alert(t.saveError);
    }
  };

  const ProductCard = ({ product, isFeatured = false }) => {
    return (
      <div 
        className="group bg-white/80 backdrop-blur rounded-2xl overflow-hidden border border-amber-100 hover:border-amber-300 transition-all duration-500 hover:shadow-xl hover:shadow-amber-200/50 hover:-translate-y-2"
      >
        <div 
          className={`overflow-hidden relative bg-amber-50 ${isFeatured ? 'h-48' : 'h-64'} cursor-pointer`}
          onClick={() => {
            setEnlargedImage(product.image);
            setImageZoom(1);
          }}
        >
          <img 
            src={product.image} 
            alt={getProductName(product)} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-transparent"></div>
          
          <div className={`absolute top-3 ${isRTL ? 'right-3' : 'left-3'} bg-white/90 text-amber-700 text-xs font-bold px-2 py-1 rounded-full border border-amber-200`}>
            {product.code}
          </div>
          
          <div className="absolute bottom-2 right-2 bg-white/80 text-amber-800 text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
            🔍 {t.clickToEnlarge}
          </div>
        </div>
        
        <div className="p-5">
          <h3 className="font-bold text-lg text-amber-900 mb-2 group-hover:text-amber-600 transition-colors text-center">
            {getProductName(product)}
          </h3>
          
          {!isFeatured && (
            <>
              <div className="space-y-1 mb-3 text-sm">
                <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="text-amber-700/70">{t.code}:</span>
                  <span className="text-amber-800 font-mono font-bold">{product.code}</span>
                </div>
                <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="text-amber-700/70">{t.size}:</span>
                  <span className="text-amber-900">{product.size}</span>
                </div>
                <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="text-amber-700/70">{t.weight}:</span>
                  <span className="text-amber-900">{product.weight} {t.grams}</span>
                </div>
                <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="text-amber-700/70">{t.laborCost}:</span>
                  <span className="text-amber-700 font-bold">${parseFloat(product.laborCost).toLocaleString()}</span>
                </div>
              </div>

              <button 
                onClick={(e) => { e.stopPropagation(); handleWhatsAppClick(product); }}
                className="block w-full bg-green-600 hover:bg-green-500 text-white text-center py-2.5 rounded-xl font-bold transition-all hover:scale-[1.02] text-sm flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                {t.inquire}
              </button>
              
              {isAdmin && (
                <button 
                  onClick={(e) => {e.stopPropagation(); deleteProduct(product.id)}} 
                  className="mt-2 w-full py-1.5 text-red-500 text-xs border border-red-200 rounded-lg hover:bg-red-50 transition-all"
                >
                  {t.deleteItem}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    );
  };

  const renderHome = () => (
    <>
      <div className="relative h-[500px] overflow-hidden">
        <GoldShimmer />
        <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-amber-50 via-amber-50/60 to-transparent"></div>
        
        {isAdmin && (
          <button 
            onClick={() => setShowHeroPicker(true)}
            className="absolute top-4 right-4 bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-amber-400 transition-all z-50 flex items-center gap-2 shadow-lg"
          >
            🖼️ {t.changeCover}
          </button>
        )}
        
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="text-center max-w-2xl px-4">
            <h2 className="text-6xl font-bold text-amber-900 mb-6 drop-shadow-lg">{t.heroTitle}</h2>
            <p className="text-2xl text-amber-600 mb-8">{t.heroSubtitle}</p>
            <button onClick={() => setCurrentPage('collection')} className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-amber-500/50 transition-all hover:scale-105">
              {t.viewAll}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-amber-800 mb-3">{t.featured}</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map(p => <ProductCard key={p.id} product={p} isFeatured />)}
        </div>
      </div>

      <div className="bg-amber-50/50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-800 mb-3">{t.shopByCategory}</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map(cat => (
              <button key={cat} onClick={() => { setSelectedCategory(cat); setCurrentPage('collection'); }}
                className="group relative h-48 rounded-2xl overflow-hidden border border-amber-100 hover:border-amber-300 transition-all shadow-sm">
                <img src={categoryCovers[cat]} alt={t[cat]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-amber-900/40 group-hover:bg-amber-900/30 transition-all"></div>
                <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white drop-shadow-lg">{t[cat]}</span>
                
                {isAdmin && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCategoryForCover(cat);
                      setShowCategoryCoverPicker(true);
                    }}
                    className="absolute top-2 right-2 bg-amber-500 text-white px-2 py-1 rounded-full text-xs font-bold hover:bg-amber-400 transition-all z-10"
                  >
                    🖼️
                  </button>
                )}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6">
            {genders.map(gender => (
              <button key={gender} onClick={() => { setSelectedGender(gender); setCurrentPage('collection'); }}
                className="group relative h-32 rounded-2xl overflow-hidden border border-amber-100 hover:border-amber-300 transition-all shadow-sm">
                <img src={categoryCovers[gender]} alt={t[gender]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-amber-900/40 group-hover:bg-amber-900/30 transition-all"></div>
                <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white group-hover:text-amber-100 transition-colors drop-shadow-lg">{t[gender]}</span>
                
                {isAdmin && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCategoryForCover(gender);
                      setShowCategoryCoverPicker(true);
                    }}
                    className="absolute top-2 right-2 bg-amber-500 text-white px-2 py-1 rounded-full text-xs font-bold hover:bg-amber-400 transition-all z-10"
                  >
                    🖼️
                  </button>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderCollection = () => (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-wrap gap-3 mb-8 justify-center">
        <button onClick={() => { setSelectedCategory(null); setSelectedGender(null); }}
          className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${!selectedCategory && !selectedGender ? 'bg-amber-500 text-white' : 'bg-white text-amber-700 hover:bg-amber-50 border border-amber-200'}`}>{t.viewAll}</button>
        {categories.map(cat => (
          <button key={cat} onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${selectedCategory === cat ? 'bg-amber-500 text-white' : 'bg-white text-amber-700 hover:bg-amber-50 border border-amber-200'}`}>{t[cat]}</button>
        ))}
        {genders.map(gender => (
          <button key={gender} onClick={() => setSelectedGender(gender === selectedGender ? null : gender)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${selectedGender === gender ? 'bg-amber-500 text-white' : 'bg-white text-amber-700 hover:bg-amber-50 border border-amber-200'}`}>{t[gender]}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {getFilteredProducts().map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );

  const renderAbout = () => {
    const aboutDesc = settings.aboutDescription || t.aboutDesc;
    const aboutTitle = settings.aboutTitle || t.aboutUs;
    
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl font-bold text-amber-800 mb-6">{aboutTitle}</h2>
            <p className="text-amber-900/70 text-lg leading-relaxed mb-6">{aboutDesc}</p>
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                {n: settings.yearsExperience || '29+', l: lang === 'ar' ? 'سنة' : 'Years'},
                {n: settings.clientsCount || '10K+', l: lang === 'ar' ? 'عميل' : 'Clients'},
                {n: settings.designsCount || '50+', l: lang === 'ar' ? 'تصميم' : 'Designs'}
              ].map(s => (
                <div key={s.l} className="bg-white/80 rounded-2xl p-4 border border-amber-200 shadow-sm">
                  <div className="text-3xl font-bold text-amber-600">{s.n}</div>
                  <div className="text-sm text-amber-800/60">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden border border-amber-200 shadow-2xl">
            <img src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&q=80" alt="Workshop" className="w-full h-80 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-amber-50 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <button className="w-full bg-amber-500 hover:bg-amber-400 text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2">▶️ {t.watchVideo}</button>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-amber-100/50 to-amber-200/30 rounded-3xl p-8 border border-amber-200">
          <h3 className="text-2xl font-bold text-amber-800 mb-6 text-center">{t.contactUs}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a 
              href={`tel:+${settings.phoneNumber || ''}`}
              className="bg-white/80 rounded-2xl p-6 text-center border border-amber-100 hover:border-amber-300 transition-all hover:-translate-y-1 block shadow-sm"
            >
              <div className="text-3xl mb-2">📞</div>
              <div className="text-amber-900 font-bold">{t.phone}</div>
              <div className="text-amber-600">+{settings.phoneNumber || ''}</div>
            </a>
            
            <a 
              href={`https://wa.me/${settings.whatsappNumber || ''}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white/80 rounded-2xl p-6 text-center border border-amber-100 hover:border-green-300 transition-all hover:-translate-y-1 block shadow-sm"
            >
              <div className="text-3xl mb-2">💬</div>
              <div className="text-amber-900 font-bold">{t.whatsapp} 1</div>
              <div className="text-green-600">+{settings.whatsappNumber || ''}</div>
            </a>
            
            <a 
              href={`mailto:${settings.emailAddress || ''}`}
              className="bg-white/80 rounded-2xl p-6 text-center border border-amber-100 hover:border-amber-300 transition-all hover:-translate-y-1 block shadow-sm"
            >
              <div className="text-3xl mb-2">✉️</div>
              <div className="text-amber-900 font-bold">{t.email}</div>
              <div className="text-amber-600">{settings.emailAddress || ''}</div>
            </a>
          </div>
          
          {settings.whatsappNumber2 && (
            <div className="mt-6 flex justify-center">
              <a 
                href={`https://wa.me/${settings.whatsappNumber2}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/80 rounded-2xl p-6 text-center border border-amber-100 hover:border-green-300 transition-all hover:-translate-y-1 block max-w-sm w-full shadow-sm"
              >
                <div className="text-3xl mb-2">💬</div>
                <div className="text-amber-900 font-bold">{t.whatsapp} 2</div>
                <div className="text-green-600">+{settings.whatsappNumber2}</div>
              </a>
            </div>
          )}

          {(settings.address || settings.workingHours) && (
            <div className="mt-6 text-center space-y-2">
              {settings.address && <p className="text-amber-800/60 text-sm">📍 {settings.address}</p>}
              {settings.workingHours && <p className="text-amber-800/60 text-sm">🕐 {settings.workingHours}</p>}
            </div>
          )}

          <div className="mt-8">
            <h4 className="text-center text-amber-900 font-bold mb-4">{t.followUs}</h4>
            <SocialLinks settings={settings} t={t} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-100 text-amber-950 font-sans ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <header className="bg-white/80 backdrop-blur-md border-b border-amber-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img 
              src="/logo.png" 
              alt="Jradi" 
              className="h-12 w-auto object-contain"
              onError={e => {e.target.src = '/favicon.png'; e.target.onerror = null;}}
            />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent">{t.title}</h1>
              <p className="text-xs text-amber-700/60">{t.subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="relative hidden md:block">
              <input type="text" placeholder={t.search} value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                className="bg-amber-50/50 border border-amber-200 rounded-full px-4 py-2 text-sm text-amber-900 placeholder-amber-400 focus:border-amber-500 focus:outline-none w-48" />
              {searchQuery && searchResults.length > 0 && (
                <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl border border-amber-200 shadow-xl max-h-60 overflow-y-auto z-50">
                  {searchResults.map(p => (
                    <button key={p.id} onClick={() => { setSearchQuery(''); setCurrentPage('collection'); }}
                      className="w-full text-left px-4 py-2 hover:bg-amber-50 transition-all flex items-center gap-2">
                      <img src={p.image} className="w-8 h-8 rounded object-cover" alt="" />
                      <span className="text-sm text-amber-900">{getProductName(p)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <nav className="hidden md:flex items-center gap-1">
              {['home','collection','about'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)}
                  className={`px-3 py-2 rounded-full text-xs font-bold transition-all ${currentPage===p?'bg-amber-500 text-white':'text-amber-700 hover:text-amber-900'}`}>
                  {p==='home'?(lang==='en'?'Home':'الرئيسية'):p==='collection'?(lang==='en'?'Collection':'المجموعة'):(lang==='en'?'About':'من نحن')}
                </button>
              ))}
            </nav>

            <button onClick={() => setLang(lang==='en'?'ar':'en')} className="bg-amber-100 hover:bg-amber-200 text-amber-800 px-3 py-2 rounded-full text-xs font-bold transition-all border border-amber-200">
              {lang==='en'?'🇸🇦':'🇺🇸'}
            </button>

            {isAdmin ? (
              <>
                <button onClick={() => setShowForm(!showForm)} className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg hover:scale-105 transition-all">
                  {showForm?t.cancel:t.addItem}
                </button>
                <button onClick={exportToCSV} className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-full text-xs font-bold transition-all">
                  {t.exportCSV}
                </button>
                <button onClick={() => { setSettingsForm({...settings}); setShowSettings(true); }} className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-full text-xs font-bold transition-all">
                  {t.settings}
                </button>
                <button onClick={handleLogout} className="bg-red-500 hover:bg-red-400 text-white px-3 py-2 rounded-full text-xs font-bold">
                  {t.logout}
                </button>
              </>
            ) : (
              <button onClick={() => setShowLogin(true)} className="text-amber-600 hover:text-amber-800 text-xs">
                🔐 {t.login}
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="md:hidden bg-amber-50/80 border-b border-amber-200">
        <div className="flex justify-center gap-2 p-2">
          {['home','collection','about'].map(p => (
            <button key={p} onClick={() => setCurrentPage(p)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${currentPage===p?'bg-amber-500 text-white':'text-amber-700'}`}>
              {p==='home'?(lang==='en'?'Home':'الرئيسية'):p==='collection'?(lang==='en'?'Collection':'المجموعة'):(lang==='en'?'About':'من نحن')}
            </button>
          ))}
        </div>
      </div>

      {showInstall && (
        <div className="bg-amber-500/20 border-b border-amber-500/30 p-3 text-center">
          <span className="text-amber-700 text-sm mr-3">{t.installApp}</span>
          <button onClick={installPWA} className="bg-amber-500 text-white px-4 py-1 rounded-full text-sm font-bold hover:bg-amber-400 transition-all">
            {lang==='en'?'Install':'تثبيت'}
          </button>
          <button onClick={() => setShowInstall(false)} className="text-amber-600 ml-3 text-sm">✕</button>
        </div>
      )}

      {currentPage==='home'&&renderHome()}
      {currentPage==='collection'&&renderCollection()}
      {currentPage==='about'&&renderAbout()}

      {showLogin && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <form onSubmit={handleLogin} className="bg-white rounded-2xl p-6 border border-amber-300 max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-amber-800">{t.login}</h3>
              <button onClick={() => setShowLogin(false)} className="text-amber-400 hover:text-amber-900">✕</button>
            </div>
            <input type="email" placeholder={t.email} value={loginEmail} onChange={e=>setLoginEmail(e.target.value)}
              className="w-full mb-3 p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900" required />
            <input type="password" placeholder={t.password} value={loginPassword} onChange={e=>setLoginPassword(e.target.value)}
              className="w-full mb-4 p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900" required />
            <button type="submit" className="w-full bg-amber-500 text-white p-4 rounded-xl font-bold hover:bg-amber-600 transition-all">{t.loginBtn}</button>
          </form>
        </div>
      )}

      {showSettings && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <form onSubmit={saveSettings} className="bg-white rounded-2xl p-6 border border-amber-300 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-amber-800">{t.settings}</h3>
              <button onClick={() => setShowSettings(false)} className="text-amber-400 hover:text-amber-900 text-2xl">✕</button>
            </div>
            
            <div className="space-y-4">
              <div className="border-b border-amber-100 pb-4">
                <h4 className="text-lg font-bold text-amber-900 mb-3">{t.contactInfo}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="text-amber-700 text-xs mb-1 block">{t.whatsappNumber}</label>
                    <input type="text" value={settingsForm.whatsappNumber} onChange={e=>setSettingsForm({...settingsForm, whatsappNumber: e.target.value})}
                      className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="96170XXXXXX" />
                  </div>
                  <div>
                    <label className="text-amber-700 text-xs mb-1 block">{t.whatsappNumber2}</label>
                    <input type="text" value={settingsForm.whatsappNumber2} onChange={e=>setSettingsForm({...settingsForm, whatsappNumber2: e.target.value})}
                      className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="96170XXXXXX" />
                  </div>
                  <div>
                    <label className="text-amber-700 text-xs mb-1 block">{t.phoneNumber}</label>
                    <input type="text" value={settingsForm.phoneNumber} onChange={e=>setSettingsForm({...settingsForm, phoneNumber: e.target.value})}
                      className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="96170XXXXXX" />
                  </div>
                  <div>
                    <label className="text-amber-700 text-xs mb-1 block">{t.emailAddress}</label>
                    <input type="email" value={settingsForm.emailAddress} onChange={e=>setSettingsForm({...settingsForm, emailAddress: e.target.value})}
                      className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="email@example.com" />
                  </div>
                  <div>
                    <label className="text-amber-700 text-xs mb-1 block">{t.address}</label>
                    <input type="text" value={settingsForm.address} onChange={e=>setSettingsForm({...settingsForm, address: e.target.value})}
                      className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="Address" />
                  </div>
                  <div>
                    <label className="text-amber-700 text-xs mb-1 block">{t.workingHours}</label>
                    <input type="text" value={settingsForm.workingHours} onChange={e=>setSettingsForm({...settingsForm, workingHours: e.target.value})}
                      className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="Mon-Sat: 9AM - 7PM" />
                  </div>
                </div>
              </div>
              
              <div className="border-b border-amber-100 pb-4">
                <h4 className="text-lg font-bold text-amber-900 mb-3">{t.aboutUs}</h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-amber-700 text-xs mb-1 block">{t.aboutTitle}</label>
                    <input type="text" value={settingsForm.aboutTitle} onChange={e=>setSettingsForm({...settingsForm, aboutTitle: e.target.value})}
                      className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder={lang==='ar'?'مجوهرات الجرادي':'Jradi Jewelry'} />
                  </div>
                  <div>
                    <label className="text-amber-700 text-xs mb-1 block">{t.aboutDescription}</label>
                    <textarea value={settingsForm.aboutDescription} onChange={e=>setSettingsForm({...settingsForm, aboutDescription: e.target.value})}
                      className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm h-24 resize-none" 
                      placeholder={lang==='ar'?'مجوهرات الجرادي تصنع المجوهرات الراقية منذ عام 1995...':'Jradi Jewelry has been crafting fine jewelry since 1995...'} />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-amber-700 text-xs mb-1 block">{t.yearsExperience}</label>
                      <input type="text" value={settingsForm.yearsExperience} onChange={e=>setSettingsForm({...settingsForm, yearsExperience: e.target.value})}
                        className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="29+" />
                    </div>
                    <div>
                      <label className="text-amber-700 text-xs mb-1 block">{t.clientsCount}</label>
                      <input type="text" value={settingsForm.clientsCount} onChange={e=>setSettingsForm({...settingsForm, clientsCount: e.target.value})}
                        className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="10K+" />
                    </div>
                    <div>
                      <label className="text-amber-700 text-xs mb-1 block">{t.designsCount}</label>
                      <input type="text" value={settingsForm.designsCount} onChange={e=>setSettingsForm({...settingsForm, designsCount: e.target.value})}
                        className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="50+" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-bold text-amber-900 mb-3">{t.socialMedia}</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="text-amber-700 text-xs mb-1 block">{t.facebook}</label>
                    <input type="text" value={settingsForm.facebook} onChange={e=>setSettingsForm({...settingsForm, facebook: e.target.value})}
                      className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="https://facebook.com/..." />
                  </div>
                  <div>
                    <label className="text-amber-700 text-xs mb-1 block">{t.instagram}</label>
                    <input type="text" value={settingsForm.instagram} onChange={e=>setSettingsForm({...settingsForm, instagram: e.target.value})}
                      className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="https://instagram.com/..." />
                  </div>
                  <div>
                    <label className="text-amber-700 text-xs mb-1 block">{t.tiktok}</label>
                    <input type="text" value={settingsForm.tiktok} onChange={e=>setSettingsForm({...settingsForm, tiktok: e.target.value})}
                      className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900 text-sm" placeholder="https://tiktok.com/..." />
                  </div>
                </div>
              </div>
            </div>

            <button type="submit" className="w-full mt-6 bg-gradient-to-r from-amber-500 to-amber-600 text-white p-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-amber-500/30 transition-all hover:scale-[1.02]">
              {t.saveSettings}
            </button>
          </form>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAddProduct} className="bg-white rounded-2xl p-6 border-2 border-amber-300 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-amber-800">{t.addItem}</h3>
              <button onClick={() => setShowForm(false)} className="text-amber-400 hover:text-amber-900 text-xl">✕</button>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input type="text" placeholder={t.itemCode} value={newItem.code} onChange={e=>setNewItem({...newItem,code:e.target.value})}
                className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900" />
              <select value={newItem.material} onChange={e=>setNewItem({...newItem,material:e.target.value})}
                className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900">
                <option value="gold18">18K Gold</option>
                <option value="gold21">21K Gold</option>
                <option value="silver">Silver</option>
                <option value="zircon">Zircon</option>
              </select>
            </div>
            
            <input type="text" placeholder={t.itemName} value={newItem.nameEn} onChange={e=>setNewItem({...newItem,nameEn:e.target.value})}
              className="w-full mb-3 p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900" required />
            <input type="text" placeholder={t.nameAr} value={newItem.nameAr} onChange={e=>setNewItem({...newItem,nameAr:e.target.value})}
              className="w-full mb-3 p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900" required />
            
            <div className="grid grid-cols-2 gap-3 mb-3">
              <select value={newItem.category} onChange={e=>setNewItem({...newItem,category:e.target.value})}
  className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900">
  <option value="zircon">{t.zircon}</option>
  <option value="silver">{t.silver}</option>
  <option value="gold18">{t.gold18}</option>
  <option value="gold21">{t.gold21}</option>
</select>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input type="number" step="0.01" placeholder={t.weight} value={newItem.weight} onChange={e=>setNewItem({...newItem,weight:e.target.value})}
                className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900" required />
              <input type="text" placeholder={t.size} value={newItem.size} onChange={e=>setNewItem({...newItem,size:e.target.value})}
                className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900" required />
            </div>

            <input type="number" placeholder={t.laborCost} value={newItem.laborCost} onChange={e=>setNewItem({...newItem,laborCost:e.target.value})}
              className="w-full mb-4 p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-amber-900" required />
            
            <div className="mb-4">
              <button type="button" onClick={()=>productImageRef.current?.click()}
                className="w-full bg-amber-100 hover:bg-amber-200 text-amber-800 p-4 rounded-xl border-2 border-dashed border-amber-300 transition-all">
                {newItem.image?'✅ '+(lang==='en'?'Image Selected':'تم اختيار الصورة'):'📁 '+(lang==='en'?'Upload Image':'رفع صورة')}
              </button>
              <input ref={productImageRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              {newItem.image && <img src={newItem.image} alt="Preview" className="mt-3 w-full h-40 object-cover rounded-xl" />}
            </div>
            
            <label className="flex items-center gap-2 mb-4 text-amber-800">
              <input type="checkbox" checked={newItem.featured} onChange={e=>setNewItem({...newItem,featured:e.target.checked})} className="w-5 h-5 accent-amber-500" />
              {t.featuredItem}
            </label>

            <button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white p-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-amber-500/30 transition-all hover:scale-[1.02]">
              {t.savePublish}
            </button>
          </form>
        </div>
      )}

      {enlargedImage && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center"
          onClick={() => {setEnlargedImage(null); setImageZoom(1)}}
        >
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2 z-10 bg-black/50 rounded-full px-3 py-1">
            <button 
              onClick={(e) => {e.stopPropagation(); setImageZoom(prev => Math.min(prev + 0.5, 4))}} 
              className="bg-amber-500 text-white w-8 h-8 rounded-full font-bold hover:bg-amber-400"
            >+</button>
            <span className="text-amber-400 font-bold flex items-center px-2">{Math.round(imageZoom * 100)}%</span>
            <button 
              onClick={(e) => {e.stopPropagation(); setImageZoom(prev => Math.max(prev - 0.5, 1))}} 
              className="bg-gray-600 text-white w-8 h-8 rounded-full font-bold hover:bg-gray-500"
            >−</button>
            <button 
              onClick={(e) => {e.stopPropagation(); setEnlargedImage(null); setImageZoom(1)}} 
              className="bg-red-600 text-white w-8 h-8 rounded-full font-bold hover:bg-red-500 ml-1"
            >✕</button>
          </div>

          <div 
            className="w-full h-full flex items-center justify-center p-4 pt-14"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={enlargedImage} 
              alt="Full size" 
              style={{ 
                width: `${90 * imageZoom}vw`,
                height: `${85 * imageZoom}vh`,
                objectFit: 'contain',
                transition: 'all 0.2s ease-out'
              }}
            />
          </div>
        </div>
      )}

      {showHeroPicker && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-amber-300 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-amber-800">🖼️ {t.changeCover}</h3>
              <button onClick={() => setShowHeroPicker(false)} className="text-amber-400 hover:text-amber-900 text-2xl">✕</button>
            </div>
            
            <div className="grid grid-cols-3 md:grid-cols-4 gap-4 mb-6">
              {products.map(p => (
                <button 
                  key={p.id} 
                  onClick={async () => {
                    await setDoc(doc(db, 'settings', 'hero'), { url: p.image, updatedAt: Date.now() });
                    setShowHeroPicker(false);
                  }}
                  className="relative aspect-video rounded-xl overflow-hidden border-2 border-transparent hover:border-amber-500 transition-all"
                >
                  <img src={p.image} alt={p.nameEn} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            
            <div className="border-t border-amber-100 pt-6">
              <p className="text-amber-700 mb-3">{lang === 'ar' ? 'أو ارفع صورة جديدة:' : 'Or upload new image:'}</p>
              <input 
                type="file" 
                accept="image/*" 
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = async (event) => {
                    await setDoc(doc(db, 'settings', 'hero'), { url: event.target.result, updatedAt: Date.now() });
                    setShowHeroPicker(false);
                  };
                  reader.readAsDataURL(file);
                }}
                className="block w-full text-amber-900 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-500 file:text-white hover:file:bg-amber-400"
              />
            </div>
          </div>
        </div>
      )}

      {showCategoryCoverPicker && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 border border-amber-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-amber-800">
                🖼️ {t.changeCover} - {t[selectedCategoryForCover]}
              </h3>
              <button onClick={() => setShowCategoryCoverPicker(false)} className="text-amber-400 hover:text-amber-900 text-2xl">✕</button>
            </div>
            
            <div className="grid grid-cols-3 md:grid-cols-4 gap-4 mb-6">
              {products
                .filter(p => selectedCategoryForCover && (p.category === selectedCategoryForCover || p.gender === selectedCategoryForCover))
                .map(p => (
                <button 
                  key={p.id} 
                  onClick={async () => {
                    await setDoc(doc(db, 'settings', `${selectedCategoryForCover}_cover`), { 
                      url: p.image, 
                      updatedAt: Date.now() 
                    });
                    setShowCategoryCoverPicker(false);
                  }}
                  className="relative aspect-video rounded-xl overflow-hidden border-2 border-transparent hover:border-amber-500 transition-all"
                >
                  <img src={p.image} alt={p.nameEn} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            
            <div className="border-t border-amber-100 pt-6">
              <input 
                type="file" 
                accept="image/*" 
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = async (event) => {
                    await setDoc(doc(db, 'settings', `${selectedCategoryForCover}_cover`), { 
                      url: event.target.result, 
                      updatedAt: Date.now() 
                    });
                    setShowCategoryCoverPicker(false);
                  };
                  reader.readAsDataURL(file);
                }}
                className="block w-full text-amber-900 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-500 file:text-white hover:file:bg-amber-400"
              />
            </div>
          </div>
        </div>
      )}

      <footer className="bg-white/50 border-t border-amber-200 mt-20">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-amber-600 font-bold text-lg mb-4">{t.title}</h4>
              <p className="text-amber-800/60 text-sm">{t.subtitle}</p>
            </div>
            <div>
              <h4 className="text-amber-900 font-bold mb-4">{lang==='en'?'Links':'روابط'}</h4>
              <div className="space-y-2">
                {['home','collection','about'].map(p => (
                  <button key={p} onClick={()=>setCurrentPage(p)} className="block text-amber-700/70 hover:text-amber-600 text-sm">
                    {p==='home'?(lang==='en'?'Home':'الرئيسية'):p==='collection'?(lang==='en'?'Collection':'المجموعة'):(lang==='en'?'About':'من نحن')}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-amber-900 font-bold mb-4">{t.contactUs}</h4>
              <div className="space-y-2 text-sm">
                <a href={`tel:+${settings.phoneNumber || ''}`} className="flex items-center gap-2 text-amber-700/70 hover:text-amber-600 transition-colors">
                  <span>📞</span> <span>+{settings.phoneNumber || ''}</span>
                </a>
                <a href={`https://wa.me/${settings.whatsappNumber || ''}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-amber-700/70 hover:text-green-600 transition-colors">
                  <span>💬</span> <span>+{settings.whatsappNumber || ''}</span>
                </a>
                {settings.whatsappNumber2 && (
                  <a href={`https://wa.me/${settings.whatsappNumber2}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-amber-700/70 hover:text-green-600 transition-colors">
                    <span>💬</span> <span>+{settings.whatsappNumber2}</span>
                  </a>
                )}
                <a href={`mailto:${settings.emailAddress || ''}`} className="flex items-center gap-2 text-amber-700/70 hover:text-amber-600 transition-colors">
                  <span>✉️</span> <span>{settings.emailAddress || ''}</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center mb-8">
            <SocialLinks settings={settings} t={t} />
          </div>
          
          <div className="text-center text-amber-800/40 text-sm pt-8 border-t border-amber-100">
            <p>{t.rights}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;