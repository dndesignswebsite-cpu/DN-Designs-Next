
import mongoose from "mongoose";

const WhatsAppClickSchema = new mongoose.Schema(
  {
    pageUrl: {
      type: String,
      required: true,
    },

    pageTitle: {
      type: String,
      default: "",
    },

    clickType: {
      type: String,
      enum: ["whatsapp", "phone", "email"],
      default: "whatsapp",
    },

    contactValue: {
      type: String,
      default: "",
    },

    device: {
      type: String,
      enum: ["Mobile", "Desktop", "Tablet", "Unknown"],
      default: "Unknown",
    },

    userAgent: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.WhatsAppClick ||
  mongoose.model("WhatsAppClick", WhatsAppClickSchema);
