function setupMenu() {
    const menuBtn = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    menuBtn.addEventListener("click", function() {
        mainNav.classList.toggle("is-open");
    });

    const navLinks = mainNav.querySelectorAll("a");
    navLinks.forEach(function(link) {
        link.addEventListener("click", function() {
            mainNav.classList.remove("is-open");
        });
    });
}

function setupTheme() {
    const themeBtn = document.getElementById("theme-toggle");
    const htmlTag = document.documentElement;

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        htmlTag.setAttribute("data-theme", "dark");
    }

    themeBtn.addEventListener("click", function() {
        const currentTheme = htmlTag.getAttribute("data-theme");

        if (currentTheme === "dark") {
            htmlTag.setAttribute("data-theme", "light");
            localStorage.setItem("theme", "light");
        } else {
            htmlTag.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
        }
    });

}

function setupFilter() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterBtns.forEach(function(btn) {
        btn.addEventListener("click", function() {
            filterBtns.forEach(function(item) {
                item.classList.remove("active");
            });
            btn.classList.add("active");

            const selectedCategory = btn.textContent.trim();
            projectCards.forEach(function (card) {
                const cardCategory = card.querySelector(".project-category").textContent.trim();

                if (selectedCategory === "Tất cả" || cardCategory === selectedCategory) {
                    card.style.display = "flex";
                }
                else {
                    card.style.display = "none";
                }

            });

        });

    });

}

function setupForm() {
    const form = document.querySelector(".contact-form");
    const fullName = document.getElementById("full-name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const subjectError = document.getElementById("subject-error");
    const messageError = document.getElementById("message-error");
    const formStatus = document.getElementById("form-status");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let isValid = true;
        nameError.textContent = "";
        emailError.textContent = "";
        subjectError.textContent = "";
        messageError.textContent = "";
        formStatus.textContent = "";

        if (fullName.value.trim() === "") {
            nameError.textContent = "Vui lòng nhập họ tên.";
            isValid = false;
        }
        else {
            nameError.textContent = "";
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === "") {
            emailError.textContent = "Vui lòng nhập email.";
            isValid = false;
        } else if (!emailPattern.test(email.value.trim())) {
            emailError.textContent = "Email không đúng định dạng.";
            isValid = false;
        } else {
            emailError.textContent = "";
        }

        if (subject.value.trim().length < 5) {
            subjectError.textContent = "Chủ đề phải có ít nhất 5 ký tự.";
            isValid = false;
        } else {
            subjectError.textContent = "";
        }

        if (message.value.trim().length < 20) {
            messageError.textContent = "Nội dung phải có ít nhất 20 ký tự.";
            isValid = false;
        } else {
            messageError.textContent = "";
        }

        if (isValid) {
            formStatus.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
            form.reset();
        }
    });
}

function setupBackToTop() {
    const backToTopBtn = document.getElementById("back-to-top");

    backToTopBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}






setupMenu();
setupTheme();
setupFilter();
setupForm();
setupBackToTop();