import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { BottomNav } from '@/components/BottomNav';
import { DailyWheel } from '@/components/DailyWheel';
import { AntikKoy } from '@/components/AntikKoy';
import { TopicsPage } from '@/pages/TopicsPage';
import { SettingsPage } from '@/pages/SettingsPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 30,
      retry: 1,
    },
  },
});

function AppContent() {
  const [activeTab, setActiveTab] = useState('today');

  return (
    <div className="min-h-screen bg-parchment-50 font-sketch">
      <div className="mx-auto max-w-md min-h-screen pb-20">
        {activeTab === 'today' && (
          <div className="pt-4">
            <DailyWheel />
          </div>
        )}
        {activeTab === 'topics' && <TopicsPage />}
        {activeTab === 'village' && (
          <div className="pt-4 px-2">
            <AntikKoy />
          </div>
        )}
        {activeTab === 'settings' && <SettingsPage />}
      </div>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: 'Georgia, serif',
            border: '2px solid #2a2a2a',
            borderRadius: '8px',
            boxShadow: '3px 3px 0px 0px rgba(42,42,42,0.5)',
          },
        }}
      />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
