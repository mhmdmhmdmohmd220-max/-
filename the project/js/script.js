// ====== Modal التحكم ======
function openBookModal(title) {
    document.getElementById("bookModal").style.display = "block";
    document.getElementById("modalTitle").innerText = title;
}

function closeModal() {
    document.querySelectorAll(".modal").forEach(m => m.style.display = "none");
}

// ====== Toast Notification ======
function showToast(message) {
    let toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add("show"), 100);
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// ====== Validation ======
document.addEventListener("DOMContentLoaded", function () {
    // تسجيل الدخول
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            let user = loginForm.querySelector("input[type=text]").value.trim();
            let pass = loginForm.querySelector("input[type=password]").value.trim();

            if (user.length < 3 || pass.length < 4) {
                showToast("❌ تحقق من البيانات المدخلة");
            } else {
                showToast("✅ تسجيل الدخول ناجح");
            }
        });
    }

    // إنشاء حساب
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", function (e) {
            e.preventDefault();
            let user = signupForm.querySelector("input[type=text]").value.trim();
            let email = signupForm.querySelector("input[type=email]").value.trim();
            let pass = signupForm.querySelector("input[type=password]").value.trim();

            if (user.length < 3 || pass.length < 4 || !email.includes("@")) {
                showToast("❌ تحقق من بيانات التسجيل");
            } else {
                showToast("✅ تم إنشاء الحساب بنجاح");
            }
        });
    }

    // نموذج تواصل معنا مع Ajax وهمي
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            // Ajax وهمي (simulate)
            setTimeout(() => {
                document.getElementById("contactModal").style.display = "block";
            }, 500);
        });
    }
});
