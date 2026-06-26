import { useState } from 'react';
import type { ToolGroup } from '../../data/lycohism';
import styles from './FeatureTabs.module.css';

interface Props {
  groups: ToolGroup[];
}

export default function FeatureTabs({ groups }: Props) {
  const [active, setActive] = useState(0);
  const current = groups[active];

  return (
    <div className={styles.wrap}>
      <div className={styles.tabs} role="tablist" aria-label="Tool groups / 生活工具分組">
        {groups.map((g, i) => (
          <button
            key={g.group}
            role="tab"
            id={`tooltab-${i}`}
            aria-selected={i === active}
            aria-controls={`toolpanel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className={i === active ? `${styles.tab} ${styles.activeTab}` : styles.tab}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') setActive((active + 1) % groups.length);
              if (e.key === 'ArrowLeft') setActive((active - 1 + groups.length) % groups.length);
            }}
          >
            <span className="lang-zh">{g.group}</span>
            <span className="lang-en">{g.groupEn}</span>
          </button>
        ))}
      </div>

      <div
        className={styles.panel}
        role="tabpanel"
        id={`toolpanel-${active}`}
        aria-labelledby={`tooltab-${active}`}
      >
        {current.tools.map((t) => (
          <article key={t.name} className={styles.item}>
            <h4 className={styles.name}>
              <span className="lang-zh">{t.name}</span>
              <span className="lang-en">{t.nameEn}</span>
            </h4>
            <p className={styles.body}>
              <span className="lang-zh">{t.body}</span>
              <span className="lang-en">{t.bodyEn}</span>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
