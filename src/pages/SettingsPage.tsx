import { useState, useRef } from 'react';
import { useSettings, useUpdateSettings } from '@/hooks/useSettings';
import { exportAllData, downloadJson } from '@/lib/export';
import { importAllData } from '@/lib/import';
import { playSound } from '@/lib/sounds';
import { Download, Upload, Trash2, Volume2 } from 'lucide-react';
import { toast } from 'sonner';
const SOUND_OPTIONS = [
  { value: 'bird' as const, label: 'Kus' },
  { value: 'cat' as const, label: 'Kedi' },
  { value: 'anvil' as const, label: 'Ors' },
];

export function SettingsPage() {
  const { data: settings } = useSettings();
  const updateSettings = useUpdateSettings();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = async () => {
    try {
      const json = await exportAllData();
      const date = new Date().toISOString().split('T')[0];
      downloadJson(json, `unutma-egrisi-${date}.json`);
      toast.success('Veriler disa aktarildi.');
    } catch {
      toast.error('Disa aktarma hatasi.');
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importAllData(text, 'merge');
      toast.success('Veriler ice aktarildi. Sayfayi yenile.');
    } catch {
      toast.error('Gecersiz dosya formati.');
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDeleteAll = async () => {
    try {
      const { getDB } = await import('@/lib/db');
      const db = await getDB();
      void db;
      const tx = db.transaction(['topics', 'reviews', 'buildings', 'settings'], 'readwrite');
      await tx.objectStore('topics').clear();
      await tx.objectStore('reviews').clear();
      await tx.objectStore('buildings').clear();
      await tx.objectStore('settings').clear();
      await tx.done;
      toast.success('Tum veriler silindi.');
      setShowDeleteConfirm(false);
      window.location.reload();
    } catch {
      toast.error('Silme hatasi.');
    }
  };

  return (
    <div className="px-4 pt-6 pb-4">
      <h2 className="text-xl font-sketch text-ink-700 mb-6 tracking-wide">Ayarlar</h2>

      {/* Timer settings */}
      <section className="mb-8">
        <h3 className="text-base font-sketch font-bold text-ink-700 mb-3">Dikkat Sayaci</h3>
        <div className="bg-parchment-100 border border-ink-300 rounded-lg p-4 shadow-[2px_2px_0px_0px_rgba(42,42,42,0.3)]">
          <div className="mb-4">
            <label className="block text-sm font-sketch text-ink-600 mb-2">Varsayilan Sure (dakika)</label>
            <div className="flex items-center gap-2">
              {[5, 10, 15, 20, 25, 30, 45, 60].map((min) => (
                <button
                  key={min}
                  onClick={() => updateSettings.mutate({ timerMinutes: min })}
                  className={`px-2 py-1 text-xs font-sketch rounded border transition-colors ${
                    settings?.timerMinutes === min
                      ? 'bg-ink-700 text-parchment-100 border-ink-700'
                      : 'bg-parchment-50 text-ink-600 border-ink-300 hover:border-ink-500'
                  }`}
                >
                  {min}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-sketch text-ink-600 mb-2">Ses Tipi</label>
            <div className="flex items-center gap-2">
              {SOUND_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    updateSettings.mutate({ timerSound: opt.value });
                    playSound(opt.value);
                  }}
                  className={`flex items-center gap-1 px-3 py-1.5 text-xs font-sketch rounded border transition-colors ${
                    settings?.timerSound === opt.value
                      ? 'bg-ink-700 text-parchment-100 border-ink-700'
                      : 'bg-parchment-50 text-ink-600 border-ink-300 hover:border-ink-500'
                  }`}
                >
                  <Volume2 size={12} /> {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-sketch text-ink-600 cursor-pointer">
              <input
                type="checkbox"
                checked={settings?.soundEnabled ?? true}
                onChange={(e) => updateSettings.mutate({ soundEnabled: e.target.checked })}
                className="w-4 h-4 accent-ink-700"
              />
              Sesi Ac
            </label>
          </div>
        </div>
      </section>

      {/* Data management */}
      <section className="mb-8">
        <h3 className="text-base font-sketch font-bold text-ink-700 mb-3">Veri Yonetimi</h3>
        <div className="bg-parchment-100 border border-ink-300 rounded-lg p-4 shadow-[2px_2px_0px_0px_rgba(42,42,42,0.3)]">
          <div className="space-y-3">
            <button
              onClick={handleExport}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-olive-500 text-white rounded-md font-sketch text-sm hover:bg-olive-600 transition-colors"
            >
              <Download size={16} /> Disa Aktar (JSON)
            </button>

            <label className="w-full flex items-center justify-center gap-2 py-2.5 bg-parchment-300 text-ink-700 rounded-md font-sketch text-sm hover:bg-parchment-400 transition-colors border border-ink-300 cursor-pointer">
              <Upload size={16} /> Ice Aktar
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>

            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-terracotta-100 text-terracotta-700 rounded-md font-sketch text-sm hover:bg-terracotta-200 transition-colors border border-terracotta-300"
              >
                <Trash2 size={16} /> Tum Verileri Sil
              </button>
            ) : (
              <div className="bg-terracotta-50 border border-terracotta-300 rounded-md p-3">
                <p className="text-sm font-sketch text-terracotta-800 mb-2">Emin misiniz? Bu islem geri alinamaz.</p>
                <div className="flex gap-2">
                  <button
                    onClick={handleDeleteAll}
                    className="flex-1 py-2 bg-terracotta-500 text-white rounded-md font-sketch text-sm hover:bg-terracotta-600 transition-colors"
                  >
                    Evet, Sil
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="flex-1 py-2 bg-parchment-200 text-ink-600 rounded-md font-sketch text-sm hover:bg-parchment-300 transition-colors border border-ink-300"
                  >
                    Vazgec
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About */}
      <section>
        <h3 className="text-base font-sketch font-bold text-ink-700 mb-3">Hakkinda</h3>
        <div className="bg-parchment-100 border border-ink-300 rounded-lg p-4 shadow-[2px_2px_0px_0px_rgba(42,42,42,0.3)]">
          <p className="text-sm font-sketch text-ink-600 leading-relaxed">
            Unutma Egrisi, Ebbinghaus unutma egrisine gore calistigin konulari 1, 3, 7, 15 ve 30. gunlerde tekrar etmeni saglar.
            Veriler cihazinda saklanir ve baska cihaza JSON dosyasi olarak tasinabilir.
          </p>
        </div>
      </section>
    </div>
  );
}
