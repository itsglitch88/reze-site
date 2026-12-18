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
let reset=document.querySelector("span");
let imgbox=document.querySelector(".img-box");
const canvas=document.getElementById("canvas");
const ctx=canvas.getContext("2d");/*الاداة الي راح ترسملي الصورة الي اريد احفظها بالكانفاس علمور اطبعها  */


function resetvalue(){
ctx.filter ='none';
saturate.value='100';
contrast.value='100';
brightness.value='100';
sepia.value='0';
grayscale.value='0';
blur.value='0';
huerotate.value='0';
if (img.complete && img.naturalWidth > 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }/*تخلي الرسمة تتصفر من جديد  */
}



window.onload=function() {
    download.style.display = "none";
    reset.style.display = "none";
    imgbox.style.display = "none";
}
upload.onchange =function(){
    resetvalue();
download.style.display = "block";
    reset.style.display = "block";
    imgbox.style.display = "block";
    let file = new FileReader();
    file.readAsDataURL(upload.files[0]);/* اي قايل ينقري راح يحطه بهاي المصفوفة*/
    file.onload=function(){
    img.src = file.result;}/*حملت الصورة وحفظتها لكن ما انعرضت  */
    
    
    /*بعد ما حملت الصورة راح ارسمها  */
    img.onload =function(){
        canvas.width=img.width;
        canvas.height=img.height;
        ctx.drawImage(img,0,0,canvas.width,canvas.height);/*امر رسم صورة بابعاد اكس وواي 0 و عرض وطول الكانفاس الي هو نفسه عرض وطول الصورة  */
  /*بعد ما رسمت الصورة الصورة انعرضت تلقائيا لان اني اصلا حاطة كانفاس بالهيكل لذلك مباشرتا ظهر بالموقع النتيجة مالته */
        img.style.display="none";
    }


}
let filters =document.querySelectorAll("ul li input");/*راح يمسك اي عنصر ادخال داخل القائمة  */
filters.forEach(filter=>{
filter.addEventListener("input",function(){
ctx.filter=`
    saturate(${saturate.value}%)
    contrast(${contrast.value}%)
    brightness(${brightness.value}%)
    sepia(${sepia.value}%)
    grayscale(${grayscale.value})
    blur(${blur.value}px)
    hue-rotate(${huerotate.value}deg)
    `;
    ctx.drawImage(img,0,0,canvas.width,canvas.height);
});

});/*بهذه الدالة كلت ان الفلتر هو يمثل كل عنصر داخل مجموعة الفلاتر هذه */
download.onclick=function(){
    download.href=canvas.toDataURL();
}

