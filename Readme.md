# Kanban İdarəetmə Sistemi

Vanilla JavaScript ilə hazırlanmış drag-and-drop Kanban board tətbiqi. Tapşırıqları yaratmaq, silmək, axtarmaq, prioritetə görə filtrləmək və sütunlar arasında sürükləyib buraxmaqla idarə etmək mümkündür.

## Xüsusiyyətlər

- ➕ Yeni tapşırıq yaratmaq (başlıq, açıqlama, prioritet)
- 🗑️ Tapşırığı silmək
- 🔍 Başlıq və açıqlamaya görə axtarış
- 🎯 Prioritetə görə filtrləmə (Yüksək / Orta / Aşağı)
- 🖱️ Drag-and-drop ilə sütunlar arasında daşımaq (Gözləmədə → İcra olunur → Tamamlandı)
- 💾 `localStorage` vasitəsilə məlumatların saxlanması (səhifəni yeniləsən belə itmir)
- 📱 Responsive dizayn (1024px və 480px üçün ayrıca breakpoint-lər)

## Fayl strukturu

```
├── index.html        # Əsas HTML strukturu
├── style.css          # Reset + header stilləri
├── modal.css          # Modal pəncərənin dizaynı
├── main.css           # Board, sütun və kart dizaynı
├── responsive.css     # Mobil/tablet uyğunlaşma
├── modal.js           # Modal pəncərənin açılıb-bağlanması
├── search.js          # Axtarış və prioritet filtri
├── drag.js            # Drag-and-drop məntiqi
└── todo.js            # Tapşırıqların idarə olunması (state, render, CRUD)
```

## Skriptlərin sırası

`index.html`-də skriptlər aşağıdakı sıra ilə yüklənməlidir:

```html
<script src="modal.js" defer></script>
<script src="search.js" defer></script>
<script src="drag.js" defer></script>
<script src="todo.js" defer></script>
```

> ⚠️ `drag.js` mütləq `todo.js`-dən **əvvəl** gəlməlidir, çünki `todo.js` init zamanı `drag.js`-in qlobal funksiyalarını (`window.attachDragEvents`, `window.setupDropZones`) çağırır.

## Modullar arası əlaqə

Fayllar bir-biri ilə qlobal `window` obyekti üzərindən ünsiyyət qurur:

> ⚠️ **Vacib:** `todo.js`-də `renderTasks` funksiyası `window`-a bağlanmalıdır (`window.renderTasks = renderTasks;`), əks halda `search.js` ona müraciət edə bilmir və axtarış/filter işləmir. Həmçinin `renderTasks` daxilində `window.getSearchFilters()`-dən gələn mətn və prioritetə görə süzgəc tətbiq olunmalıdır.

## Modal dizaynı ("Yeni Tapşırıq")

- Tünd, bulanıq overlay fon üzərində mərkəzləşmiş ağ pəncərə (450px, 16px radius)
- Başlıq sətri + kvadrat bağlama düyməsi (hoverda qırmızıya dönür)
- Form sahələri: Başlıq (input), Açıqlama (textarea), Prioritet (select) — fokuslananda mavi haşiyə + "glow" effekti
- Aşağıda "Ləğv et" (boz) və "Yadda saxla" (mavi) düymələri

## Kart dizaynı

- Ağ fon, yumşaq kölgə, 14px radius
- Hoverda yuxarı doğru qalxma effekti
- Prioritetə görə rəngli pill etiket: 🔴 Yüksək, 🟡 Orta, 🟢 Aşağı
- Sürüklənərkən (`dragging`) şəffaflaşır və yüngül əyilir

## İstifadə

1. Layihə qovluğunu brauzerdə aç (`index.html` faylını iki dəfə klikləmək kifayətdir)
2. **+ Yeni Tapşırıq** düyməsi ilə tapşırıq əlavə et
3. Kartları sürükləyib istədiyin sütuna burax
4. Axtarış qutusu və prioritet filtri ilə tapşırıqları süz

## Texnologiyalar

- HTML5 / CSS3 (Grid, Flexbox, media query-lər)
- Vanilla JavaScript (ES6+)
- Font Awesome (ikonlar)
- Web Storage API (`localStorage`)

## Ekran görüntüləri

### Board
![Board görünüşü](assets/1.jpg)

### Yeni tapşırıq modalı
![Modal görünüşü](assets/2.jpg)

### Tapşırıqlarla dolu board
![Dolu board](assets/3.jpg)