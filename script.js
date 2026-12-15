/* Sayfayı data.js içindeki bilgilerle doldurur. Normalde bu dosyayı değiştirmeniz gerekmez. */
(function () {
  const $ = (id) => document.getElementById(id);
  const ALL = "Tümü";
  let active = ALL;

  // Görsel yoksa ya da yüklenmezse gösterilen varsayılan alan
  const placeholder = (article) => {
    const box = document.createElement("div");
    box.className = "ph";
    const pub = document.createElement("span");
    pub.textContent = article.publisher || SITE.name;
    box.appendChild(pub);
    return box;
  };

  // --- Site bilgileri ---
  document.title = SITE.name + " — Gazeteci ve Editör";
  $("name").textContent = SITE.name;
  $("role").textContent = SITE.role;
  $("intro").textContent = SITE.intro;
  $("email").textContent = SITE.email;
  $("email").href = "mailto:" + SITE.email;
  $("linkedin").href = SITE.linkedin;
  $("footer-text").textContent = "© " + new Date().getFullYear() + " " + SITE.name;
  $("news-text").textContent = SITE.newsletters.text;
  SITE.newsletters.items.forEach((n) => {
    const li = document.createElement("li");
    li.className = "news-card";
    const a = document.createElement("a");
    a.href = n.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const fig = document.createElement("div");
    fig.className = "news-thumb";
    if (n.image) {
      const img = document.createElement("img");
      img.src = n.image;
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => { img.replaceWith(placeholder({ publisher: n.name })); });
      fig.appendChild(img);
    } else {
      fig.appendChild(placeholder({ publisher: n.name }));
    }

    const body = document.createElement("div");
    const label = document.createElement("p");
    label.className = "card-cat";
    label.textContent = n.label || "";
    const h = document.createElement("h3");
    h.textContent = n.name;
    const sr = document.createElement("span");
    sr.className = "sr";
    sr.textContent = " (yeni sekmede açılır)";
    h.appendChild(sr);
    const p = document.createElement("p");
    p.className = "card-desc";
    p.textContent = n.description || "";
    const u = document.createElement("p");
    u.className = "card-meta";
    u.textContent = new URL(n.url).hostname;
    body.append(label, h, p, u);

    a.append(fig, body);
    li.appendChild(a);
    $("news-list").appendChild(li);
  });
  SITE.about.forEach((t) => {
    const p = document.createElement("p");
    p.textContent = t;
    $("about-text").appendChild(p);
  });
  SITE.areas.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t;
    $("areas").appendChild(li);
  });

  // --- Yardımcılar ---
  const formatDate = (iso) => {
    const d = new Date(iso + "T00:00:00");
    return isNaN(d) ? "" : d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
  };

  // --- Kartlar ---
  function card(a) {
    const el = document.createElement("article");
    el.className = "card";

    const link = document.createElement("a");
    link.href = a.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "card-link";

    const fig = document.createElement("div");
    fig.className = "thumb";
    if (a.image) {
      const img = document.createElement("img");
      img.src = a.image;
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => { img.replaceWith(placeholder(a)); });
      fig.appendChild(img);
    } else {
      fig.appendChild(placeholder(a));
    }

    const body = document.createElement("div");
    body.className = "card-body";

    const cat = document.createElement("p");
    cat.className = "card-cat";
    cat.textContent = a.category;

    const h = document.createElement("h3");
    h.textContent = a.title;

    body.append(cat, h);

    if (a.description) {
      const d = document.createElement("p");
      d.className = "card-desc";
      d.textContent = a.description;
      body.appendChild(d);
    }

    const meta = document.createElement("p");
    meta.className = "card-meta";
    const t = document.createElement("time");
    t.dateTime = a.date;
    t.textContent = formatDate(a.date);
    meta.append(document.createTextNode(a.publisher + ", "), t);
    body.appendChild(meta);

    const sr = document.createElement("span");
    sr.className = "sr";
    sr.textContent = " (yeni sekmede açılır)";
    h.appendChild(sr);

    link.append(fig, body);
    el.appendChild(link);
    return el;
  }

  function render() {
    const list = ARTICLES
      .filter((a) => active === ALL || a.category === active)
      .sort((a, b) => (a.date < b.date ? 1 : -1));
    const grid = $("grid");
    grid.replaceChildren(...list.map(card));
    $("empty").hidden = list.length > 0;
    $("count").textContent = list.length + " çalışma";
  }

  // --- Filtreler ---
  const used = new Set(ARTICLES.map((a) => a.category));
  const cats = [ALL].concat(CATEGORIES.filter((c) => used.has(c)));
  cats.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = c;
    b.setAttribute("aria-pressed", c === active);
    b.addEventListener("click", () => {
      active = c;
      document.querySelectorAll("#filters button").forEach((x) =>
        x.setAttribute("aria-pressed", x === b));
      render();
    });
    $("filters").appendChild(b);
  });

  render();
})();
