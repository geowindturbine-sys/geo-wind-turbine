/**
 * src/emails/EnquiryConfirmation.tsx
 *
 * Sent to the person who submitted the enquiry form.
 * Branded to GEO Wind Turbine — forest green, cream, lime accent.
 */

import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Row,
  Column,
  Section,
  Text,
} from "@react-email/components";

export interface EnquiryConfirmationProps {
  fullName:             string;
  companyName:          string;
  businessEmail:        string;
  phoneNumber:          string;
  city:                 string;
  state:                string;
  industry:             string;
  projectType:          string;
  estimatedRequirement: string;
  projectLocation:      string;
  message:              string;
}

export default function EnquiryConfirmation({
  fullName             = "Valued Partner",
  companyName          = "",
  businessEmail        = "",
  phoneNumber          = "",
  city                 = "",
  state                = "",
  industry             = "",
  projectType          = "",
  estimatedRequirement = "",
  projectLocation      = "",
  message              = "",
}: EnquiryConfirmationProps) {
  const previewText = `Thank you, ${fullName} — we've received your wind energy enquiry.`;
  const firstName   = fullName.split(" ")[0] || "there";

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>

        {/* ── Header bar ── */}
        <Section style={header}>
          <Container style={headerInner}>
            <Text style={brandName}>GEO Wind Turbine</Text>
            <Text style={brandTagline}>Precision Wind Energy Solutions</Text>
          </Container>
        </Section>

        {/* ── Hero message ── */}
        <Container style={container}>
          <Section style={heroSection}>
            <Text style={limeLabel}>ENQUIRY RECEIVED</Text>
            <Heading style={heroHeading}>
              We&apos;ve got your message,<br />{firstName}.
            </Heading>
            <Text style={heroBody}>
              Thank you for reaching out to GEO Wind Turbine. Your enquiry has
              landed safely with our team and we&apos;re already reviewing the
              details. A member of our technical sales team will get back to you
              within <strong>1–2 business days</strong>.
            </Text>
          </Section>

          {/* ── What happens next ── */}
          <Section style={stepsSection}>
            <Text style={sectionLabel}>WHAT HAPPENS NEXT</Text>
            <Row style={stepRow}>
              <Column style={stepIconCol}>
                <Text style={stepNumber}>01</Text>
              </Column>
              <Column style={stepTextCol}>
                <Text style={stepTitle}>Initial Review</Text>
                <Text style={stepDesc}>
                  Our engineering team reviews your project requirements and site location details.
                </Text>
              </Column>
            </Row>
            <Row style={stepRow}>
              <Column style={stepIconCol}>
                <Text style={stepNumber}>02</Text>
              </Column>
              <Column style={stepTextCol}>
                <Text style={stepTitle}>Technical Consultation</Text>
                <Text style={stepDesc}>
                  We&apos;ll schedule a call to understand your energy needs, wind conditions, and project goals in depth.
                </Text>
              </Column>
            </Row>
            <Row style={stepRow}>
              <Column style={stepIconCol}>
                <Text style={stepNumber}>03</Text>
              </Column>
              <Column style={stepTextCol}>
                <Text style={stepTitle}>Custom Proposal</Text>
                <Text style={stepDesc}>
                  You receive a tailored wind turbine solution with capacity recommendations, ROI projections, and pricing.
                </Text>
              </Column>
            </Row>
          </Section>

          <Hr style={divider} />

          {/* ── Enquiry summary ── */}
          <Section style={summarySection}>
            <Text style={sectionLabel}>YOUR ENQUIRY SUMMARY</Text>
            <table style={summaryTable} cellPadding={0} cellSpacing={0}>
              <tbody>
                {([
                  ["Name",                  fullName],
                  ["Company",               companyName],
                  ["Email",                 businessEmail],
                  ["Phone",                 phoneNumber],
                  ["Location",              [city, state].filter(Boolean).join(", ")],
                  ["Industry",              industry],
                  ["Project Type",          projectType],
                  ["Estimated Requirement", estimatedRequirement],
                  ["Project Location",      projectLocation],
                ] as [string, string][]).filter(([, v]) => v).map(([label, value]) => (
                  <tr key={label} style={summaryRow}>
                    <td style={summaryLabel}>{label}</td>
                    <td style={summaryValue}>{value}</td>
                  </tr>
                ))}
                {message && (
                  <tr style={summaryRow}>
                    <td style={{ ...summaryLabel, verticalAlign: "top" }}>Message</td>
                    <td style={summaryValue}>{message}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </Section>

          <Hr style={divider} />

          {/* ── Contact us ── */}
          <Section style={contactSection}>
            <Text style={sectionLabel}>NEED SOMETHING URGENT?</Text>
            <Text style={contactBody}>
              You can reach us directly at any time:
            </Text>
            <Text style={contactItem}>
              📞{" "}
              <Link href="tel:+919798692684" style={contactLink}>
                +91 97986 92684
              </Link>
            </Text>
            <Text style={contactItem}>
              ✉️{" "}
              <Link href="mailto:contact@geowindturbine.com" style={contactLink}>
                contact@geowindturbine.com
              </Link>
            </Text>
            <Text style={contactItem}>
              🌐{" "}
              <Link href="https://www.geowindturbine.com" style={contactLink}>
                www.geowindturbine.com
              </Link>
            </Text>
          </Section>

        </Container>

        {/* ── Footer ── */}
        <Section style={footerSection}>
          <Container style={footerInner}>
            <Text style={footerText}>
              © {new Date().getFullYear()} GEO Wind Turbine. All rights reserved.
            </Text>
            <Text style={footerText}>
              You are receiving this email because you submitted an enquiry on our website.
            </Text>
          </Container>
        </Section>

      </Body>
    </Html>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const main: React.CSSProperties = {
  backgroundColor: "#F5F3E9",
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  margin: 0,
  padding: 0,
};
const header: React.CSSProperties = { backgroundColor: "#26352B", padding: "24px 0" };
const headerInner: React.CSSProperties = { maxWidth: "600px", margin: "0 auto", padding: "0 32px" };
const brandName: React.CSSProperties = { color: "#A7C957", fontSize: "20px", fontWeight: "700", letterSpacing: "0.04em", margin: "0 0 2px" };
const brandTagline: React.CSSProperties = { color: "rgba(255,255,255,0.55)", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", margin: 0 };
const container: React.CSSProperties = { maxWidth: "600px", margin: "0 auto", backgroundColor: "#FFFFFF" };
const heroSection: React.CSSProperties = { padding: "48px 40px 36px", backgroundColor: "#FFFFFF" };
const limeLabel: React.CSSProperties = { color: "#5F8A2E", fontSize: "11px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", margin: "0 0 16px" };
const heroHeading: React.CSSProperties = { color: "#26352B", fontSize: "32px", fontWeight: "800", lineHeight: "1.15", margin: "0 0 20px" };
const heroBody: React.CSSProperties = { color: "#4A5D51", fontSize: "16px", lineHeight: "1.65", margin: 0 };
const stepsSection: React.CSSProperties = { padding: "32px 40px", backgroundColor: "#F5F3E9" };
const sectionLabel: React.CSSProperties = { color: "#5A6B5C", fontSize: "10px", fontWeight: "700", letterSpacing: "0.16em", textTransform: "uppercase", margin: "0 0 20px" };
const stepRow: React.CSSProperties = { marginBottom: "16px" };
const stepIconCol: React.CSSProperties = { width: "48px", verticalAlign: "top", paddingTop: "2px" };
const stepNumber: React.CSSProperties = { color: "#A7C957", fontSize: "22px", fontWeight: "800", margin: 0, lineHeight: "1" };
const stepTextCol: React.CSSProperties = { paddingLeft: "12px" };
const stepTitle: React.CSSProperties = { color: "#26352B", fontSize: "15px", fontWeight: "700", margin: "0 0 4px" };
const stepDesc: React.CSSProperties = { color: "#5A6B5C", fontSize: "14px", lineHeight: "1.55", margin: 0 };
const divider: React.CSSProperties = { borderColor: "#E0DCCC", margin: "0" };
const summarySection: React.CSSProperties = { padding: "32px 40px" };
const summaryTable: React.CSSProperties = { width: "100%", borderCollapse: "collapse" };
const summaryRow: React.CSSProperties = { borderBottom: "1px solid #EEE9D8" };
const summaryLabel: React.CSSProperties = { color: "#5A6B5C", fontSize: "12px", fontWeight: "600", letterSpacing: "0.04em", textTransform: "uppercase", padding: "10px 16px 10px 0", whiteSpace: "nowrap", width: "180px" };
const summaryValue: React.CSSProperties = { color: "#26352B", fontSize: "14px", padding: "10px 0", lineHeight: "1.5" };
const contactSection: React.CSSProperties = { padding: "32px 40px 40px", backgroundColor: "#F5F3E9" };
const contactBody: React.CSSProperties = { color: "#5A6B5C", fontSize: "14px", margin: "0 0 12px" };
const contactItem: React.CSSProperties = { color: "#26352B", fontSize: "15px", margin: "0 0 8px" };
const contactLink: React.CSSProperties = { color: "#5F8A2E", textDecoration: "none", fontWeight: "600" };
const footerSection: React.CSSProperties = { backgroundColor: "#26352B", padding: "24px 0" };
const footerInner: React.CSSProperties = { maxWidth: "600px", margin: "0 auto", padding: "0 32px", textAlign: "center" };
const footerText: React.CSSProperties = { color: "rgba(255,255,255,0.4)", fontSize: "12px", lineHeight: "1.6", margin: "0 0 4px" };
