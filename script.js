(() => {
  const html = document.documentElement;
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const themeToggle = document.getElementById("themeToggle");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const logoHome = document.getElementById("logoHome");

  /* 1) حفظ وتبديل المظهر (الداكن افتراضياً لإبراز الشعار) */
  const savedTheme = localStorage.getItem("merghad-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  }

  themeToggle.addEventListener("click", () => {
    const nextTheme = html.getAttribute("data-theme") === "light" ? "dark" : "light";
    html.setAttribute("data-theme", nextTheme);
    localStorage.setItem("merghad-theme", nextTheme);
  });

  /* 2) الشعار يعيد المستخدم إلى الرئيسية (Home) */
  logoHome.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    closeMenu();
    history.replaceState(null, "", "#home");
  });

  /* 3) قائمة الجوال */
  const closeMenu = () => {
    navLinks.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target) && navLinks.classList.contains("is-open")) {
      closeMenu();
    }
  });

  /* 4) تحديث شريط التمرير، ظل القائمة، القسم النشط، وزر العودة للأعلى */
  const handleScroll = () => {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const percent = Math.min((scrollY / maxScroll) * 100, 100);

    scrollProgress.style.width = `${percent}%`;
    navbar.classList.toggle("is-scrolled", scrollY > 14);
    backToTop.classList.toggle("is-visible", scrollY > 420);

    const probe = scrollY + 150;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      if (probe >= top && probe < top + height) {
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* 5) تبديل تبويبات نافذة الكود التفاعلية */
  const codeTabs = document.querySelectorAll(".code-tab");
  const codePanels = document.querySelectorAll(".code-panel");

  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      codeTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      codePanels.forEach((panel) => {
        const active = panel.dataset.panel === target;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
    });
  });

  /* 6) حركات الظهور عند التمرير */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* 7) عدادات الإحصائيات في القسم التقديمي */
  const counters = document.querySelectorAll(".metric-item strong[data-target]");
  const animateCounter = (el) => {
    const target = Number(el.dataset.target);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  counters.forEach(animateCounter);

  /* 8) تصفية التقنيات */
  const filterButtons = document.querySelectorAll("[data-stack-filter]");
  const stackItems = document.querySelectorAll(".stack-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.stackFilter;
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      stackItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* 9) نافذة تفاصيل المشاريع (Modal) */
  const projectData = {
    tasks: {
      category: "تطبيق ويب متكامل",
      title: "منصة إدارة المهام والفرق",
      desc: "منصة عمل تعاونية تتيح للفرق إنشاء المشاريع، توزيع المهام حسب الأولوية، ومتابعة حالة الإنجاز بواجهة عربية مرنة وسريعة.",
      features: [
        "نظام صلاحيات متعدد الأدوار (مدير، مطور، مشاهد).",
        "لوحة مهام تفاعلية مع تصفية فورية حسب الحالة والتاريخ.",
        "واجهة برمجية REST API موثّقة وقاعدة بيانات PostgreSQL منظمة."
      ],
      tags: ["JavaScript", "Node.js", "PostgreSQL", "REST API"],
      service: "تطوير مواقع الويب والواجهات"
    },
    store: {
      category: "لوحة تحكم وتحليلات",
      title: "لوحة إدارة متجر إلكتروني",
      desc: "لوحة تحكم شاملة تمنح أصحاب المتاجر رؤية دقيقة للمبيعات والطلبات والمخزون مع إمكانية تحديث المنتجات بسهولة.",
      features: [
        "رسوم بيانية واضحة لمؤشرات الأداء والإيرادات الشهرية.",
        "بحث فوري وتصفية ذكية للطلبات وحالات الشحن.",
        "تصميم متجاوب بالكامل للعمل بسلاسة من الهاتف والحاسوب."
      ],
      tags: ["React", "REST API", "Charts", "Responsive"],
      service: "لوحات التحكم والمتاجر المخصصة"
    },
    edu: {
      category: "واجهة برمجية وموقع",
      title: "بوابة تعليمية تفاعلية",
      desc: "موقع تعليمي يعرض الدورات التدريبية ومسارات التعلم مع نظام تسجيل آمن وتتبع تقدم الطلاب.",
      features: [
        "مصادقة آمنة وحماية جلسات المستخدمين.",
        "بنية API عالية الأداء بزمن استجابة منخفض.",
        "واجهة عربية RTL مريحة للقراءة والتنقل."
      ],
      tags: ["HTML/CSS", "Python", "MongoDB", "Auth"],
      service: "الأنظمة الخلفية وواجهات API"
    }
  };

  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalTags = document.getElementById("modalTags");
  const modalOrderBtn = document.getElementById("modalOrderBtn");

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  const serviceSelect = document.getElementById("service");
  const fullNameInput = document.getElementById("fullName");
  const contactSection = document.getElementById("contact");
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  const selectServiceAndScroll = (serviceName) => {
    if (serviceSelect && serviceName) {
      serviceSelect.value = serviceName;
    }
    if (contactForm.hidden) {
      contactForm.hidden = false;
      formSuccess.hidden = true;
    }
    contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => fullNameInput?.focus({ preventScroll: true }), 550);
  };

  document.querySelectorAll(".project-open-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = projectData[btn.dataset.project];
      if (!info) return;

      modalCategory.textContent = info.category;
      modalTitle.textContent = info.title;
      modalDesc.textContent = info.desc;
      modalFeatures.innerHTML = info.features.map((f) => `<li>${f}</li>`).join("");
      modalTags.innerHTML = info.tags.map((t) => `<span>${t}</span>`).join("");
      modalOrderBtn.onclick = (event) => {
        event.preventDefault();
        closeModal();
        selectServiceAndScroll(info.service);
      };

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      modalClose.focus();
    });
  });

  modalClose.addEventListener("click", closeModal);
  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  /* 10) اختيار الخدمة تلقائياً من بطاقات الخدمات */
  document.querySelectorAll("[data-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectServiceAndScroll(btn.dataset.service);
    });
  });

  /* 11) التحقق من نموذج التواصل وإرساله */
  const submitBtn = document.getElementById("submitBtn");
  const btnText = submitBtn.querySelector(".btn__text");
  const formSuccessText = document.getElementById("formSuccessText");
  const resetFormBtn = document.getElementById("resetFormBtn");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const setFieldError = (input, errorId, msg) => {
    const errorEl = document.getElementById(errorId);
    input.classList.toggle("is-invalid", Boolean(msg));
    if (errorEl) errorEl.textContent = msg;
  };

  const validateForm = () => {
    let ok = true;
    if (fullNameInput.value.trim().length < 2) {
      setFieldError(fullNameInput, "fullNameError", "يرجى إدخال اسمك الكامل.");
      ok = false;
    } else {
      setFieldError(fullNameInput, "fullNameError", "");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      setFieldError(emailInput, "emailError", "يرجى إدخال بريد إلكتروني صحيح.");
      ok = false;
    } else {
      setFieldError(emailInput, "emailError", "");
    }

    if (messageInput.value.trim().length < 10) {
      setFieldError(messageInput, "messageError", "يرجى كتابة تفاصيل لا تقل عن 10 أحرف.");
      ok = false;
    } else {
      setFieldError(messageInput, "messageError", "");
    }

    return ok;
  };

  [
    [fullNameInput, "fullNameError"],
    [emailInput, "emailError"],
    [messageInput, "messageError"]
  ].forEach(([input, id]) => {
    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) {
        setFieldError(input, id, "");
      }
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    submitBtn.classList.add("is-loading");
    btnText.textContent = "جارٍ الإرسال...";

    const name = fullNameInput.value.trim();
    const chosen = serviceSelect.value;

    setTimeout(() => {
      submitBtn.classList.remove("is-loading");
      btnText.textContent = "إرسال الطلب";
      formSuccessText.textContent = chosen
        ? `شكراً يا ${name}! تم استلام طلبك بخصوص "${chosen}"، وسأعود إليك خلال أقل من 24 ساعة.`
        : `شكراً يا ${name}! تم استلام رسالتك بنجاح، وسأعود إليك خلال أقل من 24 ساعة.`;
      contactForm.hidden = true;
      formSuccess.hidden = false;
      contactForm.reset();
    }, 600);
  });

  resetFormBtn.addEventListener("click", () => {
    formSuccess.hidden = true;
    contactForm.hidden = false;
    fullNameInput.focus();
  });
})();
