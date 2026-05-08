import { useState, useCallback, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useTodayTasks } from '@/hooks/useTodayTasks';
import { useCompleteReview } from '@/hooks/useCompleteReview';
import { useSkipReview } from '@/hooks/useSkipReview';
import type { TodayTask } from '@/lib/db';
import { RotateCw, Check, SkipForward } from 'lucide-react';
import { toast } from 'sonner';

const SEGMENT_COLORS = [
  '#c9b88a', '#b59e6b', '#d4623a', '#7d8845', '#856f42',
  '#ecaa86', '#9aa45f', '#c04d2e', '#636c36', '#a08a55',
];

function getSegmentPath(index: number, total: number, radius: number): string {
  const angle = (2 * Math.PI) / total;
  const startAngle = index * angle - Math.PI / 2;
  const endAngle = startAngle + angle;
  const x1 = radius + radius * Math.cos(startAngle);
  const y1 = radius + radius * Math.sin(startAngle);
  const x2 = radius + radius * Math.cos(endAngle);
  const y2 = radius + radius * Math.sin(endAngle);
  const largeArc = angle > Math.PI ? 1 : 0;
  return `M${radius},${radius} L${x1},${y1} A${radius},${radius} 0 ${largeArc},1 ${x2},${y2} Z`;
}

function getLabelPosition(index: number, total: number, radius: number): { x: number; y: number } {
  const angle = (2 * Math.PI) / total;
  const midAngle = index * angle + angle / 2 - Math.PI / 2;
  const labelRadius = radius * 0.65;
  return {
    x: radius + labelRadius * Math.cos(midAngle),
    y: radius + labelRadius * Math.sin(midAngle),
  };
}

export function DailyWheel() {
  const { data: tasks = [], isLoading } = useTodayTasks();
  const completeReview = useCompleteReview();
  const skipReview = useSkipReview();
  const [selectedTask, setSelectedTask] = useState<TodayTask | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const controls = useAnimation();
  const currentRotation = useRef(0);

  const spinWheel = useCallback(() => {
    if (tasks.length === 0 || isSpinning) return;
    setSelectedTask(null);
    setIsSpinning(true);

    const extraSpins = 3 + Math.random() * 3;
    const randomAngle = Math.random() * 360;
    const totalRotation = extraSpins * 360 + randomAngle;
    const newRotation = currentRotation.current + totalRotation;

    controls.start({
      rotate: newRotation,
      transition: {
        duration: 3 + Math.random(),
        ease: [0.17, 0.67, 0.12, 0.99],
      },
    }).then(() => {
      currentRotation.current = newRotation;
      const segmentAngle = 360 / tasks.length;
      const normalizedAngle = (360 - (randomAngle % 360)) % 360;
      const selectedIndex = Math.floor(normalizedAngle / segmentAngle) % tasks.length;
      setSelectedTask(tasks[selectedIndex]);
      setIsSpinning(false);
    });
  }, [tasks, isSpinning, controls]);

  const handleComplete = useCallback(async () => {
    if (!selectedTask) return;
    if (selectedTask.reviewId) {
      await completeReview.mutateAsync(selectedTask.reviewId);
    }
    toast.success(`"${selectedTask.topicTitle}" tamamlandi!`);
    setSelectedTask(null);
  }, [selectedTask, completeReview]);

  const handleSkip = useCallback(async () => {
    if (!selectedTask) return;
    if (selectedTask.reviewId) {
      await skipReview.mutateAsync(selectedTask.reviewId);
    }
    toast.info(`"${selectedTask.topicTitle}" pas gecildi.`);
    setSelectedTask(null);
  }, [selectedTask, skipReview]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ink-700" />
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <svg width="120" height="120" viewBox="0 0 120 120" className="mb-6 opacity-30">
          <circle cx="60" cy="60" r="50" fill="none" stroke="#484848" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="60" y1="10" x2="60" y2="30" stroke="#484848" strokeWidth="1" />
          <line x1="60" y1="90" x2="60" y2="110" stroke="#484848" strokeWidth="1" />
          <line x1="10" y1="60" x2="30" y2="60" stroke="#484848" strokeWidth="1" />
          <line x1="90" y1="60" x2="110" y2="60" stroke="#484848" strokeWidth="1" />
        </svg>
        <p className="text-ink-400 text-lg font-sketch">Bugun icin gorev yok!</p>
        <p className="text-ink-300 text-sm mt-2 font-sketch">Konu ekleyerek basla.</p>
      </div>
    );
  }

  const size = 280;
  const radius = size / 2;

  return (
    <div className="flex flex-col items-center px-4 pt-6">
      <h2 className="text-xl font-sketch text-ink-700 mb-4 tracking-wide">Gunun Carki</h2>

      <div className="relative" style={{ width: size, height: size }}>
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 z-10" style={{ transform: 'translateX(-50%) translateY(-2px)' }}>
          <svg width="20" height="18" viewBox="0 0 20 18">
            <polygon points="10,18 0,0 20,0" fill="#2a2a2a" />
          </svg>
        </div>

        {/* Wheel */}
        <motion.svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          animate={controls}
          className="cursor-pointer"
        >
          {tasks.map((task, i) => {
            const path = getSegmentPath(i, tasks.length, radius);
            const label = getLabelPosition(i, tasks.length, radius);
            const color = SEGMENT_COLORS[i % SEGMENT_COLORS.length];
            const isSelected = selectedTask?.id === task.id;
            return (
              <g key={task.id}>
                <path
                  d={path}
                  fill={isSelected ? '#e8ebd8' : color}
                  stroke="#2a2a2a"
                  strokeWidth="1.5"
                  style={{ transition: 'fill 0.3s' }}
                />
                <text
                  x={label.x}
                  y={label.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#1c1c1c"
                  fontSize={tasks.length > 6 ? 9 : 11}
                  fontFamily="Georgia, serif"
                  fontWeight="bold"
                  style={{ pointerEvents: 'none' }}
                >
                  {task.topicTitle.length > 10 ? task.topicTitle.substring(0, 9) + '..' : task.topicTitle}
                </text>
              </g>
            );
          })}
          <circle cx={radius} cy={radius} r="18" fill="#f5f0e1" stroke="#2a2a2a" strokeWidth="2" />
          <circle cx={radius} cy={radius} r="6" fill="#2a2a2a" />
        </motion.svg>
      </div>

      {/* Spin button */}
      <button
        onClick={spinWheel}
        disabled={isSpinning || tasks.length === 0}
        className="mt-6 flex items-center gap-2 px-6 py-3 bg-ink-800 text-parchment-100 rounded-full font-sketch text-sm tracking-wide hover:bg-ink-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <RotateCw size={18} className={isSpinning ? 'animate-spin' : ''} />
        {isSpinning ? 'Donuyor...' : 'Cevir'}
      </button>

      {/* Selected task card */}
      {selectedTask && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 w-full max-w-sm bg-parchment-100 border-2 border-ink-700 rounded-lg p-5"
          style={{ boxShadow: '3px 3px 0px 0px rgba(42,42,42,0.8)' }}
        >
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-sketch font-bold text-ink-800">{selectedTask.topicTitle}</h3>
            {selectedTask.reviewDay && (
              <span className="text-xs bg-olive-200 text-olive-800 px-2 py-0.5 rounded font-sketch">
                {selectedTask.reviewDay}. gun
              </span>
            )}
          </div>
          {selectedTask.topicDescription && (
            <p className="text-sm text-ink-500 mb-3 font-sketch">{selectedTask.topicDescription}</p>
          )}
          <div className="flex items-center gap-1 mb-4">
            {[0, 1, 2, 3, 4].map((stage) => (
              <div
                key={stage}
                className={`w-3 h-3 rounded-full border border-ink-400 ${
                  stage <= selectedTask.evolutionStage ? 'bg-olive-500' : 'bg-parchment-200'
                }`}
              />
            ))}
            <span className="text-xs text-ink-400 ml-2 font-sketch">Evrim {selectedTask.evolutionStage}/4</span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleComplete}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-olive-500 text-white rounded-md font-sketch text-sm hover:bg-olive-600 transition-colors"
            >
              <Check size={16} /> Tamamla
            </button>
            <button
              onClick={handleSkip}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-parchment-300 text-ink-700 rounded-md font-sketch text-sm hover:bg-parchment-400 transition-colors border border-ink-300"
            >
              <SkipForward size={16} /> Pas Gec
            </button>
          </div>
        </motion.div>
      )}

      {/* Task count */}
      <p className="mt-4 text-xs text-ink-400 font-sketch">
        Bugun {tasks.length} gorev bekliyor
      </p>
    </div>
  );
}
