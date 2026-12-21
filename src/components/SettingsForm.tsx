'use client';
import { update, useSave, type Settings } from '@/game/storage';

const OPTIONS: { key: keyof Settings; label: string; help: string; dev?: boolean }[] = [
  { key: 'sound', label: 'Sound', help: 'Hits, moves and victory sounds.' },
  { key: 'effects', label: 'Battle effects', help: 'Flying pieces, screen shake and the collapse of the enemy army.' },
  { key: 'danger', label: 'Show danger', help: 'Mark the squares the enemy attacks when you pick a piece.' },
  { key: 'unlockAll', label: 'Unlock all battles (testing)', help: 'Only shown while developing. It does not exist in the published game.', dev: true },
];

export function SettingsForm() {
  const save = useSave();
  return (
    <>
      <div className="settings">
        {OPTIONS.filter(o => !o.dev || process.env.NODE_ENV !== 'production').map(o => (
          <label key={o.key} className="setting">
            <input type="checkbox" checked={save.settings[o.key]} onChange={e => update(s => { s.settings[o.key] = e.target.checked; })} />
            <span><strong>{o.label}</strong><small>{o.help}</small></span>
          </label>
        ))}
      </div>
      <h2>Progress</h2>
      <p>Your progress is saved in this browser only.</p>
      <button className="btn danger" type="button" onClick={() => {
        if (confirm('Delete all stars and progress in this browser? This cannot be undone.')) update(s => { s.stars = { campaign: {}, practice: {}, daily: {} }; s.daily = {}; s.wins = 0; });
      }}>Reset progress</button>
    </>
  );
}
