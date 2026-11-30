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
Самостоятельный демо-концепт студии (не заказ). Состав ролика (10 с, 880×640):
- Сцена 2 и бутылка в сценах 1 и 4 — генеративное видео Kling AI 4.0 (ключевые кадры — ChatGPT); видимая маркировка «KlingAI 4.0» сохранена, файл помечен как содержащий AI-контент.
- Сцены 3–4 (фон): «Fitness equipment in a modern gym with various machines and workout space during the morning hours» и «An attractive muscular athlete», автор Shixart1985, лицензия CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/), источник Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Fitness_equipment_in_a_modern_gym_with_various_machines_and_workout_space_during_the_morning_hours.jpg, https://commons.wikimedia.org/wiki/File:An_attractive_muscular_athlete.jpg). Изменения: кадрирование, тёплая монохромная цветокоррекция, размытие марок оборудования, анимация наезда.
- Процедурная анимация жидкости, анаморфная рамка, композитинг, типографика (Montserrat, SIL OFL), музыка и звук — оригинальные, AI Video Studio.

## Регламент публикации новой работы (обязателен)
Публикация считается завершённой только после выполнения всех применимых пунктов:
1. Видео добавлено в портфолио (`assets/video/`, web-версия с faststart).
2. Карточка в разделе «Кейсы»: поле `case` — задача, решение, результат (только проверяемые факты).
3. Обложка (`assets/covers/`) и описание; демо/концепт не выдавать за оплаченный заказ, не заявлять неподтверждённые лицензии.
4. Категории (`categories`) и кнопки фильтров в `index.html` обновлены.
5. Перечень услуг и блок «Технологические возможности» актуализированы при появлении новых возможностей.
6. Счётчики, мета-описание и другие связанные сведения обновлены.
7. Ссылки и кнопки воспроизведения (карточка и «Смотреть ролик» в кейсе) проверены.
8. Проверены мобильная и компьютерная версии (`website-work/qa.mjs`, `qa_video.mjs`: 360/390/768/1440).
9. Проверена фактическая публикация на GitHub Pages (живые URL отдают 200, ролик воспроизводится).
10. Ранее опубликованные работы и кейсы сохранены.
Авторство сторонних материалов — в разделе «Источники материалов» этого README.
