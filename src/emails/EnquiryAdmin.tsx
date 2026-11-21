/**
 * src/emails/EnquiryAdmin.tsx
 *
 * Internal notification sent to contact@geowindturbine.com
 * whenever a new enquiry is submitted. All form fields shown.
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
  Section,
  Text,
} from "@react-email/components";

export interface EnquiryAdminProps {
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
  submittedAt:          string;
}

export default function EnquiryAdmin({
  fullName             = "",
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
  submittedAt          = "",
}: EnquiryAdminProps) {
  return (
    <Html>
      <Head />
      <Preview>New enquiry from {fullName}{companyName ? ` — ${companyName}` : ""}</Preview>
      <Body style={main}>

        <Section style={header}>
          <Container style={headerInner}>
            <Text style={alertBadge}>🔔 NEW ENQUIRY</Text>
            <Text style={brandText}>GEO Wind Turbine — Internal Notification</Text>
          </Container>
        </Section>

        <Container style={container}>

          {/* ── Lead summary ── */}
          <Section style={heroSection}>
            <Heading style={heading}>
              {fullName}
              {companyName ? ` · ${companyName}` : ""}
            </Heading>
            <Text style={timestamp}>Submitted: {submittedAt}</Text>

            {/* Quick-action links */}
            <table cellPadding={0} cellSpacing={0}>
              <tbody>
                <tr>
                  {businessEmail && (
                    <td style={{ paddingRight: "12px" }}>
                      <Link href={`mailto:${businessEmail}`} style={actionBtn}>
                        ✉️ Reply by Email
                      </Link>
                    </td>
                  )}
                  {phoneNumber && (
                    <td>
                      <Link href={`tel:${phoneNumber.replace(/\s/g, "")}`} style={actionBtn}>
                        📞 Call Now
                      </Link>
                    </td>
                  )}
                </tr>
              </tbody>
            </table>
          </Section>

          <Hr style={divider} />

          {/* ── All fields ── */}
          <Section style={fieldsSection}>
            <Text style={sectionLabel}>ENQUIRY DETAILS</Text>
            <table style={table} cellPadding={0} cellSpacing={0}>
              <tbody>
                {([
                  ["Full Name",             fullName],
                  ["Company",               companyName],
                  ["Email",                 businessEmail],
                  ["Phone",                 phoneNumber],
                  ["City",                  city],
                  ["State",                 state],
                  ["Industry",              industry],
                  ["Project Type",          projectType],
                  ["Estimated Requirement", estimatedRequirement],
                  ["Project Location",      projectLocation],
                ] as [string, string][]).filter(([, v]) => v).map(([label, value]) => (
                  <tr key={label} style={tableRow}>
                    <td style={tdLabel}>{label}</td>
                    <td style={tdValue}>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {message && (
              <>
                <Text style={{ ...sectionLabel, marginTop: "24px" }}>MESSAGE</Text>
                <Text style={messageBlock}>{message}</Text>
              </>
            )}
          </Section>

          <Hr style={divider} />

          <Section style={footerSection}>
            <Text style={footerText}>
              This notification was sent automatically by the GEO Wind Turbine website enquiry system.
              Do not reply to this email — reply directly to{" "}
              <Link href={`mailto:${businessEmail}`} style={footerLink}>{businessEmail}</Link>.
            </Text>
          </Section>

        </Container>
      </Body>
    </Html>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const main: React.CSSProperties = { backgroundColor: "#F0EEE4", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", margin: 0, padding: 0 };
const header: React.CSSProperties = { backgroundColor: "#1A2820", padding: "20px 0" };
const headerInner: React.CSSProperties = { maxWidth: "600px", margin: "0 auto", padding: "0 32px" };
const alertBadge: React.CSSProperties = { color: "#A7C957", fontSize: "13px", fontWeight: "700", letterSpacing: "0.1em", margin: "0 0 4px" };
const brandText: React.CSSProperties = { color: "rgba(255,255,255,0.5)", fontSize: "12px", margin: 0 };
const container: React.CSSProperties = { maxWidth: "600px", margin: "0 auto", backgroundColor: "#FFFFFF" };
const heroSection: React.CSSProperties = { padding: "36px 40px 28px" };
const heading: React.CSSProperties = { color: "#26352B", fontSize: "26px", fontWeight: "800", margin: "0 0 6px", lineHeight: "1.2" };
const timestamp: React.CSSProperties = { color: "#8A9E8D", fontSize: "13px", margin: "0 0 20px" };
const actionBtn: React.CSSProperties = { display: "inline-block", backgroundColor: "#26352B", color: "#FFFFFF", textDecoration: "none", padding: "10px 20px", borderRadius: "6px", fontSize: "13px", fontWeight: "600" };
const divider: React.CSSProperties = { borderColor: "#E5E1D3", margin: 0 };
const fieldsSection: React.CSSProperties = { padding: "28px 40px 32px" };
const sectionLabel: React.CSSProperties = { color: "#8A9E8D", fontSize: "10px", fontWeight: "700", letterSpacing: "0.16em", textTransform: "uppercase", margin: "0 0 16px" };
const table: React.CSSProperties = { width: "100%", borderCollapse: "collapse" };
const tableRow: React.CSSProperties = { borderBottom: "1px solid #EEE9D8" };
const tdLabel: React.CSSProperties = { color: "#8A9E8D", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.04em", padding: "10px 20px 10px 0", whiteSpace: "nowrap", width: "200px", verticalAlign: "top" };
const tdValue: React.CSSProperties = { color: "#26352B", fontSize: "14px", padding: "10px 0", lineHeight: "1.5" };
const messageBlock: React.CSSProperties = { backgroundColor: "#F5F3E9", border: "1px solid #E0DCCC", borderRadius: "8px", color: "#26352B", fontSize: "14px", lineHeight: "1.65", padding: "16px 20px", margin: 0 };
const footerSection: React.CSSProperties = { padding: "20px 40px 28px", backgroundColor: "#F5F3E9" };
const footerText: React.CSSProperties = { color: "#8A9E8D", fontSize: "12px", lineHeight: "1.6", margin: 0 };
const footerLink: React.CSSProperties = { color: "#5F8A2E" };
