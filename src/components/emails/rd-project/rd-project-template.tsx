import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";

import {
  describeRdProject,
  type RdProjectRecord,
} from "@/lib/schemas/rd-project/summary";
import { splitAttachment } from "@/lib/schemas/uploads/z";
import { styles } from "../styles/utils";

export type RdProjectFormEmailProps = RdProjectRecord & {
  projectAttachments?: readonly string[] | null;
  requestId: string;
};

const isFilled = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value.length > 0 : Boolean(value);

/** Admin notification for a unified engineering project request. */
export const RdProjectFormEmail = (props: RdProjectFormEmailProps) => {
  const sections = describeRdProject(props);
  const attachments = props.projectAttachments ?? [];

  return (
    <Html>
      <Head />
      <Preview>
        Engineering project request {props.requestId} from{" "}
        {props.clientOrgName ?? ""}
      </Preview>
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
            <Heading style={styles.heading}>
              Engineering Project Request
            </Heading>
            <Text style={styles.subHeading}>
              A new request came in through the unified RD &amp; BP intake form.
            </Text>

            <Section style={styles.detailSection}>
              <Text style={styles.sectionTitle}>REQUEST DETAILS</Text>
              <Text style={styles.infoText}>
                <strong>Request ID:</strong> {props.requestId}
              </Text>
              <Text style={styles.infoText}>
                <strong>Related Service IDs:</strong>{" "}
                {(props.relatedServiceIds ?? []).join(";")}
              </Text>
              <Text style={styles.infoText}>
                <strong>Document ID:</strong> D1.1 | UNIFIED DYNAMIC INTAKE
              </Text>
            </Section>

            {sections.map((section) => {
              const fields = section.fields.filter((field) =>
                isFilled(field.value),
              );

              if (fields.length === 0) return null;

              return (
                <Section key={section.title}>
                  <Hr style={styles.divider} />
                  <Section style={styles.detailSection}>
                    <Text style={styles.sectionTitle}>
                      {section.title.toUpperCase()}
                    </Text>
                    {fields.map((field) => (
                      <Text key={field.label} style={styles.infoText}>
                        <strong>{field.label}:</strong>{" "}
                        {Array.isArray(field.value)
                          ? field.value.join(", ")
                          : field.value}
                      </Text>
                    ))}
                  </Section>
                </Section>
              );
            })}

            {attachments.length > 0 && (
              <>
                <Hr style={styles.divider} />
                <Section style={styles.detailSection}>
                  <Text style={styles.sectionTitle}>ATTACHMENTS</Text>
                  {attachments.map((file) => {
                    const { url, name } = splitAttachment(file);

                    return (
                      <Text key={file} style={styles.infoText}>
                        <Link href={url} style={styles.fileLink}>
                          {name || url}
                        </Link>
                      </Text>
                    );
                  })}
                </Section>
              </>
            )}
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
};

export default RdProjectFormEmail;
