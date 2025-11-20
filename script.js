/* Iteration 4: Make the Canvas App Functional */
const background = document.getElementById("background");
const buttonBackground = document.getElementById("buttonbackground");

buttonBackground.oninput = () => {
  background.style.fill = buttonBackground.value;
};
const helmet = document.getElementById("helmet");
const buttonHelmet = document.getElementById("buttonhelmet");

buttonHelmet.oninput = () => {
  helmet.style.fill = buttonHelmet.value;
};
const facePlate = document.getElementById("face-plate");
const buttonFacePlate = document.getElementById("buttonfaceplate");

buttonFacePlate.oninput = () => {
  facePlate.style.fill = buttonFacePlate.value;
};
const eyes = document.getElementById("eyes");
const buttonEyes = document.getElementById("buttoneyes");

buttonEyes.oninput = () => {
  eyes.style.fill = buttonEyes.value;
};
