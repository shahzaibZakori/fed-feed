import { Html, Head, Preview, Body, Container, Section, Text, Heading, Button, Hr } from "react-email";

interface VerificationEmailProps {
    username: string;
    otp: string;
}

export const subject = (username = 'there') => `Verify your email, ${username}`;

export default function VerificationEmail({ username, otp }: VerificationEmailProps) {
    return (
        <Html>
            <Head />
            <Preview>Verify your email for {username}</Preview>
            <Body style={{ backgroundColor: '#f6f9fc', margin: 0, padding: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial' }}>
                <Container style={{ backgroundColor: '#ffffff', borderRadius: 8, marginTop: 40, boxShadow: '0 2px 12px rgba(16,24,40,0.08)', padding: 0 }}>
                    <Section style={{ backgroundColor: '#111827', padding: '20px 24px' }}>
                        <Heading style={{ margin: 0, color: '#fff', fontSize: 20 }}>Verify your email</Heading>
                    </Section>

                    <Section style={{ padding: '28px 24px' }}>
                        <Text style={{ margin: '0 0 12px 0', color: '#0f172a' }}>Hi {username},</Text>
                        <Text style={{ margin: '0 0 20px 0', color: '#475569' }}>Use the verification code below to verify your email address. This code will expire in a few minutes.</Text>

                        <Section style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 20px 0' }}>
                            <Text style={{ backgroundColor: '#f1f5f9', borderRadius: 8, padding: '14px 22px', letterSpacing: 6, fontSize: 20, fontWeight: 700, color: '#0f172a' }}>{otp}</Text>
                        </Section>

                        <Text style={{ margin: '0 0 8px 0', color: '#475569' }}>If you didn't request this, you can safely ignore this email.</Text>

                        <Hr style={{ border: 'none', borderTop: '1px solid #eef2f7', margin: '20px 0' }} />

                        <Text style={{ margin: 0, color: '#94a3b8', fontSize: 13 }}>Thanks,<br />The Team</Text>
                    </Section>

                    <Section style={{ backgroundColor: '#f8fafc', padding: '12px 24px', textAlign: 'center' }}>
                        <Text style={{ margin: 0, color: '#94a3b8', fontSize: 12 }}>Need help? Reply to this email.</Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}