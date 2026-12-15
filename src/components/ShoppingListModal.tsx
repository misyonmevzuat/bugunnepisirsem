import React, { useState } from 'react';
import { X, ShoppingBag, Check, Trash2, Copy, Share2 } from 'lucide-react';

interface ShoppingListModalProps {
  isOpen: boolean;
  onClose: () => void;
  shoppingList: string[];
  onRemoveItem: (item: string) => void;
  onClearList: () => void;
}

export const ShoppingListModal: React.FC<ShoppingListModalProps> = ({
  isOpen,
  onClose,
  shoppingList,
  onRemoveItem,
  onClearList,
}) => {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const toggleCheck = (item: string) => {
    setCheckedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const copyToClipboard = () => {
    const text = `Alışveriş Listem (Bugün Ne Pişirsem!):\n\n${shoppingList
      .map((item) => `- ${item}`)
      .join('\n')}`;
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-emerald-200 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-5 border-b border-emerald-100 flex items-center justify-between bg-emerald-50/70">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-xs">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-gray-900">
                Mutfak Alışveriş Listesi
              </h3>
              <p className="text-xs text-gray-500">
                {shoppingList.length} adet eksik malzeme
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="p-5 flex-1 overflow-y-auto space-y-2">
          {shoppingList.length === 0 ? (
            <div className="py-10 text-center text-gray-400">
              <ShoppingBag className="w-10 h-10 mx-auto text-gray-300 mb-2 stroke-[1.5]" />
              <p className="text-sm font-semibold text-gray-600">Alışveriş listeniz boş</p>
              <p className="text-xs text-gray-400 mt-1">
                Tarif detay sayfasındaki "Eksikleri Listeye Ekle" butonuna basarak malzeme ekleyebilirsiniz.
              </p>
            </div>
          ) : (
            shoppingList.map((item, idx) => {
              const isChecked = checkedItems.includes(item);
              return (
                <div
                  key={idx}
                  onClick={() => toggleCheck(item)}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                    isChecked
                      ? 'bg-emerald-50/40 border-emerald-100 text-gray-400 line-through'
                      : 'bg-white hover:bg-emerald-50/30 border-gray-200 text-gray-800 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-5 h-5 rounded-lg border flex items-center justify-center ${
                        isChecked
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-gray-300'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <span className="text-xs font-semibold">{item}</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveItem(item);
                    }}
                    className="p-1 text-gray-300 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer actions */}
        {shoppingList.length > 0 && (
          <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
            <button
              onClick={onClearList}
              className="text-xs text-rose-500 hover:text-rose-700 font-bold transition-colors"
            >
              Tümünü Temizle
            </button>

            <button
              onClick={copyToClipboard}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Panoya Kopyalandı!' : 'Listeyi Kopyala'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
