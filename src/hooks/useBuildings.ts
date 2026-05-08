import { useQuery } from '@tanstack/react-query';
import { getAllBuildings } from '@/lib/storage';

export function useBuildings() {
  return useQuery({
    queryKey: ['buildings'],
    queryFn: getAllBuildings,
  });
}
