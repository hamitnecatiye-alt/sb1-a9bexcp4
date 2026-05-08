import { useQuery } from '@tanstack/react-query';
import { getTodayTasks } from '@/lib/storage';
import { checkStaleBuildings } from '@/lib/storage';

export function useTodayTasks() {
  return useQuery({
    queryKey: ['todayTasks'],
    queryFn: async () => {
      await checkStaleBuildings();
      return getTodayTasks();
    },
    staleTime: 1000 * 60,
  });
}
