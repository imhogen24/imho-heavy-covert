import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";

import { styles } from "../styles/utils";

export interface RdProjectConfirmationProps {
  clientContactTitle: string;
  projectTitle: string;
  requestId: string;
  /** e.g. ["S02 – Product Design & Development"] */
  services: string[];
}

/**
 * From the RD & BP content sheet, section 11 ("What Happens When You Click
 * Start"), after the submission step, with the timings Daniel confirmed by
 * email on 11 Dec 2026 (review within 3 business days, 45–60 minute meeting).
 */
const NEXT_STEPS = [
  {
    title: "Project Review",
    body: "Our Lead Engineers triage your request and map it to our RDBI Scope of Work framework within 3 business days.",
  },
  {
    title: "Technical Discovery",
    body: "You receive a discovery meeting invite with suggested dates and times, for a focused 45–60 minute meeting to lock in specifications and scope boundaries.",
  },
];

export const RdProjectConfirmationEmail = ({
  clientContactTitle,
  projectTitle,
  requestId,
  services,
}: RdProjectConfirmationProps) => (
  <Html>
    <Head />
    <Preview>Project Request Received — IMHO GEN ({requestId})</Preview>
    <Body style={styles.main}>
      <Container style={styles.container}>
        <Section style={styles.header}>
          <Row>
            <Column style={{ textAlign: "center" }}>
              <Img
                src={`https://res.cloudinary.com/dstrel8mi/image/upload/v1737805863/nav-logo_okx0tv.png`}
                width="200"
                height="45"
                alt="Company Logo"
                style={{ margin: "0 auto" }}
              />
            </Column>
          </Row>
        </Section>

        <Section style={styles.content}>
          <Heading style={styles.heading}>Project Request Received</Heading>
          <Text style={styles.subHeading}>
            Thank you, {clientContactTitle}. We have received your request for
            &ldquo;{projectTitle}&rdquo;.
          </Text>

          <Section style={styles.detailSection}>
            <Text style={styles.sectionTitle}>YOUR REFERENCE</Text>
            <Text style={styles.infoText}>
              <strong>Request ID:</strong> {requestId}
            </Text>
            <Text style={styles.infoText}>
              <strong>Services requested:</strong> {services.join(", ")}
            </Text>
          </Section>

          <Section style={styles.detailSection}>
            <Text style={styles.sectionTitle}>WHAT HAPPENS NEXT</Text>
            {NEXT_STEPS.map((step) => (
              <Text key={step.title} style={styles.infoText}>
                <strong>{step.title}:</strong> {step.body}
              </Text>
            ))}
          </Section>
        </Section>

        <Section style={styles.footer}>
          <Text style={styles.footerText}>
            © {new Date().getFullYear()} IMHO GEN. All rights reserved.
          </Text>
        </Section>
      </Container>
    </Body>
  </Html>
);

export default RdProjectConfirmationEmail;
