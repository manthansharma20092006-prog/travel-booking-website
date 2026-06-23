const API = 'http://localhost:3000';
 
// ========== CHECK LOGIN STATUS ==========
function getUser() {
    return JSON.parse(localStorage.getItem('user'));
}
 
function updateNavUser() {
    const user = getUser();
    const loginBtn = document.getElementById('loginBtn');
    const userInfo = document.getElementById('userInfo');
 
    if (user) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (userInfo) {
            userInfo.style.display = 'inline-block';
            userInfo.innerHTML = `👤 ${user.name} | <a href="#" onclick="logout()" style="color:#ffd700">Logout</a>`;
        }
    } else {
        if (loginBtn) loginBtn.style.display = 'inline-block';
        if (userInfo) userInfo.style.display = 'none';
    }
}
 
// ========== LOGOUT ==========
function logout() {
    localStorage.removeItem('user');
    updateNavUser();
    alert('Logged out!');
}
 
// ========== SMOOTH SCROLLING ==========
document.querySelectorAll("nav a[href^='#']").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute("href"));
        if (target) target.scrollIntoView({ behavior: "smooth" });
    });
});
 
// ========== NAVBAR ACTIVE HIGHLIGHT ==========
const navLinks = document.querySelectorAll("nav a");
 
function highlightNav() {
    let scrollPos = window.scrollY + 200;
    document.querySelectorAll("section").forEach(sec => {
        if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
            navLinks.forEach(a => a.classList.remove("active"));
            const id = sec.getAttribute("id");
            const activeLink = document.querySelector(`nav a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add("active");
        }
    });
}
 
window.addEventListener("scroll", highlightNav);
 
// ========== CONTACT FORM ==========
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();
 
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const msg = document.getElementById("contactMsg").value.trim();
 
        if (!name || !email || !msg) {
            alert("⚠️ Please fill all fields!");
            return;
        }
 
        try {
            await fetch(`${API}/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message: msg })
            });
        } catch (e) {}
 
        contactForm.style.display = "none";
        document.getElementById("successMsg").style.display = "block";
    });
}
 
// ========== LOGIN MODAL ==========
function openLoginModal() {
    document.getElementById('loginModal').style.display = 'flex';
    showTab('login');
}
 
function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}
 
function showTab(tab) {
    document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('signupForm').style.display = tab === 'signup' ? 'block' : 'none';
    document.getElementById('tabLogin').classList.toggle('active-tab', tab === 'login');
    document.getElementById('tabSignup').classList.toggle('active-tab', tab === 'signup');
}
 
// ========== SIGNUP ==========
async function doSignup() {
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value.trim();
 
    if (!name || !email || !password) {
        alert('⚠️ Please fill all fields!');
        return;
    }
 
    const res = await fetch(`${API}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
    });
 
    const data = await res.json();
    alert(data.message);
    if (data.success) showTab('login');
}
 
// ========== LOGIN ==========
async function doLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
 
    if (!email || !password) {
        alert('⚠️ Please fill all fields!');
        return;
    }
 
    const res = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
 
    const data = await res.json();
    if (data.success) {
        localStorage.setItem('user', JSON.stringify(data.user));
        closeLoginModal();
        updateNavUser();
        alert(`Welcome back, ${data.user.name}! 🎉`);
    } else {
        alert(data.message);
    }
}
 
// ========== INIT ==========
updateNavUser();