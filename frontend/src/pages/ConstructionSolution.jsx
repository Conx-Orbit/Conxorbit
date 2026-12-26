import { Link } from "react-router-dom";
import { checker } from "../content/freeTools";
import SEO from "../components/common/SEO";
import PageShell from "../components/layout/PageShell/PageShell";
import styles from "./ConstructionSolution.module.css";

export default function ConstructionSolution() {
  return (
    <PageShell atmosphere="construction">
      <SEO
        title="Construction Technology — Coming Soon | ConX Orbit"
        description="The ConX Orbit construction technology page is coming soon."
        path="/trades/construction"
      />
      <section className={styles.comingSoon}>
        <p className={styles.eyebrow}>Construction Technology</p>
        <h1>Coming soon</h1>
        <p className={styles.body}>
          Our construction technology page is on the way. Pricing glazing or roofing work today? Check your spec for clauses that could affect your bid.
        </p>
        <a className={`${styles.link} btnMotion`} href={checker.href}>
          Try Spec Trap Checker <span aria-hidden="true">→</span>
        </a>
        <Link to="/">
          <span>Back to home</span>
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </PageShell>
  );
}
