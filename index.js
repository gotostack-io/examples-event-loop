const fs = require("fs");
const crypto = require("crypto");
const axios = require("axios");

console.log("1) Código síncrono -> Call Stack");

// ---- THREAD POOL ----
fs.readFile(__filename, "utf8", (err, data) => {
  console.log("6) Callback de fs.readFile -> POLL phase del Event Loop");
});

crypto.pbkdf2("password", "salt", 100000, 64, "sha512", () => {
  console.log("7) Callback de crypto.pbkdf2 -> POLL phase del Event Loop");
});

// ---- EVENT LOOP (TIMERS) ----
setTimeout(() => {
  console.log("4) setTimeout -> TIMERS phase del Event Loop");
}, 0);

// ---- EVENT LOOP (CHECK) ----
setImmediate(() => {
  console.log("5) setImmediate -> CHECK phase del Event Loop");
});

// ---- HTTP REQUEST (MACROTASK) ----
axios.get("https://jsonplaceholder.typicode.com/todos/1")
  .then(response => {
    console.log("8) Respuesta HTTP recibida -> POLL phase del Event Loop", response.data);
  })
  .catch(error => {
    console.error("Error en la llamada HTTP:", error);
  });

// ---- MICROTASKS ----
Promise.resolve().then(() => {
  console.log("3) Promise resuelta -> Microtask (antes de la siguiente fase)");
});

console.log("2) Código síncrono -> Call Stack (aún)");