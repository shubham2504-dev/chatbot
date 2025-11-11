import User from "../models/user.model.js";
import Bot from "../models/bot.model.js";
import { dataset } from "../dataset/data.js";

export const Message = async (req, res) => {
  try {
    const {text} = req.body;

    if (!text?.trim()) {
      return res.status(400).json({ error: "Text cannot be empty" });
    }
    const user = await User.create({
      sender: "user",
      text,
    });

    const normalizedText = text?.toLowerCase().trim();
    const botResponse = dataset[normalizedText] || "Sorry. Unable to understand!";

    const bot = await Bot.create({
      text: botResponse,
    });

    res.status(200).json({
      userMessage: user.text,
      botMessage: bot.text,
    });
  } catch (err) {
    console.log("Error in Message controller", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
