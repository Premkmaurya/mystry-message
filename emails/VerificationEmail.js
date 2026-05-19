import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Section,
  Text,
} from 'react-email';

const baseUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : '';

export const PlaidVerifyIdentityEmail = ({
  validationCode,
}) => (
  <Html>
    <Head />
    <Body style={styles.body}>
      <Container style={styles.container}>
        <Img
          src={`${baseUrl}/static/plaid-logo.png`}
          width="212"
          height="88"
          alt="Plaid"
          style={styles.logo}
        />
        <Text style={styles.badge}>
          Verify Your Identity
        </Text>
        <Heading style={styles.heading}>
          Enter the following code to finish linking your account.
        </Heading>
        <Section style={styles.codeContainer}>
          <Text style={styles.codeText}>
            {validationCode}
          </Text>
        </Section>
        <Text style={styles.paragraph}>
          Not expecting this email?
        </Text>
        <Text style={styles.paragraph}>
          Contact{' '}
          <Link
            href="mailto:login@plaid.com"
            style={styles.link}
          >
            login@plaid.com
          </Link>{' '}
          if you did not request this code.
        </Text>
      </Container>
      <Text style={styles.footer}>
        Securely powered by Plaid.
      </Text>
    </Body>
  </Html>
);

PlaidVerifyIdentityEmail.PreviewProps = {
  validationCode: '144833',
};

const styles = {
  body: {
    backgroundColor: '#f6f9fc',
    fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif',
    padding: '20px 0',
  },
  container: {
    backgroundColor: '#ffffff',
    border: '1px solid #e1e8ed',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    margin: '40px auto 20px auto',
    maxWidth: '400px',
    padding: '40px 30px',
  },
  logo: {
    margin: '0 auto 20px auto',
    display: 'block',
  },
  badge: {
    color: '#0a85ea',
    fontSize: '12px',
    fontWeight: 'bold',
    letterSpacing: '1.2px',
    lineHeight: '16px',
    margin: '10px 0',
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  heading: {
    color: '#1d2129',
    fontSize: '20px',
    fontWeight: '600',
    lineHeight: '26px',
    margin: '10px 0 25px 0',
    textAlign: 'center',
  },
  codeContainer: {
    backgroundColor: '#f4f6f8',
    borderRadius: '6px',
    margin: '20px auto',
    width: '100%',
    maxWidth: '280px',
    padding: '15px 0',
    border: '1px solid #eef1f4',
  },
  codeText: {
    color: '#000000',
    fontSize: '32px',
    fontWeight: 'bold',
    letterSpacing: '8px',
    lineHeight: '36px',
    margin: '0',
    textAlign: 'center',
    fontFamily: 'monospace, Courier',
  },
  paragraph: {
    color: '#4f5660',
    fontSize: '14px',
    lineHeight: '22px',
    margin: '10px 0',
    textAlign: 'center',
  },
  link: {
    color: '#0a85ea',
    textDecoration: 'underline',
  },
  footer: {
    color: '#8898aa',
    fontSize: '11px',
    fontWeight: 'bold',
    lineHeight: '20px',
    marginTop: '20px',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
};

export default PlaidVerifyIdentityEmail;
