import { Telegraf, Markup } from "telegraf";
import { token } from "../config/bot.js";

const bot = new Telegraf(token);

const initBot = async () => {
    //todo read /commands
    //todo read /actions
    //todo read hooks
    bot.start((ctx) => {
        ctx.reply(
            "Wybierz opcję:",
            Markup.inlineKeyboard([
                [Markup.button.callback("Kup dostęp 💰", "buy")],
                [Markup.button.callback("Pomoc ℹ️", "help")],
            ])
        );
    });

    // reakcja na kliknięcie przycisku
    bot.action("buy", async (ctx) => {
        await ctx.answerCbQuery(); // usuwa "loading" w Telegramie
        await ctx.reply("Tu możesz dodać płatność.");
    });

    bot.action("help", async (ctx) => {
        await ctx.answerCbQuery();
        await ctx.reply("To jest pomoc.");
    });

    bot.launch();
};

export { initBot };
