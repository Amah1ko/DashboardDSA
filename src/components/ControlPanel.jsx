import Button from './Button.jsx';

function ControlPanel({
  title,
  description,
  onGenerate,
  onStart,
  onPause,
  speed,
  onSpeedChange,
  isRunning,
  extraControls
}) {
  return (
    <div className="section-card space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="section-title">{title}</h2>
          {description && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{description}</p>
          )}
        </div>
        {typeof speed === 'number' && (
          <div className="flex flex-col items-end gap-1">
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.16em]">
              Speed
            </span>
            <input
              type="range"
              min="150"
              max="1200"
              step="50"
              value={speed}
              onChange={(e) => onSpeedChange?.(Number(e.target.value))}
              className="h-1.5 w-28 cursor-pointer appearance-none rounded-full bg-slate-200 dark:bg-slate-700"
            />
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {onGenerate && (
          <Button variant="outline" size="sm" onClick={onGenerate}>
            Generate Data
          </Button>
        )}
        {onStart && (
          <Button size="sm" onClick={onStart} disabled={isRunning}>
            Start
          </Button>
        )}
        {onPause && (
          <Button variant="ghost" size="sm" onClick={onPause} disabled={!isRunning}>
            Pause
          </Button>
        )}
        {extraControls}
      </div>
    </div>
  );
}

export default ControlPanel;
