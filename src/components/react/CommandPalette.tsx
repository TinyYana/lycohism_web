import { useMemo, useState } from 'react';
import type { Command } from '../../data/lycohism';
import styles from './CommandPalette.module.css';

interface Props {
  commands: Command[];
}

export default function CommandPalette({ commands }: Props) {
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return commands;
    return commands.filter(
      (c) =>
        c.cmd.toLowerCase().includes(term) ||
        c.desc.toLowerCase().includes(term) ||
        c.descEn.toLowerCase().includes(term)
    );
  }, [q, commands]);

  return (
    <div className={styles.wrap}>
      <label className={styles.search}>
        <span className={styles.icon} aria-hidden="true">⌕</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search commands / 搜尋指令"
          aria-label="Search player commands / 搜尋玩家指令"
          className={styles.input}
        />
      </label>

      <ul className={styles.list}>
        {filtered.map((c) => (
          <li key={c.cmd} className={styles.item}>
            <code className={styles.cmd}>{c.cmd}</code>
            <span className={styles.desc}>
              <span className="lang-zh">{c.desc}</span>
              <span className="lang-en">{c.descEn}</span>
            </span>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className={styles.empty}>
            <span className="lang-zh">找不到符合「{q}」的指令。</span>
            <span className="lang-en">No commands match "{q}".</span>
          </li>
        )}
      </ul>
    </div>
  );
}
