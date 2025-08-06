# 🚀 Hướng dẫn Deploy lên Vercel

## ✅ Đã sửa lỗi

Đã sửa file `vercel.json` từ:
```json
{
    "functions": {
        "app/api/**/*": {
            "maxDuration": 60
        }
    }
}
```

Thành:
```json
{
    "functions": {
        "src/app/api/**/*": {
            "maxDuration": 60
        }
    }
}
```

## 🔧 Các bước deploy

### 1. Push code lên GitHub
```bash
git add .
git commit -m "Fix vercel.json path for API routes"
git push
```

### 2. Cấu hình Environment Variables trên Vercel

1. **Truy cập Vercel Dashboard**: https://vercel.com/dashboard
2. **Chọn project** của bạn
3. **Vào Settings > Environment Variables**
4. **Thêm biến môi trường**:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: `your_actual_gemini_api_key_here`
   - **Environment**: Production, Preview, Development (chọn tất cả)

### 3. Redeploy

1. **Vào Deployments tab**
2. **Click "Redeploy"** trên deployment mới nhất
3. **Hoặc push commit mới** để trigger auto-deploy

## 🧪 Test sau khi deploy

1. **Truy cập URL production**
2. **Mở chat interface**
3. **Gửi tin nhắn test**: "Xin chào!"
4. **Kiểm tra response** từ Gemini AI

## 🔍 Debug nếu vẫn lỗi

### Kiểm tra Vercel Function Logs:
1. Vào **Functions tab** trong Vercel dashboard
2. Click vào **API route** (`/api/chat`)
3. Xem **Invocations** và **Logs**

### Các lỗi thường gặp:

#### 1. API Key không được set
```
Error: API key not found
```
**Giải pháp**: Kiểm tra Environment Variables trên Vercel

#### 2. Timeout
```
Error: Function execution timed out
```
**Giải pháp**: Đã set `maxDuration: 60` trong vercel.json

#### 3. Model không tìm thấy
```
Error: models/gemini-2.5-flash is not found
```
**Giải pháp**: Gemini API key có thể chưa có quyền truy cập model mới

## 🎯 Kết quả mong đợi

Sau khi deploy thành công:
- ✅ Website hoạt động trên production URL
- ✅ Chat AI phản hồi bằng Gemini
- ✅ Không có lỗi timeout
- ✅ API routes được nhận diện đúng

## 📝 Lưu ý

1. **Gemini API key** phải được thêm vào Vercel Environment Variables
2. **Không commit API key** vào code
3. **File .env** chỉ dùng cho development local
4. **Vercel sẽ tự động build** khi có push mới

## 🆘 Nếu vẫn gặp vấn đề

1. Kiểm tra Vercel build logs
2. Kiểm tra Function logs
3. Test API endpoint trực tiếp: `https://your-domain.vercel.app/api/chat`
4. Đảm bảo Gemini API key hợp lệ
