let count =0;

const likeButton = document.getElementById("like")
const likeCount = document.getElementById("count")
const totallikes = document.getElementById("totallikes")

likeButton.addEventListener("click", function(){
    count++;
    likeCount.textContent = count;
    totallikes.textContent = count;



})