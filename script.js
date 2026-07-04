let users = {};

for (let i = 1; i <= 10; i++) {
  let name = prompt(`Ismingizni kiriting`) || "Name";
  let age = prompt(` Yoshingizni kiriting`) || "0";

  users[i] = {
    name: name,
    age: age,
  };
}

for (let id in users) {
  console.log(`Foydalanuvchi ${id}`);
  console.log(`ismingiz ${users[id].name}`);
  console.log(`yoshingiz ${users[id].age}`);
}

console.log(users);

function cartObj() {
  let rand = randomNumbers(1, 2);

  const priceList = {
    1: {
      Lavash: {
        info: "big cheese",
        price: 22000,
      },
      "Hot-dog": {
        info: "mini",
        price: 15000,
      },
      Cola: {
        info: "1.5 L",
        price: 9000,
      },
    },
    2: {
      Sushi: {
        info: "max-roll",
        price: 32000,
      },
      Soya: {
        info: "200ml",
        price: 5000,
      },
    },
  };

  return priceList[rand];
}

function randomNumbers(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

const object = cartObj();

let products = [];
let totalPrice = 0;

for (let key in object) {
  products.push(`${key} ${object[key].info}`);
  totalPrice += object[key].price;
}

let deliveryPrice = 9000;
let finalPrice = totalPrice + deliveryPrice;

console.log(
  `Sizning buyurtmangiz: ${products.join(", ")}, yetkazib berish xizmati bilan bolgan narx ${finalPrice} som. Yetkazib berish haqi (${deliveryPrice} som).`,
);
