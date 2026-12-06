# mini-minecraft-2d
# Мини-Майнкрафт 2D 🟩⛏️

Небольшая браузерная песочница в стиле Minecraft, написанная на чистом HTML, CSS и JavaScript — без библиотек, сборки и зависимостей.

Мир — это сетка из 177 блоков (10 в ряд). Блоки можно ломать, добывать ресурсы, крафтить предметы и строить из них обратно.

## ✨ Возможности

- **Случайный мир** из разных биомов и пород: трава, песок, снег, лёд, вода, лава, кактусы, деревья и руды.
- **Добыча блоков** — у каждого блока своя прочность (HP), камень крепче песка, алмаз — самый прочный.
- **Строительство** — выбери блок в хотбаре и кликни по пустой клетке (воздуху).
- **Крафт** — доски, палки, люки и кирка.
- **Кирка** — после крафта каждый удар наносит 2 единицы урона вместо 1.
- **Пещера** — кнопка генерирует мир только из камня и угля.
- **Смена дня и ночи** — фон неба автоматически меняется каждые 10 секунд.
- **Сохранение прогресса** — инвентарь и наличие кирки хранятся в `localStorage` браузера.

## 🚀 Запуск

Ничего устанавливать не нужно:

1. Скачай или склонируй папку проекта.
2. Открой `index.html` в любом современном браузере (двойным кликом).

Либо запусти локальный сервер:

```bash
# Python 3
python -m http.server 8000
```

и открой <http://localhost:8000>.

## 🎮 Управление

| Действие | Как |
| --- | --- |
| Сломать / поставить блок | Клик по клетке мира |
| Выбрать блок для постройки | Кнопка в хотбаре |
| Скрафтить предмет | Кнопки в блоке «крафт» |
| Сгенерировать пещеру | Кнопка «пещера» |
| Сохранить инвентарь | Кнопка «сохранить полностью инвентарь» |

По умолчанию выбран **алмаз**, и в стартовом инвентаре лежит **32 алмаза** — можно сразу что-нибудь построить.

## 🧱 Блоки и прочность

| Блок | HP | Блок | HP |
| --- | --- | --- | --- |
| трава, земля, песок, кактус | 1 | камень, дерево, песчаник | 2 |
| листва, снег, лёд, адский камень, вода, лава, глина | 1 | уголь, железо, золото | 2–3 |
| доски, палка, люк | 1 | алмаз | 5 |

## 🛠 Крафт

| Результат | Нужно | Получаешь |
| --- | --- | --- |
| Доски (`plank`) | 1 бревно | 4 |
| Палка (`stick`) | 2 доски | 4 |
| Люк (`hatch`) | 1 доска | 5 |
| Кирка | 3 доски + 2 палки | 1 (навсегда) |

## 📁 Структура проекта

```
minecraft 2d/
├── index.html   # разметка: заголовок, инвентарь, кнопки крафта, хотбар, мир
├── style.css    # внешний вид: сетка мира, цвета блоков, день/ночь
├── script.js    # вся логика: генерация мира, добыча, крафт, сохранения
└── README.md    # этот файл
```

## ⚙️ Как это устроено

- `world` — массив названий блоков; для каждого создаётся `<div>` с CSS-классом блока, поэтому внешний вид задаётся цветами в `style.css`.
- `blocks` — справочник блоков с прочностью `hp`.
- `inventory` — объект с количеством каждого предмета; сохраняется в `localStorage` под ключом `inventory`.
- `recipes` — рецепты крафта вида «сколько чего нужно → сколько чего дать».
- `dig()` — обрабатывает клик: либо ставит выбранный блок в воздух, либо наносит урон и при нулевом HP добавляет блок в инвентарь.

## ⚠️ Известные особенности

- Кнопка «пещера» **добавляет** новые блоки к текущему миру, а не заменяет его — мир прокручивается вниз.
- Функция `respawnWorld()` и код в конце `script.js` (`let = x` с `alert`) — черновые/экспериментальные фрагменты; последний вызывает ошибку в консоли при загрузке.
- Каждое сохранение создаёт новый `setInterval(save, 10000)`, поэтому таймеров со временем становится больше.
- Прогресс привязан к браузеру и домену: в другом браузере или после очистки данных инвентарь начнётся заново.

## 📄 Лицензия

Учебный проект. Minecraft — торговая марка Mojang; это неофициальная фанатская поделка.

# Mini Minecraft 2D 🟩⛏️

A small browser sandbox game inspired by Minecraft, written in plain HTML, CSS and JavaScript — no libraries, no build step, no dependencies.

The world is a grid of 177 blocks (10 per row). You can break blocks, gather resources, craft items and build with them again.


## ✨ Features

- **Random world** with different biomes and materials: grass, sand, snow, ice, water, lava, cacti, trees and ores.
- **Block mining** — every block has its own hardness (HP); stone is tougher than sand, diamond is the hardest.
- **Building** — pick a block in the hotbar and click an empty cell (air).
- **Crafting** — planks, sticks, hatches and a pickaxe.
- **Pickaxe** — once crafted, each hit deals 2 damage instead of 1.
- **Cave** — a button generates a world made only of stone and coal.
- **Day/night cycle** — the sky background switches automatically every 10 seconds.
- **Progress saving** — inventory and pickaxe state are stored in the browser's `localStorage`.

## 🚀 How to run

Nothing to install:

1. Download or clone the project folder.
2. Open `index.html` in any modern browser (just double-click it).

Or start a local server:

```bash
# Python 3
python -m http.server 8000
```

and open <http://localhost:8000>.

## 🎮 Controls

| Action | How |
| --- | --- |
| Break / place a block | Click a cell in the world |
| Select a block to place | A button in the hotbar |
| Craft an item | Buttons in the "craft" section |
| Generate a cave | "пещера" (cave) button |
| Save inventory | "сохранить полностью инвентарь" (save inventory) button |

By default **diamond** is selected and you start with **32 diamonds** — enough to build something right away.

## 🧱 Blocks and hardness

| Block | HP | Block | HP |
| --- | --- | --- | --- |
| grass, dirt, sand, cactus | 1 | stone, wood, sandstone | 2 |
| leaves, snow, ice, netherrack, water, lava, clay | 1 | coal, iron, gold | 2–3 |
| plank, stick, hatch | 1 | diamond | 5 |

## 🛠 Crafting

| Result | Requires | You get |
| --- | --- | --- |
| Planks (`plank`) | 1 wood | 4 |
| Stick (`stick`) | 2 planks | 4 |
| Hatch (`hatch`) | 1 plank | 5 |
| Pickaxe | 3 planks + 2 sticks | 1 (permanent) |

## 📁 Project structure

```
minecraft 2d/
├── index.html     # markup: title, inventory, craft buttons, hotbar, world
├── style.css      # look and feel: world grid, block colors, day/night
├── script.js      # all logic: world generation, mining, crafting, saving
├── README.md      # Russian readme
└── README.en.md   # this file
```

## ⚙️ How it works

- `world` — an array of block names; a `<div>` with the block's CSS class is created for each one, so the visuals come from colors in `style.css`.
- `blocks` — a directory of blocks with their hardness `hp`.
- `inventory` — an object with the amount of each item, saved in `localStorage` under the `inventory` key.
- `recipes` — crafting recipes in the form "how much of what is needed → how much of what you get".
- `dig()` — handles a click: either places the selected block into air, or deals damage and, when HP reaches zero, adds the block to the inventory.

## ⚠️ Known quirks

- The "cave" button **appends** new blocks to the current world instead of replacing it, so the world keeps growing downwards.
- `respawnWorld()` and the code at the end of `script.js` (`let = x` with `alert`) are draft/experimental fragments; the latter throws a console error on load.
- Every save creates a new `setInterval(save, 10000)`, so the number of timers grows over time.
- Progress is tied to the browser and domain: in another browser, or after clearing site data, the inventory starts over.

## 📄 License

Educational project. Minecraft is a trademark of Mojang; this is an unofficial fan-made toy.

