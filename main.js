let burgerIcon = document.getElementById("burger-icon");
let navigation = document.getElementById("nav");
burgerIcon.onclick = function () {
    navigation.classList.toggle("active");
};

document.querySelectorAll("img").forEach(img => {
    if (!img.alt) {
        let fileName = img.src.split("/").pop();
        let altText = fileName.split(".")[0];
        img.alt = altText;
    }
});