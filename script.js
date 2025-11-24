let likeCount = document.querySelector(".likes-Count");
let likeButton = document.querySelector(".ri-heart-line");
let fillheart = document.querySelector(".ri-heart-fill");
let love = document.querySelector("#love");
let img = document.querySelector(".image-section");

count = 99;
isLike = false;

function toggleLike() {
    isLike = !isLike;

    if (isLike) {
        count++;
        // console.log("like");

        likeButton.style.display = "none";
        fillheart.style.display = "unset";

        likeCount.innerHTML = count + " likes";
    } else {
        count--;
        // console.log("Not Liked");

        fillheart.style.display = "none";
        likeButton.style.display = "unset";

        likeCount.innerHTML = count + " likes";
    }

        
    if (isLike) {

        love.style.opacity = 1;
        love.style.transform = "translate(-50%,-50%) scale(2) rotate(0deg)";

        setTimeout(function () {
            love.style.transform = "translate(-50%,-250%) scale(1) rotate(60deg)";
        }, 800);
        setTimeout(function () {
            love.style.opacity = 0;
        }, 1000);
        setTimeout(function () {
            love.style.transform = "translate(-50%,-50%) scale(0) rotate(-60deg)";
        }, 1200);
    }
}


fillheart.addEventListener("click", toggleLike);
likeButton.addEventListener("click", () => {
    toggleLike();
});

img.addEventListener("dblclick", () => {
    toggleLike();
});
