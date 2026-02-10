import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST() {
    try {
        if (!process.env.RESEND_API_KEY || !process.env.RECEIVER_EMAIL) {
            console.warn("RESEND_API_KEY or RECEIVER_EMAIL is not set. Mocking email send.");
            return NextResponse.json({ success: true, message: "Mock email sent" });
        }

        const data = await resend.emails.send({
            from: `Valentine ${new Date().getFullYear()} <onboarding@resend.dev>`,
            to: [process.env.RECEIVER_EMAIL],
            subject: "She said YES! ❤️",
            html: `
        <div style="font-family: sans-serif; text-align: center; color: #db2777;">
            <h1>🎉 Congratulations! 🎉</h1>
            <p style="font-size: 18px;">Your special someone said <strong>YES</strong> to being your Valentine!</p>
            <img src="https://media.tenor.com/KGnViErYaD8AAAAi/abra%C3%A7ourso.gif" alt="Happy Bears" style="width: 300px; border-radius: 10px;" />
            <p>Time to plan the perfect date! 🌹</p>
        </div>
      `,
        });

        return NextResponse.json(data);
    } catch (error) {
        console.error("Error sending email:", error);
        return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }
}
