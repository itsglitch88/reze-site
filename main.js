
let saturate = document.getElementById("saturate");
let contrast = document.getElementById("contrast");
let brightness = document.getElementById("brightness");
let sepia = document.getElementById("sepia");
let grayscale = document.getElementById("grayscale");
let blur = document.getElementById("blur");
let huerotate = document.getElementById("huerotate");

let upload = document.getElementById("upload");
let download = document.getElementById("download");
let img = document.getElementById("img");
let reset = document.querySelector("span");
let imgbox = document.querySelector(".img-box");

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// إخفاء العناصر عند فتح الموقع
window.onload = function () {
    download.style.display = "none";
    reset.style.display = "none";
    imgbox.style.display = "none";
};

// تطبيق الفلاتر
function applyFilters() {

    if (!img.complete || !img.naturalWidth) return;

    canvas.style.filter = `
        saturate(${saturate.value}%)
        contrast(${contrast.value}%)
        brightness(${brightness.value}%)
        sepia(${sepia.value}%)
        grayscale(${grayscale.value}%)
        blur(${blur.value}px)
        hue-rotate(${huerotate.value}deg)
    `;
}

// استقبال تغييرات أشرطة الفلاتر
let filters = document.querySelectorAll(
    "ul li input[type='range']"
);

filters.forEach(filter => {
    filter.addEventListener("input", applyFilters);
});

// إعادة القيم إلى الوضع الأصلي
function resetvalue() {

    saturate.value = 100;
    contrast.value = 100;
    brightness.value = 100;
    sepia.value = 0;
    grayscale.value = 0;
    blur.value = 0;
    huerotate.value = 0;

    applyFilters();
}

// رفع الصورة
upload.onchange = function () {

    if (!upload.files || !upload.files[0]) return;

    let file = new FileReader();

    file.onload = function () {

        img.onload = function () {

            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            imgbox.style.display = "block";
            download.style.display = "block";
            reset.style.display = "block";

            img.style.display = "none";

            resetvalue();
        };

        img.src = file.result;
    };

    file.readAsDataURL(upload.files[0]);
};

// إعادة ضبط الفلاتر
reset.onclick = resetvalue;

// تحميل الصورة بعد تطبيق الفلاتر
download.onclick = function (event) {

    event.preventDefault();

    const exportCanvas = document.createElement("canvas");

    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;

    const exportCtx = exportCanvas.getContext("2d");

    exportCtx.filter = `
        saturate(${saturate.value}%)
        contrast(${contrast.value}%)
        brightness(${brightness.value}%)
        sepia(${sepia.value}%)
        grayscale(${grayscale.value}%)
        blur(${blur.value}px)
        hue-rotate(${huerotate.value}deg)
    `;

    exportCtx.drawImage(
        img,
        0,
        0,
        exportCanvas.width,
        exportCanvas.height
    );

    download.href = exportCanvas.toDataURL("image/png");
    download.download = "edited-image.png";

    download.click();
};
