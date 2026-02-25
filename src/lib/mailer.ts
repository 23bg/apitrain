import nodemailer from "nodemailer";

let transporter: nodemailer.Transporter | null = null;

function getSmtpConfig() {
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT ?? 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!host || !user || !pass) {
        return null;
    }

    return {
        host,
        port,
        secure: port === 465,
        auth: {
            user,
            pass,
        },
    };
}

export function getMailerTransporter() {
    const config = getSmtpConfig();
    if (!config) {
        return null;
    }

    if (!transporter) {
        transporter = nodemailer.createTransport({
            ...config,
            pool: true,
            maxConnections: 5,
            maxMessages: 100,
        });
    }

    return transporter;
}
