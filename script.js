let world = [
];

let spawnType = ["grass","dirt","sand","coal","coal","stone","netherrack","wood","grass","grass",
  "snow","ice","snow","ice","wood","leaves","wood","leaves","sandstone","sandstone",
  "sand","cactus","sand","cactus","sand","coal","iron","diamond","stone","stone",
  "water","water","water","clay","clay","water","water","gold","lava","lava","wood",
  "wood"]

  for (let i = 0; i < 177; i++){
    let type = spawnType[Math.floor(Math.random() * spawnType.length)]
    world.push(type)
  }

let inventory = {
  grass: 0, dirt: 0, sand: 0, sandstone: 0, cactus: 0,
  coal: 0, iron: 0, gold: 0, diamond: 32, stone: 0,
  wood: 0, leaves: 0, snow: 0, ice: 0, netherrack: 0,
  water: 0, clay: 0, lava: 0, chest: 0, plank: 0, stick: 0, hatch: 0
};

let pickaxe = false;


try {
  let saved = localStorage.getItem("inventory");
  if (saved) {
    // объединяем: новые предметы остаются с 0, сохранённые перезаписываются
    inventory = Object.assign(inventory, JSON.parse(saved));
  }
} catch (e) {
  console.error("Не удалось загрузить сохранение:", e);
}
if (localStorage.getItem("pickaxe") === "true") {
  pickaxe = true;
}

let blocks = {
  grass:      { name: "grass",      hp: 1 },
  dirt:       { name: "dirt",       hp: 1 },
  sand:       { name: "sand",       hp: 1 },
  sandstone:  { name: "sandstone",  hp: 2 },
  cactus:     { name: "cactus",     hp: 1 },
  coal:       { name: "coal",       hp: 2 },
  iron:       { name: "iron",       hp: 3 },
  gold:       { name: "gold",       hp: 3 },
  diamond:    { name: "diamond",    hp: 5 },
  stone:      { name: "stone",      hp: 2 },
  wood:       { name: "wood",       hp: 2 },
  leaves:     { name: "leaves",     hp: 1 },
  snow:       { name: "snow",       hp: 1 },
  ice:        { name: "ice",        hp: 1 },
  netherrack: { name: "netherrack", hp: 1 },
  water:      { name: "water",      hp: 1 },
  lava:       { name: "lava",       hp: 1 },
  clay:       { name: "clay",       hp: 1 },
  plank:      { name: "plank",      hp: 1 },
  stick:      { name: "stick",      hp: 1 },
  hatch:      { name: "hatch",      hp: 1 },
};

let recipes = {
  plank: {need: "wood", count: 1, give: 4},
  stick: {need: "plank", count: 2, give: 4},
  hatch: {need: "plank", count: 1, give: 5}
};

let selected = "diamond";

for (let i = 0; i < world.length; i++) {
  let block = document.createElement("div");
  block.className = world[i];
  block.hits = 0;
  document.querySelector("#world").appendChild(block);
  block.onclick = function () {
    dig(block);
  };
}


function renderHotbar() {
  let hotbar = document.querySelector("#hotbar");
  hotbar.innerHTML = "";

  for (let key in blocks) {
    let btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.type = key;
    btn.className = "hotbar-btn " + key;
    btn.textContent = blocks[key].name + " (" + (inventory[key] || 0) + ")";

    if (key === selected) btn.classList.add("active");

    btn.onclick = function () { choose(key); };
    hotbar.appendChild(btn);
  }
}

function choose(type) {
  if (!blocks[type]) return;
  selected = type;
  renderHotbar();
  document.querySelector("#msg").textContent = "Выбран: " + blocks[type].name;
}

// --- ИНВЕНТАРЬ ---
function showInventory() {
  let text = "";
  for (let key in inventory) {
    if (inventory[key] > 0) {
      let name = blocks[key] ? blocks[key].name : key;
      text += name + ": " + inventory[key] + "   ";
    }
  }
  if (pickaxe) text += "кирка: есть   ";
  if (text === "") text = "Инвентарь пуст";
  document.querySelector("#inv").textContent = text;
}

function dig(block) {

  if (block.className === "air") {
    if (inventory[selected] > 0) {
      block.className = selected;
      block.hits = 0;
      inventory[selected]--;
      save();
      showInventory();
      renderHotbar();
      document.querySelector("#msg").textContent = "поставлен: " + blocks[selected].name;
    } else {
      document.querySelector("#msg").textContent = "Нет " + blocks[selected].name + " в инвентаре";
    }
    return;
  }

  let type = block.className;
  if (!blocks[type]) return;
  let power = pickaxe ? 2 : 1;
  block.hits = block.hits + power;

  if (block.hits < blocks[type].hp) {
    document.querySelector("#msg").textContent =
      blocks[type].name + " удар: " + block.hits + " из " + blocks[type].hp;
    return;
  }

  // блок сломан
  block.className = "air";
  block.hits = 0;
  inventory[type] = (inventory[type] || 0) + 1;

  showInventory();
  renderHotbar();
  document.querySelector("#msg").textContent = "сломан: " + type;
}

function craft(item) {
  let r = recipes[item];
  if (!r) return;
  if (inventory[r.need] >= r.count) {
    inventory[r.need] -= r.count;
    inventory[item] += r.give;
    showInventory();
    renderHotbar();
    document.querySelector("#msg").textContent = "скрафтил: " + blocks[item].name;
  } else {
    document.querySelector("#msg").textContent = "не хватает: " + blocks[r.need].name;
  }
  save()
}

function craftPickaxe() {
  if (pickaxe) {
    document.querySelector("#msg").textContent = "кирка уже есть";
    return;
  }
  if (inventory.plank >= 3 && inventory.stick >= 2) {
    inventory.plank -= 3;
    inventory.stick -= 2;
    pickaxe = true;
    showInventory();
    renderHotbar();
    document.querySelector("#msg").textContent = "скрафтил: кирка!";
  } else {
    document.querySelector("#msg").textContent = "ресов не хватает";
  }
  save()
}

function save(){
  localStorage.setItem("inventory", JSON.stringify(inventory))
  localStorage.setItem("pickaxe", pickaxe)
  setInterval(save, 10000)
  showInventory()
}
function respawnWorld(){
  let world = [];
  for (let i = 0; i < 177; i++){
    let type = spawnType[Math.floor(Math.random() * spawnType.length)]
    world.push(type)
    
    for (let i = 0; i < world.length; i++) {
    let block = document.createElement("div");
    block.className = world[i];
    block.hits = 0;
    document.querySelector("#world").appendChild(block);
    block.onclick = function () {
    dig(block);
  };
}
  }
}

let isday = true;
function toggleDayNight() {
  isday = !isday;
  if (isday) {
    document.body.style.backgroundColor = "#87CEEB"
  }
  else {
    document.body.style.backgroundColor = "#000"
  }
}
setInterval(toggleDayNight, 10000)


// старт (после всех объявлений)
renderHotbar();
showInventory();
let caveblocks = ["stone", "coal",]
function cave() { 
  world = []
  for (let i = 0; i < 177; i++){
    let type = caveblocks[Math.floor(Math.random() * caveblocks.length)]
    world.push(type)
  }
    for (let i = 0; i < world.length; i++) {
    let block = document.createElement("div");
    block.className = world[i];
    block.hits = 0;
    document.querySelector("#world").appendChild(block);
    block.onclick = function () {
    dig(block);
  };
}
}

let = x
if (x > 55) {
  alert("сиггма")
}
else if (x < 42){
  alert("альфа")
}
else{
  alert("бета")
}