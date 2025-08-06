# Hướng dẫn cấu hình Google Gemini AI

## Tổng quan
Dự án này đã được cập nhật để sử dụng Google Gemini AI thay vì OpenAI. Gemini cung cấp khả năng xử lý ngôn ngữ tự nhiên mạnh mẽ với chi phí thấp hơn.

## Các thay đổi chính

### 1. API thay đổi
- **Trước**: OpenAI GPT-3.5-turbo + DALL-E 3
- **Sau**: Google Gemini Pro (chỉ text, không hỗ trợ tạo ảnh)

### 2. Dependencies
- **Đã loại bỏ**: `openai` package
- **Đã thêm**: `@google/generative-ai` package

### 3. Environment Variables
- **Trước**: `OPENAI_API_KEY`
- **Sau**: `GEMINI_API_KEY`

## Cách lấy Gemini API Key

1. Truy cập [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Đăng nhập bằng tài khoản Google
3. Tạo API key mới
4. Copy API key và thêm vào file `.env`

## Cấu hình

### 1. Cập nhật file .env
```bash
# Google Gemini API Key
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 2. Cài đặt dependencies
```bash
npm install
```

### 3. Chạy ứng dụng
```bash
npm run dev
```

## Tính năng hiện tại

### ✅ Đã hỗ trợ
- Chat text với Gemini Pro
- Giao diện chat responsive
- Timeout handling
- Error handling

### ❌ Chưa hỗ trợ
- Tạo ảnh (DALL-E 3 đã bị loại bỏ)
- Phân tích ảnh (có thể thêm với Gemini Pro Vision)

## Lưu ý quan trọng

1. **Giới hạn API**: Gemini có giới hạn request khác với OpenAI
2. **Chi phí**: Gemini thường rẻ hơn OpenAI đáng kể
3. **Tính năng**: Gemini Pro chỉ hỗ trợ text, không tạo ảnh
4. **Ngôn ngữ**: Gemini hỗ trợ tiếng Việt tốt

## Troubleshooting

### Lỗi API Key
```
Error: API key not found
```
**Giải pháp**: Kiểm tra file `.env` và đảm bảo `GEMINI_API_KEY` được cấu hình đúng.

### Lỗi Network
```
Error: Failed to get response from Gemini AI
```
**Giải pháp**: Kiểm tra kết nối internet và API key có hợp lệ không.

### Lỗi Timeout
```
Error: Request took too long
```
**Giải pháp**: Thử lại request, có thể server Gemini đang bận.

## Phát triển tương lai

### Có thể thêm:
1. **Gemini Pro Vision**: Phân tích ảnh
2. **Streaming responses**: Hiển thị response theo thời gian thực
3. **Context memory**: Nhớ cuộc hội thoại trước đó
4. **Multi-modal**: Kết hợp text và ảnh

### Cách thêm Gemini Pro Vision:
```javascript
// Trong route.js
const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });
```

## Liên hệ hỗ trợ

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra console log
2. Xem file error log
3. Tạo issue trên GitHub repository
