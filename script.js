// document.addEventListener('DOMContentLoaded', function() {
    
//     // --- 1. Headerdagi menyu toggle funksiyasi ---
//     const menuToggle = document.querySelector('.menu-toggle');
//     const navLinks = document.querySelector('.nav-links');

//     menuToggle.addEventListener('click', function() {
//         navLinks.classList.toggle('active');
//         // Ikonkani o'zgartirish (burger <-> x)
//         const icon = menuToggle.querySelector('i');
//         if (navLinks.classList.contains('active')) {
//             icon.classList.remove('fa-bars');
//             icon.classList.add('fa-times');
//         } else {
//             icon.classList.remove('fa-times');
//             icon.classList.add('fa-bars');
//         }
//     });

//     // Navigatsiya linklaridan birini bosganda menyuni yopish (mobil uchun)
//     document.querySelectorAll('.nav-links a').forEach(link => {
//         link.addEventListener('click', function() {
//             if (navLinks.classList.contains('active')) {
//                 navLinks.classList.remove('active');
//                 menuToggle.querySelector('i').classList.remove('fa-times');
//                 menuToggle.querySelector('i').classList.add('fa-bars');
//             }
//         });
//     });


//     // --- 2. Footer'dagi yilni avtomatik yangilash ---
//     const currentYearSpan = document.getElementById('currentYear');
//     currentYearSpan.textContent = new Date().getFullYear();


//     // --- 3. Aloqa formasini simulyatsiya qilish ---
//     const contactForm = document.getElementById('contactForm');
//     const formMessage = document.getElementById('formMessage');

//     contactForm.addEventListener('submit', function(e) {
//         e.preventDefault(); // Formani yuborishni to'xtatish

//         // Ma'lumotlarni olish (bu yerda serverga yuborish amalga oshirilmaydi, faqat simulyatsiya)
//         const name = document.getElementById('name').value;
//         const email = document.getElementById('email').value;
//         const message = document.getElementById('message').value;

//         // Simulyatsiya natijasi
//         // Real loyihada bu yerda Fetch API yoki XMLHttpRequest orqali serverga ma'lumot yuboriladi
        
//         formMessage.style.display = 'block';
        
//         if (name && email && message) {
//             formMessage.textContent = `Rahmat, ${name}! Xabaringiz muvaffaqiyatli qabul qilindi. Tez orada siz bilan bog'lanamiz.`;
//             formMessage.style.backgroundColor = '#d4edda'; // Yashil fon
//             formMessage.style.color = '#155724'; // To'q yashil matn
            
//             // Formani tozalash
//             contactForm.reset();
//         } else {
//             formMessage.textContent = 'Iltimos, barcha maydonlarni to\'ldiring.';
//             formMessage.style.backgroundColor = '#f8d7da'; // Qizil fon
//             formMessage.style.color = '#721c24'; // To'q qizil matn
//         }

//         // Xabarni 5 soniyadan keyin yo'qotish
//         setTimeout(() => {
//             formMessage.style.display = 'none';
//         }, 5000);
//     });
// });
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. **Responsiv Menyu Funksiyasi**
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a'); // Menyuni yopish uchun

    // Menyu tugmasini bosganda ishlaydigan funksiya
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Ikonkani o'zgartirish (burger <-> x)
        const icon = menuToggle.querySelector('i');
        const isActive = navLinks.classList.contains('active');
        icon.classList.toggle('fa-bars', !isActive);
        icon.classList.toggle('fa-times', isActive);
    });

    // Menyu elementini bosganda menyuni yopish (mobil ko'rinishda)
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').classList.remove('fa-times');
            menuToggle.querySelector('i').classList.add('fa-bars');
        });
    });


    // 2. **Footer'dagi Yilni Yangilash**
    const currentYearSpan = document.getElementById('currentYear');
    currentYearSpan.textContent = new Date().getFullYear();


    // 3. **Aloqa Formasi Simulyatsiyasi**
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Standart yuborishni to'xtatish

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        
        // Oddiy tekshiruv (barcha maydonlar to'ldirilganmi)
        if (name && email && document.getElementById('message').value) {
            
            // Muvaffaqiyatli xabar ko'rsatish
            formMessage.textContent = `Rahmat, ${name}! Xabaringiz qabul qilindi.`;
            formMessage.style.backgroundColor = '#d4edda'; 
            formMessage.style.color = '#155724'; 
            formMessage.style.display = 'block';

            // Formani tozalash
            contactForm.reset();
        } else {
            // Xatolik xabari
            formMessage.textContent = 'Iltimos, barcha maydonlarni to\'ldiring.';
            formMessage.style.backgroundColor = '#f8d7da'; 
            formMessage.style.color = '#721c24'; 
            formMessage.style.display = 'block';
        }

        // 5 soniyadan keyin xabarni yo'qotish
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });
});