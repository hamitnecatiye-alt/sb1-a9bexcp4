import { useMutation, useQueryClient } from '@tanstack/react-query';
import { skipReview } from '@/lib/storage';

export function useSkipReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: skipReview,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['todayTasks'] });
      qc.invalidateQueries({ queryKey: ['buildings'] });
      qc.invalidateQueries({ queryKey: ['topics'] });
    },
  });
}
