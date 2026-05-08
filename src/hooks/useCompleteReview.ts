import { useMutation, useQueryClient } from '@tanstack/react-query';
import { completeReview } from '@/lib/storage';

export function useCompleteReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: completeReview,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['todayTasks'] });
      qc.invalidateQueries({ queryKey: ['buildings'] });
      qc.invalidateQueries({ queryKey: ['topics'] });
    },
  });
}
