import { Sun, BookOpen, Building2, Settings } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: 'today', label: 'Bugün', icon: Sun },
  { id: 'topics', label: 'Konular', icon: BookOpen },
  { id: 'village', label: 'Antik Köy', icon: Building2 },
  { id: 'settings', label: 'Ayarlar', icon: Settings },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-parchment-100 border-t-2 border-ink-200 z-50">
      <div className="max-w-md mx-auto flex justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center py-2 px-4 transition-colors ${
                isActive
                  ? 'text-ink-800 border-t-2 border-ink-800 -mt-0.5'
                  : 'text-ink-400 hover:text-ink-600'
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} />
              <span className="text-xs mt-0.5 font-sketch">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
