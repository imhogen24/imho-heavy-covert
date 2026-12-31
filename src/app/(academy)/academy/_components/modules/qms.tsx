import { QMS_FEATURES } from "../content";
import { FeatureStrip } from "../feature-strip";
import { SectionHead } from "../section-head";
import { PhaseStage } from "./phase-stage";

/** Section 03: the quality management system, shown by the machine it produces. */
export function Qms() {
  return (
    <section aria-label="A Quality Management System for student and group co-op engineering design projects">
      <SectionHead title="A Real Quality Management System for Student and Group Co-Op Engineering Design Projects.">
        No phase opens until the one before it is approved. The method is
        IMHOGEN&apos;s own, built on ISO/IEC/IEEE 29148, ASME V&amp;V 10 and
        NASA NPR 7123.1B.
      </SectionHead>
      <PhaseStage />
      <FeatureStrip features={QMS_FEATURES} />
    </section>
  );
}
