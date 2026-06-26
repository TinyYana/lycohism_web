import { useEffect, useState } from 'react';
import type { TutorialStep } from '../../data/lycohism';
import styles from './TutorialChecklist.module.css';

interface Props {
  steps: TutorialStep[];
}

const KEY = 'lycohism.tutorial.done';

export default function TutorialChecklist({ steps }: Props) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch {
      /* localStorage 不可用時靜默降級 */
    }
    setReady(true);
  }, []);

  const toggle = (id: string) => {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* 忽略寫入失敗 */
      }
      return next;
    });
  };

  const count = steps.filter((s) => done[s.id]).length;

  return (
    <div className={styles.wrap}>
      <div className={styles.progress} aria-hidden={!ready}>
        <span className={styles.count}>{count} / {steps.length}</span>
        <div className={styles.bar}>
          <div className={styles.fill} style={{ width: `${(count / steps.length) * 100}%` }} />
        </div>
      </div>

      <ol className={styles.list}>
        {steps.map((s, i) => {
          const checked = !!done[s.id];
          return (
            <li key={s.id} className={checked ? `${styles.item} ${styles.itemDone}` : styles.item}>
              <label className={styles.label}>
                <input
                  type="checkbox"
                  className={styles.cb}
                  checked={checked}
                  onChange={() => toggle(s.id)}
                />
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.text}>
                  <span className={styles.title}>
                    <span className="lang-zh">{s.title}</span>
                    <span className="lang-en">{s.titleEn}</span>
                  </span>
                  <span className={styles.body}>
                    <span className="lang-zh">{s.body}</span>
                    <span className="lang-en">{s.bodyEn}</span>
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
