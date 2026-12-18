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


// إخفاء العناصر عند بداية التشغيل
window.onload = function () {
    download.style.display = "none";
    reset.style.display = "none";
    imgbox.style.display = "none";
};

function getFilter() {
    return `
        saturate(${saturate.value}%)
        contrast(${contrast.value}%)
        brightness(${brightness.value}%)
        sepia(${sepia.value}%)
        grayscale(${grayscale.value})
        blur(${blur.value}px)
        hue-rotate(${huerotate.value}deg)
    `;
}
// تطبيق الفلاتر مع دعم Safari
function applyFilters() {

    let filterValue = getFilter();

    canvas.style.filter = filterValue;
    canvas.style.webkitFilter = filterValue;

    canvas.style.setProperty("-webkit-filter", filterValue);
}

// استقبال تغييرات الأشرطة
let filters = [
    saturate,
    contrast,
    brightness,
    sepia,
    grayscale,
    blur,
    huerotate
];

filters.forEach(filter => {
    filter.addEventListener("input", applyFilters);
    filter.addEventListener("change", applyFilters);
});

// إعادة ضبط القيم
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

            ctx.drawImage(
                img,
                0,
                0,
                canvas.width,
                canvas.height
            );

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

// زر إعادة الضبط
reset.onclick = resetvalue;

// تحميل الصورة مع الفلاتر
download.onclick = async function (event) {

    event.preventDefault();

    if (!img.complete || !img.naturalWidth) {
        alert("Please upload an image first!");
        return;
    }

    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = img.naturalWidth;
    exportCanvas.height = img.naturalHeight;

    const exportCtx = exportCanvas.getContext("2d");

    const filterValue = getFilter().replace(/\s+/g, " ").trim();

    exportCtx.save();
    exportCtx.filter = filterValue;
    exportCtx.drawImage(
        img,
        0,
        0,
        exportCanvas.width,
        exportCanvas.height
    );
    exportCtx.restore();

    exportCanvas.toBlob(async function (blob) {

        if (!blob) {
            alert("Image creation failed!");
            return;
        }

        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
            (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

        const file = new File(
            [blob],
            "edited-image.png",
            { type: "image/png" }
        );

        // على الآيفون/الآيباد فقط: مشاركة، وعلى الحاسبة: تنزيل مباشر
        if (isIOS && navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
                await navigator.share({
                    files: [file],
                    title: "Edited Image"
                });
                return;
            } catch (error) {
                if (error.name === "AbortError") return;
            }
        }

        const url = URL.createObjectURL(blob);

        if (isIOS) {
            const newTab = window.open(url, "_blank");
            if (!newTab) {
                alert("Please allow pop-ups in Safari.");
            }
        } else {
            const a = document.createElement("a");
            a.href = url;
            a.download = "edited-image.png";
            document.body.appendChild(a);
            a.click();
            a.remove();
        }

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 60000);

    }, "image/png");

};