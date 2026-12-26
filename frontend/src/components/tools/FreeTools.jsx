import { audit, checker, freeTools } from "../../content/freeTools";
import Reveal from "../common/Reveal";
import SectionBadge from "../common/SectionBadge";
import styles from "./FreeTools.module.css";

function ToolDrawing({ isAudit }) {
  return (
    <svg className={styles.drawing} viewBox="0 0 124 106" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g opacity=".28" strokeWidth="1">
        <circle cx="62" cy="53" r="47" strokeDasharray="3 5" />
        <path d="M3 53h118M62 0v106M8 17h8m-4-4v8m96 66h8m-4-4v8"/>
      </g>
      {isAudit ? (
        <>
          <path d="M37 53h12q7 0 7-7V28q0-7 7-7h12M37 53h38M37 53h12q7 0 7 7v18q0 7 7 7h12" />
          <circle cx="23" cy="53" r="14" fill="currentColor" fillOpacity=".1" />
          <path d="M23 45v8l6 3" />
          {[21, 53, 85].map(y => (
            <g key={y} transform={`translate(75 ${y - 11})`}>
              <rect width="30" height="22" rx="5" fill="currentColor" fillOpacity=".1" />
              <path d="m9 11 4 4 8-8" />
            </g>
          ))}
        </>
      ) : (
        <>
          <path d="M57 89H31a5 5 0 0 1-5-5V20a5 5 0 0 1 5-5h36l17 17v7M67 15v17h17M38 33h16M38 45h22M38 57h12M38 69h10" />
          <circle cx="77" cy="63" r="21" fill="currentColor" fillOpacity=".1" />
          <path d="m92 78 15 15" strokeWidth="5" />
          <path d="M77 52v13m0 7v1" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

export default function FreeTools() {
  return (
    <Reveal as="section" className={styles.section} aria-labelledby="tools-heading">
      <div className={`${styles.heading} revealHead`}>
        <SectionBadge>Free Tools</SectionBadge>
        <h2 id="tools-heading">Try ConX Orbit for Free</h2>
      </div>
      <div className={styles.grid}>
        {freeTools.map(tool => (
          <article key={tool.href} className={styles.card}>
            <div className={styles.top}>
              <div>
                <span className={styles.eyebrow}>{tool.audience}</span>
                <h3>{tool.label}</h3>
              </div>
              <ToolDrawing isAudit={tool === audit} />
            </div>
            <p>{tool.body}</p>
            <a className={`${styles.action} btnMotion`} href={tool.href}>
              {tool.action} <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </div>
    </Reveal>
  );
}

export function ToolCallout({ tool = checker, title, body, action }) {
  return (
    <Reveal as="section" className={styles.band} aria-label={tool.label}>
      <div className={styles.callout}>
        <div>
          <span className={styles.eyebrow}>{tool.label}</span>
          <h2>{title}</h2>
          <p>{body || tool.body}</p>
        </div>
        <a className={`${styles.action} btnMotion`} href={tool.href}>
          {action || tool.action} <span aria-hidden="true">→</span>
        </a>
      </div>
    </Reveal>
  );
}
