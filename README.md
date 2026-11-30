# AI Video Studio — сайт-портфолио

Статический сайт (HTML + CSS + JS, без сборки и зависимостей). Публикуется через GitHub Pages из ветки `main`.

## Открыть локально
```bash
cd website
python3 -m http.server 8000
# открыть http://localhost:8000
```
Просто открыть `index.html` двойным щелчком не получится: браузер не даст загрузить `data/portfolio.json` с диска.

## Добавить новую работу
1. Сделайте лёгкую копию видео (≈720 px по ширине, до 25 МБ; оригинал не трогать):
   ```bash
   ffmpeg -i ОРИГИНАЛ.mp4 -map_metadata -1 -vf scale=720:-2 -c:v libx264 -preset medium -crf 27 \
     -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart assets/video/my-work.mp4
   ```
2. Обложка 540 px по ширине: `ffmpeg -i COVER.jpg -map_metadata -1 -vf scale=540:-2 -q:v 4 assets/covers/my-work.jpg`
3. Добавьте запись в `data/portfolio.json` (скопируйте существующую и измените):
   - `id` — уникальное латиницей; `category` — `advertising` (реклама) или `editing` (монтаж);
   - `type` — `demo` (демо-проект), `own` (авторский), `client` (коммерческий заказ — только с разрешения заказчика);
   - `title`, `description`, `operations` (что фактически сделано), `duration` («45 с»), `format` и `aspect` — `9:16` или `16:9`;
   - `cover`, `video` — пути к файлам; либо `external_url` — ссылка `https://…` на внешний плеер (YouTube, VK и т. п.);
   - `hero: true` — показать обложку на главном экране (до 3 штук); `case: {task, solution, result}` — добавить в раздел «Кейсы»;
   - `published: false` — временно скрыть работу, не удаляя.
4. Проверьте: `python3 tools/check_portfolio.py` — должно быть `OK`.

## Изменить описание / заменить обложку
Описание — поле `description` в `data/portfolio.json`. Обложка — заменить файл в `assets/covers/` под тем же именем (или указать новый путь в `cover`).

## Удалить устаревшую работу
Удалить запись из `data/portfolio.json`, затем файлы: `git rm assets/video/ID.mp4 assets/covers/ID.jpg`.

## Обновить контакты
Telegram указан в `index.html` (поиск по `EnemyPublic`). Заменить все вхождения ссылки и подписи.

## Опубликовать изменения
```bash
python3 tools/check_portfolio.py
git add -A && git status        # проверить список файлов
git commit -m "Добавлена работа …"
git push
```
GitHub Pages обновится через 1–2 минуты.

## Английская версия (на будущее)
Тексты страницы — в `index.html`, данные портфолио — в JSON, путь к которому задан в `<body data-portfolio="…">`.
Для английской версии: `en/index.html` с переведённым текстом, `data-portfolio="../data/portfolio.en.json"` и переведённый JSON.

## Что не класть в репозиторий
Репозиторий публичный. Не добавлять исходники клиентов, неоплаченные тестовые работы, ключи, пароли, внутренние отчёты, файлы студии.
Публиковать только работы с подтверждёнными правами на показ (видео, музыка, голос, изображения).

## Источники материалов: ENERGY — Premium 3D Commercial (energy-concept)
Публичный тизер собран только из оригинальных материалов студии: 3D-рендер (Blender, процедурная бутылка и сцена), процедурная анимация жидкости, собственный процедурный саунд-дизайн, шрифт Montserrat (SIL OFL). Сторонних изображений, клиентских материалов и генеративных видео (Kling) в публичной версии нет.
