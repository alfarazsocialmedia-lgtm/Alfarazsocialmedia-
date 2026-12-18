
const translations = {
  en: {
    navAbout: "About",
    navPortfolio: "Portfolio",
    navBlog: "Blog",
    navGallery: "Gallery",
    navContact: "Contact",
    heroText: "Welcome to my digital world. Explore my work, discover new ideas and connect with me.",
    explore: "Explore my work",
    getInTouch: "Get in touch",
    aboutTitle: "Hello, I'm Alfaraz.",
    portfolioTitle: "My portfolio",
    blogTitle: "Latest from the blog",
    galleryTitle: "Image sharing",
    uploadImage: "Add an image",
    contactTitle: "Have an idea? Let's talk.",
    sendMessage: "Send message"
  },
  hi: {
    navAbout: "परिचय",
    navPortfolio: "पोर्टफोलियो",
    navBlog: "ब्लॉग",
    navGallery: "गैलरी",
    navContact: "संपर्क",
    heroText: "मेरी डिजिटल दुनिया में आपका स्वागत है। मेरा काम देखें और जुड़ें।",
    explore: "मेरा काम देखें",
    getInTouch: "संपर्क करें",
    aboutTitle: "नमस्ते, मैं अल्फराज़ हूँ।",
    portfolioTitle: "मेरा पोर्टफोलियो",
    blogTitle: "नया ब्लॉग",
    galleryTitle: "इमेज शेयरिंग",
    uploadImage: "तस्वीर जोड़ें",
    contactTitle: "कोई विचार है? बात करते हैं।",
    sendMessage: "संदेश भेजें"
  },
  ar: {
    navAbout: "نبذة",
    navPortfolio: "أعمالي",
    navBlog: "المدونة",
    navGallery: "المعرض",
    navContact: "اتصل بي",
    heroText: "مرحباً بكم في عالمي الرقمي.",
    explore: "اكتشف أعمالي",
    getInTouch: "تواصل معي",
    aboutTitle: "مرحباً، أنا الفراز.",
    portfolioTitle: "معرض أعمالي",
    blogTitle: "أحدث المقالات",
    galleryTitle: "مشاركة الصور",
    uploadImage: "أضف صورة",
    contactTitle: "لديك فكرة؟ لنتحدث.",
    sendMessage: "إرسال الرسالة"
  }
};

document.getElementById("year").textContent =
  new Date().getFullYear();

document.getElementById("menuToggle").onclick = () => {
  document.getElementById("nav").classList.toggle("open");
};

document.getElementById("language").onchange = e => {
  const lang = e.target.value;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = translations[lang][el.dataset.i18n];
    if (value) el.textContent = value;
  });
};

const gallery = document.getElementById("galleryGrid");

function renderGallery() {
  const images = JSON.parse(
    localStorage.getItem("asm_images") || "[]"
  );

  gallery.innerHTML = "";

  images.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Gallery image";
    gallery.appendChild(img);
  });

  if (!images.length) {
    gallery.innerHTML =
      '<div class="gallery-placeholder">Your images will appear here.</div>';
  }
}

renderGallery();

document.getElementById("imageInput").onchange = async e => {
  let images = JSON.parse(
    localStorage.getItem("asm_images") || "[]"
  );

  for (const file of e.target.files) {
    if (!file.type.startsWith("image/") || file.size > 900000) {
      alert("Choose an image smaller than 900 KB.");
      continue;
    }

    const data = await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });

    images.unshift(data);
  }

  localStorage.setItem(
    "asm_images",
    JSON.stringify(images.slice(0, 12))
  );

  renderGallery();
};

document.getElementById("contactForm").onsubmit = e => {
  e.preventDefault();

  const data = new FormData(e.target);

  const subject = encodeURIComponent(
    "Website enquiry from " + data.get("name")
  );

  const body = encodeURIComponent(
    "Name: " + data.get("name") +
    "\nEmail: " + data.get("email") +
    "\n\n" + data.get("message")
  );

  location.href =
    "mailto:YOUR_EMAIL@example.com?subject=" +
    subject + "&body=" + body;
};
