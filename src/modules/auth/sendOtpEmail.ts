import { getMailerTransporter } from "@/lib/mailer";

function delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function sendOtpEmail(email: string, code: string) {
    const transporter = getMailerTransporter();
    if (!transporter) {
        console.info(`[OTP] ${email}: ${code}`);
        return;
    }

    const from = process.env.SMTP_FROM ?? "noreply@apitrain.cloud";
    const subject = "Your apitrain.cloud login code";
    const text = `Your OTP code is: ${code}\n\nExpires in 10 minutes.`;

    for (let attempt = 1; attempt <= 3; attempt += 1) {
        try {
            await transporter.sendMail({
                from,
                to: email,
                subject,
                text,
            });

            return;
        } catch (error) {
            if (attempt === 3) {
                console.error("OTP email failed", error);
                return;
            }

            await delay(500 * attempt);
        }
    }
}
