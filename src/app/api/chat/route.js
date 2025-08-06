// src/app/api/chat/route.js
import { GoogleGenerativeAI } from "@google/generative-ai";

// Khởi tạo Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const runtime = 'edge';

export async function POST(req) {
  try {
    const body = await req.json();
    const { message, type = "text" } = body;

    // Gemini hiện tại không hỗ trợ tạo ảnh trực tiếp như DALL-E
    // Chúng ta sẽ trả về thông báo cho người dùng biết
    if (type === "image") {
      return new Response(
        JSON.stringify({
          type: "text",
          message: "Xin lỗi, tính năng tạo ảnh hiện tại chưa được hỗ trợ với Gemini AI. Tôi có thể giúp bạn với các câu hỏi văn bản khác!",
        }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-cache, no-store, must-revalidate",
          },
        }
      );
    }

    // Regular text chat với Gemini AI
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      // Sử dụng Gemini 2.5 Flash - model mới nhất với giá/hiệu suất tốt nhất
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

      // Tạo prompt với system instruction
     const prompt = `You are YELON PULSE AI, an AI assistant specialized in blockchain, cryptocurrency, and PULSE Chain technology. Please respond concisely and helpfully.

User's question: ${message}`;


      // Tạo response với timeout
      const result = await Promise.race([
        model.generateContent(prompt),
        new Promise((_, reject) => {
          controller.signal.addEventListener('abort', () => {
            reject(new Error('AbortError'));
          });
        })
      ]);

      clearTimeout(timeoutId);

      const response = await result.response;
      const text = response.text();

      return new Response(
        JSON.stringify({
          type: "text",
          message: text,
        }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-cache, no-store, must-revalidate",
          },
        }
      );
    } catch (error) {
      clearTimeout(timeoutId);

      if (error.message === 'AbortError') {
        return new Response(
          JSON.stringify({
            error: "Request took too long. Please try again.",
          }),
          { status: 408 }
        );
      }
      throw error;
    }
  } catch (error) {
    console.error("Gemini API error:", error);

    const errorMessage = error.message === 'AbortError'
      ? "Request timed out. Please try again."
      : "Failed to get response from Gemini AI";

    return new Response(
      JSON.stringify({
        error: errorMessage,
      }),
      {
        status: error.message === 'AbortError' ? 408 : 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}