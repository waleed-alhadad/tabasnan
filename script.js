document.addEventListener('DOMContentLoaded', function() {
    const sendBtn = document.getElementById('sendWhatsapp');
    
    if (sendBtn) {
        sendBtn.addEventListener('click', function() {
            const name = document.getElementById('patientName').value;
            const issue = document.getElementById('patientIssue').value;
            
            if (name.trim() === '') {
                alert('يرجى إدخال اسمك الكريم أولاً لتتمكن من الحجز.');
                return; 
            }

            const phoneNumber = '967736267464';
            const message = `مرحباً د. خالد،\nأرغب بحجز موعد.\nالاسم: ${name}\nوصف الحالة: ${issue}`;
            const encodedMessage = encodeURIComponent(message);
            
            // استخدام بروتوكول التطبيق المباشر بدلاً من رابط الويب
            const whatsappAppUrl = `whatsapp://send?phone=${phoneNumber}&text=${encodedMessage}`;
            
            // إجبار الهاتف على فتح تطبيق واتساب
            window.location.href = whatsappAppUrl;
        });
    }
});
