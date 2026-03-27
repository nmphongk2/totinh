const gif = document.getElementById("gif");
const question = document.getElementById("question");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const sound1 = document.getElementById("bg-music1");
const sound2 = document.getElementById("bg-music2");
const sound3 = document.getElementById("bg-music3");
const sound4 = document.getElementById("bg-music4");

const content = [
  {
    gif: "https://i.pinimg.com/originals/a9/60/7a/a9607aa277e5588790bac686a9eb70f4.gif",
    message: "Bạn chắc chứ? 😢",
  },
  {
    gif: "../style/anhgif2.gif",
    message: "Thử nghĩ lại nha 🥺",
  },
  {
    gif: "https://i.pinimg.com/originals/62/17/f8/6217f8a2369e8e40d47033805ce39c99.gif",
    message: "Đừng mà, cho tớ cơ hội đi 💔",
  },
  {
    gif: "https://i.pinimg.com/originals/03/e5/40/03e540d27d262e44d1c3e128e6521542.gif",
    message: "Thiệt luôn đó hả? 😭",
  },
  {
    gif: "https://i.pinimg.com/originals/cc/43/b9/cc43b9517c9fc5e1a529d25aeb42eb8c.gif",
    message: "Một lần nữa thôi, năn nỉ đó 😞",
  },
  {
    gif: "https://i.pinimg.com/originals/b1/74/6d/b1746dd3fae9c3d2b74b525c70e13cef.gif",
    message: "Tớ buồn đó nha... 😔",
  },
];

let clickCount = 0;

noBtn.addEventListener("click", () => {
  const index = clickCount % content.length;
  gif.src = content[index].gif;
  question.textContent = content[index].message;
  clickCount++;

  if (clickCount === 3) {
    noBtn.textContent = "Bấm Có đi 😭";
  } else if (clickCount === 7) {
    noBtn.textContent = "Năn nỉ đó bấm Có đi 😭";
  }

  if (clickCount <= 5) {
    sound1.play();
  } else if (clickCount <= 8) {
    sound2.play();
  } else {
    sound3.play();
  }

  const emoji = document.createElement("div");
  emoji.textContent = "😭";
  emoji.classList.add("emoji-effect");

  const rect = noBtn.getBoundingClientRect();
  const scrollY = window.scrollY || window.pageYOffset;
  emoji.style.left = `${rect.left + rect.width / 2}px`;
  emoji.style.top = `${rect.top + scrollY}px`;

  document.body.appendChild(emoji);

  setTimeout(() => emoji.remove(), 1000);

  // Thêm class shake
  noBtn.classList.add("shake");

  // Gỡ class sau khi animation kết thúc để có thể lặp lại lần sau
  setTimeout(() => noBtn.classList.remove("shake"), 600);
});

yesBtn.addEventListener("click", () => {
  question.textContent = "Tớ biết mà! Tớ cũng thích cậu nhiều lắm ❤️";
  gif.src =
    "https://i.pinimg.com/originals/7e/f6/9c/7ef69cd0a6b0b78526c8ce983b3296fc.gif";
  noBtn.style.display = "none";
  yesBtn.style.display = "none";
  explodeHearts();
  // sound4.currentTime = 103.5;
  sound4.play();
});

function explodeHearts() {
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    const icons = ["❤️", "💖"];
    heart.textContent = icons[Math.floor(Math.random() * icons.length)];
    heart.classList.add("emoji-effect");

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`; // Không cộng scrollY nữa
    heart.style.fontSize = `${Math.random() * 1.5 + 1}rem`;

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
  }

  setTimeout(explodeHearts, 500);
}
