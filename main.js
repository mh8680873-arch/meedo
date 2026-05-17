// Smart WhatsApp Form Handler
document.getElementById('smartWhatsappForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // جمع البيانات
    const name = document.getElementById('clientName').value;
    const phone = document.getElementById('clientPhone').value.replace(/[^0-9+]/g, '');
    const service = document.getElementById('serviceType').value;
    const details = document.getElementById('projectDetails').value;
    const budget = document.getElementById('budget').value || 'غير محدد';
    
    // خدمات بالعربي
    const serviceNames = {
        'website': '🌐 موقع إلكتروني',
        'game': '🎮 لعبة ويب',
        'app': '📱 تطبيق ويب',
        'design': '🎨 تصميم جرافيك',
        'other': '❓ مشروع آخر'
    };
    
    // رسالة مفصلة لك
    const detailedMessage = `🚀 *طلب مشروع جديد من موقع M&M* 🚀

📅 *التاريخ:* ${new Date().toLocaleString('ar-EG')}

👤 *اسم العميل:* ${name}
📱 *رقم الواتساب:* wa.me/${phone}
🎯 *نوع المشروع:* ${serviceNames[service]}

💼 *تفاصيل المشروع:*
${details}

💰 *الميزانية:* ${budget} جنيه

🎁 *ملاحظة:* العميل مؤهل لخصم 50% لأول 10 أيام!

👉 *اتصل به الآن:* https://wa.me/${phone}`;

    // رابط الواتساب لرقمك (01276360777)
    const whatsappUrl = `https://wa.me/201276360777?text=${encodeURIComponent(detailedMessage)}`;
    
    // 1. إظهار رسالة النجاح
    document.getElementById('successMessage').style.display = 'block';
    document.getElementById('smartWhatsappForm').style.display = 'none';
    
    // 2. فتح الواتساب تلقائياً
    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
    }, 1000);
});

// باقي JavaScript السابق (القائمة + التمرير)...