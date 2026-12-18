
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

window.onload = function () {
    download.style.display = "none";
    reset.style.display = "none";
    imgbox.style.display = "none";
};


function applyFilters() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.filter = `
        saturate(${saturate.value}%)
        contrast(${contrast.value}%)
        brightness(${brightness.value}%)
        sepia(${sepia.value}%)
        grayscale(${grayscale.value}%)
        blur(${blur.value}px)
        hue-rotate(${huerotate.value}deg)
    `;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    ctx.filter = "none";
}


function resetvalue() {

    saturate.value = 100;
    contrast.value = 100;
    brightness.value = 100;
    sepia.value = 0;
    grayscale.value = 0;
    blur.value = 0;
    huerotate.value = 0;

    if (img.complete && img.naturalWidth > 0) {
        applyFilters();
    }
}


upload.onchange = function () {

    if (!upload.files || !upload.files[0]) return;

    let file = new FileReader();

    file.onload = function () {

        img.onload = function () {

            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;

            imgbox.style.display = "block";
            download.style.display = "block";
            reset.style.display = "block";

            resetvalue();

            img.style.display = "none";
        };

        img.src = file.result;
    };

    file.readAsDataURL(upload.files[0]);
};


let filters = document.querySelectorAll(
    "ul li input[type='range']"
);

filters.forEach(filter => {

    filter.addEventListener("input", applyFilters);

});

reset.onclick = resetvalue;


download.onclick = function () {

    download.href = canvas.toDataURL("image/png");

    download.download = "edited-image.png";
};
