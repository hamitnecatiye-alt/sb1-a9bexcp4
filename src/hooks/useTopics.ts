import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAllTopics, addTopic, deleteTopic, updateTopic } from '@/lib/storage';
import type { Topic, BuildingType } from '@/lib/db';

export function useTopics() {
  return useQuery({
    queryKey: ['topics'],
    queryFn: getAllTopics,
  });
}

export function useAddTopic() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ title, description, category, buildingType }: { title: string; description: string; category: string; buildingType: BuildingType }) =>
      addTopic(title, description, category, buildingType),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['topics'] });
      qc.invalidateQueries({ queryKey: ['todayTasks'] });
      qc.invalidateQueries({ queryKey: ['buildings'] });
    },
  });
}

export function useDeleteTopic() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteTopic,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['topics'] });
      qc.invalidateQueries({ queryKey: ['todayTasks'] });
      qc.invalidateQueries({ queryKey: ['buildings'] });
    },
  });
}

export function useUpdateTopic() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (topic: Topic) => updateTopic(topic),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['topics'] });
    },
  });
}
