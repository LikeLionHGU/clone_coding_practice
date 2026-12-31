// 1. HTML 요소 가져오기
const likeButton = document.getElementById('like-btn');
const likeCount = document.getElementById('like-count');
const totalLikes = document.querySelector('.heart');

// 2. 시작 숫자와 좋아요 상태 저장
let count = Number(likeCount.textContent);
let total = Number(totalLikes.textContent);
let isLiked = false; // 처음에는 안 눌린 상태

// 3. 버튼 클릭 시 토글 (누름 ↔ 취소)
likeButton.addEventListener('click', () => {
    if (isLiked) {
        // 이미 눌린 상태라면 취소 (1 감소)
        count -= 1;
        total -= 1;
        isLiked = false;
    } else {
        // 안 눌린 상태라면 좋아요 (1 증가)
        count += 1;
        total += 1;
        isLiked = true;
    }

    // 바뀐 숫자를 화면에 반영
    likeCount.textContent = count;
    totalLikes.textContent = total;
});