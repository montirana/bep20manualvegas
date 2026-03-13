import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

const testTelegram = async () => {
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
        console.error("❌ Error: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing in .env");
        return;
    }

    const message = "🔔 <b>Test Message from Antigravity</b>\n\nYour .env configuration is working correctly!";
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    try {
        const response = await axios.post(url, {
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'HTML'
        });
        if (response.data.ok) {
            console.log("✅ Telegram test message sent successfully!");
        } else {
            console.error("❌ Telegram API returned an error:", response.data);
        }
    } catch (error) {
        console.error("❌ Failed to send Telegram message:", error.response ? error.response.data : error.message);
    }
};

testTelegram();
