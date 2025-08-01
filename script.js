const gameContainer = document.querySelector(".container");
const userResult = document.querySelector(".user-result img");
const botResult = document.querySelector(".bot-result img");
const result = document.querySelector(".result");
const optionImages = document.querySelectorAll(".option-image");

const botImages = ["images/rock.png", "images/paper.png", "images/scissors.png"];
const outcomes = {
  RR: "Draw",
  RP: "BOT",
  RS: "YOU",
  PP: "Draw",
  PR: "YOU",
  PS: "BOT",
  SS: "Draw",
  SR: "BOT",
  SP: "YOU"
};

function handleOptionClick(event) {
  const clickedImage = event.currentTarget;
  const clickedIndex = Array.from(optionImages).indexOf(clickedImage);

  userResult.src = botResult.src = "images/rock.png";
  result.textContent = "Wait...";

  optionImages.forEach((img, i) => {
    img.classList.toggle("active", i === clickedIndex);
  });

  gameContainer.classList.add("start");

  setTimeout(() => {
    gameContainer.classList.remove("start");

    const userImageSrc = clickedImage.querySelector("img").src;
    userResult.src = userImageSrc;

    const randomIndex = Math.floor(Math.random() * botImages.length);
    const botImageSrc = botImages[randomIndex];
    botResult.src = botImageSrc;

    const userValue = ["R", "P", "S"][clickedIndex];
    const botValue = ["R", "P", "S"][randomIndex];
    const outcomeKey = userValue + botValue;
    const outcome = outcomes[outcomeKey];

    result.textContent = userValue === botValue ? "🤝 Match Draw" : `${outcome} WON!`;
    result.style.color = outcome === "YOU" ? "green" : outcome === "BOT" ? "red" : "#7d2ae8";

  }, 2500);
}

optionImages.forEach(image => {
  image.addEventListener("click", handleOptionClick);
});