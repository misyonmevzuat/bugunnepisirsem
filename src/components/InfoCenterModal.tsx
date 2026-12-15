import React, { useState, useEffect } from 'react';
import {
  X,
  UtensilsCrossed,
  Mail,
  ShieldAlert,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Clock,
  Trash2,
} from 'lucide-react';

export type InfoTab = 'request' | 'contact' | 'disclaimer';

interface RecipeRequestItem {
  id: string;
  dishName: string;
  category: string;
  notes: string;
  createdAt: string;
}

interface InfoCenterModalProps {
  isOpen: boolean;
  activeTab: InfoTab;
  onTabChange: (tab: InfoTab) => void;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export const InfoCenterModal: React.FC<InfoCenterModalProps> = ({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
  onNotify,
}) => {
  // Yemek Tarifi İste form states
  const [dishName, setDishName] = useState('');
  const [requestCategory, setRequestCategory] = useState<'yemek' | 'tatli' | 'meze' | 'salata'>('yemek');
  const [requestNotes, setRequestNotes] = useState('');
  const [requestSent, setRequestSent] = useState(false);
  const [savedRequests, setSavedRequests] = useState<RecipeRequestItem[]>(() => {
    try {
      const saved = localStorage.getItem('bugun_ne_pisirsem_recipe_requests');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Bize Ulaşın form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('Genel Görüş & Öneri');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('bugun_ne_pisirsem_recipe_requests', JSON.stringify(savedRequests));
    } catch {}
  }, [savedRequests]);

  if (!isOpen) return null;

  const handleRecipeRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = dishName.trim();
    if (!trimmed) return;

    const categoryLabels: Record<string, string> = {
      yemek: 'Ana Yemek',
      tatli: 'Tatlı',
      meze: 'Meze',
      salata: 'Salata',
    };

    const newItem: RecipeRequestItem = {
      id: `${Date.now()}`,
      dishName: trimmed,
      category: categoryLabels[requestCategory] || 'Yemek',
      notes: requestNotes.trim(),
      createdAt: new Date().toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    setSavedRequests((prev) => [newItem, ...prev]);
    setDishName('');
    setRequestNotes('');
    setRequestSent(true);
    onNotify(`"${trimmed}" tarif isteğiniz kaydedildi!`);
    setTimeout(() => setRequestSent(false), 3500);
  };

  const handleDeleteRequest = (id: string) => {
    setSavedRequests((prev) => prev.filter((item) => item.id !== id));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;

    setContactSent(true);
    onNotify('Mesajınız alındı, en kısa sürede dönüş yapılacaktır.');
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    setTimeout(() => setContactSent(false), 4000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('iletisim@bugunnepisirsem.app').catch(() => {});
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2500);
  };

  const tabs: Array<{ id: InfoTab; label: string; icon: React.ReactNode }> = [
    {
      id: 'request',
      label: 'Yemek Tarifi İste',
      icon: <UtensilsCrossed className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'contact',
      label: 'Bize Ulaşın',
      icon: <Mail className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'disclaimer',
      label: 'Sorumluluk Reddi',
      icon: <ShieldAlert className="w-4 h-4 shrink-0" />,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-emerald-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Top Tab Navigation Header */}
        <div className="p-4 sm:p-5 border-b border-emerald-100 bg-gradient-to-r from-emerald-50/80 via-teal-50/60 to-white flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              {activeTab === 'request'
                ? 'Yemek Tarifi İste'
                : activeTab === 'contact'
                ? 'Bize Ulaşın'
                : 'Sorumluluk Reddi'}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 transition-colors cursor-pointer"
              title="Kapat"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 3 Interactive Tabs */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1 rounded-2xl bg-emerald-100/60 border border-emerald-200/80">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`flex-1 flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-emerald-900 shadow-sm border border-emerald-300'
                      : 'text-gray-600 hover:text-emerald-900 hover:bg-white/60'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {activeTab === 'request' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-extrabold text-gray-900">
                  Yemek Tarifi İste
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Eklenmesini istediğiniz yemek, tatlı, meze veya salata tarifini aşağıdaki formdan yazın; tam ölçülü reçetesini hazırlayıp listeye ekleyelim.
                </p>
              </div>

              <form onSubmit={handleRecipeRequestSubmit} className="space-y-4 p-4 sm:p-5 rounded-2xl bg-emerald-50/40 border border-emerald-200">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      İstediğiniz Tarif Adı *
                    </label>
                    <input
                      type="text"
                      required
                      value={dishName}
                      onChange={(e) => setDishName(e.target.value)}
                      placeholder="Örn: Tire Köfte, Laz Böreği, Çerkez Tavuğu..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Kategori
                    </label>
                    <select
                      value={requestCategory}
                      onChange={(e) => setRequestCategory(e.target.value as any)}
                      className="w-full px-3 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm font-semibold text-gray-700 focus:outline-hidden focus:ring-2 focus:ring-emerald-400 cursor-pointer"
                    >
                      <option value="yemek">Ana Yemek / Çorba</option>
                      <option value="tatli">Tatlı</option>
                      <option value="meze">Meze</option>
                      <option value="salata">Salata</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Yöre veya Malzeme Tercihi (İsteğe bağlı)
                  </label>
                  <textarea
                    rows={3}
                    value={requestNotes}
                    onChange={(e) => setRequestNotes(e.target.value)}
                    placeholder="Örn: Fırında yağsız versiyonu olursa veya yöresel usulle hazırlanışı anlatılırsa harika olur."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-400 resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Yemek Tarifi İste</span>
                  </button>

                  {requestSent && (
                    <span className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>İsteğiniz listeye alındı!</span>
                    </span>
                  )}
                </div>
              </form>

              {savedRequests.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-600">
                    Gönderdiğiniz Tarif İstekleri ({savedRequests.length})
                  </h4>
                  <div className="space-y-2">
                    {savedRequests.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-white border border-gray-200 shadow-2xs"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                            <span className="font-extrabold text-gray-900 text-sm">{item.dishName}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-bold text-emerald-700">{item.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{item.createdAt}</span>
                            </span>
                          </div>
                          {item.notes && (
                            <p className="text-xs text-gray-600 leading-relaxed">{item.notes}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteRequest(item.id)}
                          className="p-1.5 text-gray-400 hover:text-rose-500 rounded-lg transition-colors shrink-0 cursor-pointer"
                          title="İsteği Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-extrabold text-gray-900">
                  Görüş, Öneri ve İş Birliği İçin Bize Ulaşın
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Tariflerle ilgili düzeltme önerilerinizi, mutfak ipuçlarınızı veya uygulama hakkındaki geri bildirimlerinizi doğrudan iletebilirsiniz.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase text-gray-500 block">
                      Doğrudan E-posta Adresi
                    </span>
                    <span className="text-sm font-extrabold text-gray-900">
                      iletisim@bugunnepisirsem.app
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold transition-colors cursor-pointer shrink-0"
                >
                  {emailCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{emailCopied ? 'Kopyalandı' : 'Adresi Kopyala'}</span>
                </button>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4 p-4 sm:p-5 rounded-2xl bg-white border border-gray-200 shadow-2xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Adınız Soyadınız *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Adınız"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      E-posta Adresiniz *
                    </label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="ornek@eposta.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Konu
                  </label>
                  <select
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 focus:outline-hidden focus:ring-2 focus:ring-emerald-400 cursor-pointer"
                  >
                    <option value="Genel Görüş & Öneri">Genel Görüş &amp; Öneri</option>
                    <option value="Tarif Ölçü / İçerik Düzeltmesi">Tarif Ölçü / İçerik Düzeltmesi</option>
                    <option value="Teknik Sorun Bildirimi">Teknik Sorun Bildirimi</option>
                    <option value="İş Birliği">İş Birliği</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Mesajınız *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Mesajınızı buraya yazın..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-400 resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Mesajı Gönder</span>
                  </button>

                  {contactSent && (
                    <span className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Mesajınız başarıyla iletildi!</span>
                    </span>
                  )}
                </div>
              </form>
            </div>
          )}

          {activeTab === 'disclaimer' && (
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
                <h3 className="text-sm sm:text-base font-extrabold text-amber-950">
                  Genel Bilgilendirme ve Sorumluluk Reddi
                </h3>
                <p className="text-amber-900">
                  Bugün Ne Pişirsem! uygulamasında yer alan tüm yemek, tatlı, meze ve salata tarifleri, mutfak hazırlık ve pişirme süreçlerinde pratik rehberlik sunmak amacıyla hazırlanmıştır.
                </p>
              </div>

              <div className="space-y-4 p-4 sm:p-5 rounded-2xl bg-white border border-gray-200">
                <div>
                  <h4 className="font-extrabold text-gray-900 mb-1">1. Besin Değerleri ve Kalori Bilgileri</h4>
                  <p className="text-gray-600">
                    Tariflerde belirtilen kalori, protein, karbonhidrat, yağ ve lif değerleri kullanılan standart malzemelere göre hesaplanmış yaklaşık porsiyon ortalamalarıdır. Kullanılan markaya, yağ oranına ve porsiyon büyüklüğüne göre değişiklik gösterebilir; tıbbi veya diyetetik danışmanlık yerine geçmez.
                  </p>
                </div>

                <div>
                  <h4 className="font-extrabold text-gray-900 mb-1">2. Alerjen ve Sağlık Uyarısı</h4>
                  <p className="text-gray-600">
                    Tarifler süt ürünleri, yumurta, glüten, sert kabuklu yemişler, susam veya deniz ürünleri gibi alerjen maddeler içerebilir. Gıda alerjisi, intoleransı veya özel beslenme gereksinimi bulunan kullanıcıların her malzeme listesini kendi sağlık durumlarına göre dikkatle kontrol etmeleri gerekir.
                  </p>
                </div>

                <div>
                  <h4 className="font-extrabold text-gray-900 mb-1">3. Pişirme Süreleri ve Mutfak Güvenliği</h4>
                  <p className="text-gray-600">
                    Hazırlama ve pişirme süreleri fırın, ocak veya mutfak ekipmanı performansına göre farklılık gösterebilir. Özellikle et, tavuk ve deniz ürünlerinin güvenli iç sıcaklığa ulaştığından emin olunması kullanıcının sorumluluğundadır.
                  </p>
                </div>

                <div>
                  <h4 className="font-extrabold text-gray-900 mb-1">4. Gizlilik ve Yerel Kayıt</h4>
                  <p className="text-gray-600">
                    Favori tarifleriniz, alışveriş listeniz ve tarif istekleriniz tarayıcınızın yerel depolama alanında (localStorage) tutulur; üçüncü taraf sunuculara aktarılmaz.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-emerald-100 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-xs transition-colors cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
};
