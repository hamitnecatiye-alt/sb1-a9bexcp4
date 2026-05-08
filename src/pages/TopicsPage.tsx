import { useState } from 'react';
import { useTopics, useAddTopic, useDeleteTopic } from '@/hooks/useTopics';
import { useBuildings } from '@/hooks/useBuildings';
import type { BuildingType } from '@/lib/db';
import { Plus, Trash2, BookOpen } from 'lucide-react';
import { toast } from 'sonner';

const BUILDING_TYPES: { value: BuildingType; label: string }[] = [
  { value: 'temple', label: 'Tapinak' },
  { value: 'amphitheater', label: 'Amfitiyatro' },
  { value: 'tower', label: 'Kule' },
  { value: 'column', label: 'Sutun' },
  { value: 'pyramid', label: 'Piramit' },
  { value: 'arch', label: 'Kemer' },
];

export function TopicsPage() {
  const { data: topics = [], isLoading } = useTopics();
  const { data: buildings = [] } = useBuildings();
  const addTopic = useAddTopic();
  const deleteTopic = useDeleteTopic();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [buildingType, setBuildingType] = useState<BuildingType>('temple');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addTopic.mutateAsync({
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      buildingType,
    });
    setTitle('');
    setDescription('');
    setCategory('');
    setBuildingType('temple');
    setShowForm(false);
    toast.success('Konu eklendi! Köyde yapi belirdi.');
  };

  const handleDelete = async (id: string) => {
    await deleteTopic.mutateAsync(id);
    toast.info('Konu silindi.');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ink-700" />
      </div>
    );
  }

  const buildingMap = new Map(buildings.map((b) => [b.topicId, b]));

  return (
    <div className="px-4 pt-6 pb-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-sketch text-ink-700 tracking-wide">Konular</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1 px-3 py-1.5 bg-ink-800 text-parchment-100 rounded-md text-sm font-sketch hover:bg-ink-700 transition-colors"
        >
          <Plus size={16} /> Ekle
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 bg-parchment-100 border-2 border-ink-300 rounded-lg p-4 shadow-[3px_3px_0px_0px_rgba(42,42,42,0.5)]">
          <div className="mb-3">
            <label className="block text-sm font-sketch text-ink-600 mb-1">Baslik *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-ink-300 rounded-md bg-parchment-50 text-ink-800 font-sketch text-sm focus:outline-none focus:border-ink-500"
              placeholder="Konu basligi..."
              required
            />
          </div>
          <div className="mb-3">
            <label className="block text-sm font-sketch text-ink-600 mb-1">Aciklama</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-ink-300 rounded-md bg-parchment-50 text-ink-800 font-sketch text-sm focus:outline-none focus:border-ink-500 resize-none"
              rows={2}
              placeholder="Kisa aciklama..."
            />
          </div>
          <div className="mb-3">
            <label className="block text-sm font-sketch text-ink-600 mb-1">Kategori</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-ink-300 rounded-md bg-parchment-50 text-ink-800 font-sketch text-sm focus:outline-none focus:border-ink-500"
              placeholder="Or: Matematik, Tarih..."
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-sketch text-ink-600 mb-1">Yapi Tipi</label>
            <div className="grid grid-cols-3 gap-2">
              {BUILDING_TYPES.map((bt) => (
                <button
                  key={bt.value}
                  type="button"
                  onClick={() => setBuildingType(bt.value)}
                  className={`px-2 py-1.5 text-xs font-sketch rounded border transition-colors ${
                    buildingType === bt.value
                      ? 'bg-ink-700 text-parchment-100 border-ink-700'
                      : 'bg-parchment-50 text-ink-600 border-ink-300 hover:border-ink-500'
                  }`}
                >
                  {bt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 py-2 bg-olive-500 text-white rounded-md font-sketch text-sm hover:bg-olive-600 transition-colors"
            >
              Ekle
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-parchment-300 text-ink-600 rounded-md font-sketch text-sm hover:bg-parchment-400 transition-colors border border-ink-300"
            >
              Vazgec
            </button>
          </div>
        </form>
      )}

      {/* Topics list */}
      {topics.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <BookOpen size={48} className="text-ink-200 mb-4" />
          <p className="text-ink-400 font-sketch">Henuz konu eklenmedi.</p>
          <p className="text-ink-300 text-sm font-sketch mt-1">Yukaridaki "Ekle" butonuna bas.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {topics.map((topic) => {
            const building = buildingMap.get(topic.id);
            return (
              <div
                key={topic.id}
                className={`bg-parchment-100 border border-ink-300 rounded-lg p-4 shadow-[2px_2px_0px_0px_rgba(42,42,42,0.3)] ${
                  topic.status === 'archived' ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-base font-sketch font-bold text-ink-800">{topic.title}</h3>
                    {topic.description && (
                      <p className="text-sm text-ink-500 font-sketch mt-1">{topic.description}</p>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      {topic.category && (
                        <span className="text-xs bg-parchment-300 text-ink-600 px-2 py-0.5 rounded font-sketch">
                          {topic.category}
                        </span>
                      )}
                      {topic.status === 'archived' && (
                        <span className="text-xs bg-olive-200 text-olive-800 px-2 py-0.5 rounded font-sketch">
                          Tamamlandi
                        </span>
                      )}
                    </div>
                    {building && (
                      <div className="flex items-center gap-1 mt-2">
                        {[0, 1, 2, 3, 4].map((stage) => (
                          <div
                            key={stage}
                            className={`w-2.5 h-2.5 rounded-full border border-ink-400 ${
                              stage <= building.evolutionStage ? 'bg-olive-500' : 'bg-parchment-200'
                            } ${building.isFaded ? 'opacity-40' : ''}`}
                          />
                        ))}
                        <span className="text-xs text-ink-400 ml-1 font-sketch">
                          Evrim {building.evolutionStage}/4
                        </span>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => handleDelete(topic.id)}
                    className="text-ink-300 hover:text-terracotta-500 transition-colors p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
