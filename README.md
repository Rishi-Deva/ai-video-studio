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
   - `type` — `demo` (демо-проект), `own` (авторский), `test` (тестовое задание — только с разрешения), `client` (коммерческий заказ — только с разрешения заказчика);
   - `title`, `description`, `operations` (что фактически сделано), `duration` («45 с»), `format` и `aspect` — `9:16` или `16:9`;
   - `cover`, `video` — пути к файлам; либо `external_url` — ссылка `https://…` на внешний плеер (YouTube, VK и т. п.);
   - `hero: true` — показать обложку на главном экране (до 3 штук); `case: {task, solution, result}` — добавить в раздел «Кейсы»;
   - `published: false` — временно скрыть работу, не удаляя.
4. Проверьте: `python3 tools/check_portfolio.py` — должно быть `OK`.

## Раздел «Конференции»
Работы с `category: "conference"` — часть общей сетки портфолио (фильтр «Конференции»); они стоят в конце `data/portfolio.json`, поэтому при «Все работы» идут после остальных. Порядок страницы: первый экран → «Портфолио» (`#portfolio`) → кейсы → услуги (реклама, монтаж, конференции `#conference`) → процесс → технологии → о студии → контакты.
Записи по открытым лицензиям: в `case.note` и `case.credits` указать автора, источник, лицензию и то, что монтаж изменён; не создавать впечатления заказа или сотрудничества с организаторами.
Прямая ссылка: https://rishi-deva.github.io/ai-video-studio/#conference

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

## Источники материалов: «4 миллиона и 0» (business-vlog-4m)
Тестовое задание для потенциального заказчика (не оплаченный заказ), опубликовано с разрешения, полученного владельцем студии.
- Музыка: Kevin MacLeod (incompetech.com) — «Dream Catcher» (ISRC USUAN1800019), «Sincerely» (ISRC USUAN1900016), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Изменения: фрагменты, громкость, фильтрация, сведение с речью и эффектами.
- Шрифты Inter, Playfair Display, DejaVu Sans; звуковые эффекты — студийные.
- Web-версии (H.264 + AAC, 24 FPS, faststart): `video` — 720×1280, ≈10 МБ (по умолчанию); `video_hd` — 1080×1920 (по кнопке в плеере).
- Прямая ссылка на кейс: https://rishi-deva.github.io/ai-video-studio/#case-business-vlog-4m

## Источники материалов: MARU ISTINA (maru-istina)
Демонстрационный проект по тестовому заданию (не принятый коммерческий заказ), опубликован с разрешения, полученного владельцем студии.
- Музыка: Kevin MacLeod (incompetech.com) — «Hitman», «Lightless Dawn», CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Изменения: фрагменты, громкость, эффект остановки ленты, сведение.
- Видео и озвучка — материалы автора ролика; стоковые вставки — Pexels License и Mixkit Stock Video Free License; шрифты Unbounded (OFL), Nimbus Sans; эффекты синтезированы.
- Web-версии сделаны из копии с дополнительным размытием e-mail плательщиков в платёжных уведомлениях. При замене ролика проверять эти кадры (≈7,0–8,5 и 58,0–59,6 с) покадрово.

## Источники материалов: Healthcare VSL (healthcare-vsl)
Демонстрационный проект по тестовому заданию (не принятый коммерческий заказ), опубликован с разрешения, полученного владельцем студии. Не медицинская рекомендация.
- Медицинские иллюстрации: Servier Medical Art (https://smart.servier.com), CC BY 4.0, изменены. Гистология: Mikael Häggström, CC0 (Wikimedia Commons).
- Стоковое видео и эффекты: Mixkit; музыка: Mixkit Stock Music Free License («Echoes», «A New Life») — веб и соцсети, без ТВ/радио. Шрифты Anton, Montserrat (OFL).
- Исходное видео рассказчика с наложенным липсинком входило в материалы задания.

## Источники материалов: «Три состояния» (three-states)
Тестовое задание для потенциального заказчика (не оплаченный заказ), опубликовано с разрешения, полученного владельцем студии.
- Видео и голос спикера — материалы задания. Вода (GLSL), графика, музыка и эффекты созданы кодом проекта; стоков и генеративных изображений нет.
- Шрифты Cormorant Garamond и Montserrat (SIL OFL). Обложка собрана из кадров ролика.
- Web-версии (H.264 + AAC, 30 FPS, faststart): 720×1280 ≈19 МБ (по умолчанию), 1080×1920 ≈29 МБ (по кнопке).
- Прямая ссылка на кейс: https://rishi-deva.github.io/ai-video-studio/#case-three-states

## Источники материалов: «Пауза» (pause)
Авторский демонстрационный проект студии (не заказ). Ролик 35,9 с, 1080×1920, 30 FPS.
- Mixkit Stock Video Free License (страницы клипов проверены 13.12.2026): [4701](https://mixkit.co/free-stock-video/worried-and-sad-man-with-his-head-down-4701/), [28889](https://mixkit.co/free-stock-video/glass-hourglass-close-up-on-a-black-background-28889/), [100252](https://mixkit.co/free-stock-video/pouring-tea-into-a-cup-on-a-rustic-table-setting-100252/), [3311](https://mixkit.co/free-stock-video/pine-branches-in-winter-3311/), [566](https://mixkit.co/free-stock-video/closeup-of-lavender-field-566/).
- Pexels License: [7534964](https://www.pexels.com/video/7534964/).
- Голос — локальный синтез Chatterbox (MIT) голосом владельца студии; музыка и эффекты синтезированы кодом. Шрифты Playfair Display, Manrope (SIL OFL).
- Web-версии (H.264 + AAC, faststart): 720×1280 ≈6 МБ, 1080×1920 ≈13 МБ. Обложка — кадр финальной сцены и волна настоящей озвучки.
- Прямая ссылка на кейс: https://rishi-deva.github.io/ai-video-studio/#case-pause

## Источники материалов: «Гость чуть не умер в ресторане» (legal-nuts)
Тестовое задание (не оплаченный заказ), опубликовано с разрешения, полученного владельцем студии. Видео и голос спикера — материалы задания. Фото: Pexels License (6816368, 8942729, 10311435, 7333065; изменены); текстура Poly Haven (CC0); звуки Mixkit Sound Effects Free License; шрифты Sofia Sans Extra Condensed, Golos Text, Caveat (SIL OFL). Реквизит придуман.

## Источники материалов: кухня «до и после» (diskill-kitchen)
Тестовое задание (не оплаченный заказ). Видео эксперта и материалы интерьера предоставлены в задании. Состояния «после» — визуализация. Имя автора поста в ролике заменено на нейтральное.

## Источники материалов: команда ИИ-агентов (core-signal)
Авторский демонстрационный ролик студии на видео владельца; графика и звук созданы в студии.

## Источники материалов: Checkpoint (checkpoint-ludik)
Тестовое задание (не оплаченный заказ), опубликовано с разрешения заказчика. Видеоматериалы заказчика; музыка и звуковые эффекты синтезированы студией.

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

## Уничтожение Кракатау (krakatau)
Демо с ИИ-реконструкциями. [Бали · Pexels](https://www.pexels.com/video/bali-18023425/), [Волны · Pexels](https://www.pexels.com/video/waves-crashing-to-the-shore-1536350/), [Килауэа 2018 · USGS](https://www.usgs.gov/media/videos/kilauea-volcano-summit-eruption-may-24-2018), [Килауэа 2025 · USGS](https://www.usgs.gov/media/videos/january-22-2025-kilauea-episode-5-lava-fountain-high-resolution-video), [LTX-2.3](https://huggingface.co/spaces/Lightricks/LTX-2-3), [Wan 2.2](https://huggingface.co/spaces/linoyts/wan2-2-i2v-rCM).

## Источники материалов: Conference Production
Демонстрации студии на открытых записях, не заказы. Организаторы и участники со студией не связаны. Использованы фрагменты, монтаж изменён.
- conference-film, conference-panel, conference-clip-panel: [«Matrix in Public Sector — Panel Discussion»](https://media.ccc.de/v/matrix-conference-2026-100965-matrix-in-public-sector-panel-discussion), The Matrix Conference 2026, media.ccc.de, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); ролики распространяются на тех же условиях. Крупные планы вырезаны из записи одной камеры; музыка фильма создана в студии.
- conference-clip-talk: Jean Rintoul, [«Low Cost Non-Invasive Biomedical Imaging»](https://media.ccc.de/v/34c3-8948-low_cost_non-invasive_biomedical_imaging), 34C3, media.ccc.de, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- conference-multicam: [AMI Meeting Corpus](https://groups.inf.ed.ac.uk/ami/corpus/), ES2008a, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Источники материалов: «Управляемая ИИ-анимация и 3D-превизуализация» (ai-previs)
Собственный демонстрационный проект студии, не заказ.
- 3D-рендер: все кадры, кроме двух фрагментов. Видеонейросеть Wan 2.1 VACE 1.3B (Apache 2.0): 28–30 с и 31–32 с. Метка есть на каждом кадре ролика.
- Автомобиль: Car Concept, Eric Chadwick / DGG, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Изменения: цвет, материалы, скрыты эмблемы. Указание автора обязательно, не удалять.
- Персонажи: Microsoft Rocketbox (MIT). Панорамы: Poly Haven (CC0). Шрифт Inter (SIL OFL).
- Музыка и звук — оригинальные, синтезированы кодом, без сэмплов.
- Сцена внутри сосуда — художественная визуализация; не описывать как анатомически достоверную без проверки врача.
- Прямая ссылка: https://rishi-deva.github.io/ai-video-studio/#case-ai-previs
