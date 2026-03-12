let likeCount = 0;
//let liked = false;

// Select elements
const heartBtn = document.querySelectorAll(".bi bi-heart");
const likeCountEl = document.querySelectorAll("#likeCount");

// Like button click
function toggleLike(heartBtn) {
  //const likeCountEl = heartBtn.nextElementSibling; // the span next to heart
  let likeCount = parseInt(likeCountEl.innerText);

  if (heartBtn.style.color === "red") {
    // Already liked → unlike
    likeCount--;
    heartBtn.style.color = "black";
  } else {
    // Not liked yet → like
    likeCount++;
    heartBtn.style.color = "red";
  }

  likeCountEl.innerText = likeCount; // update count
}

