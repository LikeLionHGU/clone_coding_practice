
let count = 0;

const likeButton = document.getElementById("like-button");
const likeCount = document.getElementById("like-count");
const totalLikes = document.getElementById("total-likes");

likeButton.addEventListener("click", function () {
    count++;

    likeCount.textContent = count;
    totalLikes.textContent = count;
});
