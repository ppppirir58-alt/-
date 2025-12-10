
// تبديل اللغة
function switchLang() {
    const html = document.documentElement;
    const isArabic = html.lang === "ar";

    if(isArabic){
        html.lang = "en";
        html.dir = "ltr";

        document.getElementById("title").innerText = "The Most Powerful AI Tools";
        document.getElementById("subtitle").innerText = "Grow your business with intelligent automation";
        document.getElementById("contactTitle").innerText = "Contact Form";
        document.getElementById("nameField").placeholder = "Your name";
        document.getElementById("emailField").placeholder = "Your email";
        document.getElementById("msgField").placeholder = "Your message";
        document.getElementById("sendBtn").innerText = "Send Message";
    } else {
        html.lang = "ar";
        html.dir = "rtl";

        document.getElementById("title").innerText = "أقوى أدوات الذكاء الاصطناعي";
        document.getElementById("subtitle").innerText = "طور عملك وحقق أرباحًا عالية بالذكاء الاصطناعي";
        document.getElementById("contactTitle").innerText = "نموذج التواصل";
        document.getElementById("nameField").placeholder = "اسمك";
        document.getElementById("emailField").placeholder = "بريدك الإلكتروني";
        document.getElementById("msgField").placeholder = "رسالتك";
        document.getElementById("sendBtn").innerText = "إرسال الرسالة";
    }
}

// حفظ الرسائل للوحة التحكم
function saveMessage() {
    let messages = JSON.parse(localStorage.getItem("messages")) || [];

    messages.push({
        name: document.getElementById("nameField").value,
        email: document.getElementById("emailField").value,
        message: document.getElementById("msgField").value,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("messages", JSON.stringify(messages));
}
