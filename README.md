# Google Apps Script Form (GitHub Pages)

صفحة ويب لإرسال وتسجيل البيانات مباشرة إلى **Google Apps Script** دون مغادرة الصفحة.

## بيانات الربط (Endpoint)
- **URL:** `https://script.google.com/macros/s/AKfycbxXgXUYmwyC6NPU2ysKrXHBGWjmrgIdcMhTpZSves7sPoC-yePKz-yNIeVpyryy6BzrhQ/exec`
- **Method:** `POST`
- **Mode:** `no-cors`
- **Content-Type:** `application/json`

## هيكل البيانات المرسلة (JSON Payload)
```json
{
  "name": "الاسم",
  "phone": "رقم الهاتف",
  "message": "الرسالة",
  "date": "2026-12-30T10:00:00.000Z"
}
