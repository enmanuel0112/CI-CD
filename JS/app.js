const messages = [
    "Hola Mundo",
    "Bienvenido a mi pagina",
    "Mi primer layout web"
];

const title = document.querySelector("#title");
const button = document.querySelector("#changeMessage");
const statusMessage = document.querySelector("#statusMessage");

let currentMessage = 0;

button.addEventListener("click", () => {
    currentMessage = (currentMessage + 1) % messages.length;
    title.textContent = messages[currentMessage];
    statusMessage.textContent = `Mensaje ${currentMessage + 1} de ${messages.length}`;
});

console.log("Hola Mundo desde JavaScript");
