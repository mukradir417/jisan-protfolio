// --- Scroll Progress Bar ---
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.getElementById("progress-bar").style.width = scrolled + "%";
    
    // Show Scroll Top Button
    const scrollTopBtn = document.querySelector('.scroll-top');
    if (winScroll > 500) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
};

// --- Mobile Menu ---
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if(menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// --- Typing Effect ---
const typingText = document.querySelector('.typing-text');
const words = ["Secure Apps", "Robust Systems", "Creative Solutions", "Scalable Code"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    if(typingText) {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(type, 2000); 
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500); 
        } else {
            setTimeout(type, isDeleting ? 100 : 200); 
        }
    }
}
document.addEventListener('DOMContentLoaded', type);

// --- EmailJS Setup (ACCURATE CODE) ---

// 1. Service ID (চেক করুন আপনার EmailJS ড্যাশবোর্ডে)
// সাধারণত এটি "service_gmail" বা "service_xxxx" হয়। 
// যদি আপনার কাস্টম নাম না থাকে, তবে "service_gmail" কাজ করার কথা (যদি আপনি জিমেইল কানেক্ট করে থাকেন)।
const serviceID = "service_uenzhbr"; 

// 2. Template ID (আপনি যেটা দিয়েছেন)
const templateID = "template_3psa36a"; 

const contactForm = document.getElementById('contact-form');
const statusMsg = document.getElementById('status-msg');
const submitBtn = document.querySelector('.cmd-btn');
const btnText = document.querySelector('.btn-text');

if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); 

        // Animation Start
        btnText.innerText = "SENDING... [wait]";
        submitBtn.style.opacity = "0.7";
        submitBtn.disabled = true;

        // Send Mail
        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                // Success
                btnText.innerText = "SUCCESS!";
                statusMsg.innerHTML = '<span class="prompt">guest@jisan:~$</span> <span class="success">200 OK: Message Delivered Successfully.</span>';
                submitBtn.style.borderColor = "#27c93f";
                submitBtn.style.color = "#27c93f";
                
                contactForm.reset();
                
                setTimeout(() => {
                    btnText.innerText = "RUN SCRIPT";
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = "1";
                    submitBtn.style.borderColor = "#00ff00";
                    submitBtn.style.color = "#00ff00";
                    statusMsg.innerHTML = "";
                }, 5000);
            }, (err) => {
                // Error (Console a error dekhanor jonno)
                btnText.innerText = "FAILED!";
                submitBtn.disabled = false;
                statusMsg.innerHTML = '<span class="prompt">guest@jisan:~$</span> <span class="error">Error 403: Check Service ID in script.js</span>';
                console.error("EmailJS Error:", err);
            });
    });
}