export const sendTelegramMessage = async (message: string) => {
  const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn("Telegram bot token or chat ID is missing");
    return;
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        chat_id: chatId, 
        text: message,
        parse_mode: 'HTML' // Позволяет использовать HTML-теги, например <b>жирный текст</b>
      }),
    });
    
    if (!res.ok) {
      console.error("Не удалось отправить сообщение в Telegram. Статус:", res.status);
    }
  } catch (error) {
    console.error("Ошибка при отправке сообщения в Telegram:", error);
  }
};
