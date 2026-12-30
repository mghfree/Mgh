
const url = "https://script.google.com/macros/s/AKfycbxXgXUYmwyC6NPU2ysKrXHBGWjmrgIdcMhTpZSves7sPoC-yePKz-yNIeVpyryy6BzrhQ/exec";

fetch(url, {
  method: "POST",
  mode: "no-cors", // يمنع خطأ CORS عند الإرسال من متصفح خارجي
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    name: "الاسم هنا",
    value: "البيانات هنا"
  })
})
.then(() => {
  console.log("تم إرسال الطلب بنجاح");
})
.catch((error) => {
  console.error("حدث خطأ:", error);
});
