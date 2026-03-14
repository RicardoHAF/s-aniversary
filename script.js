document.addEventListener("DOMContentLoaded", () => {

const message = document.querySelector(".message");

message.style.opacity = 0;
message.style.transform = "translateY(30px)";

setTimeout(() => {
    message.style.transition = "1.5s";
    message.style.opacity = 1;
    message.style.transform = "translateY(0)";
}, 500);

});