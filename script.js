const $ = (s) => document.querySelector(s);

// Запрос к API с проверкой ошибок
async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Ошибка сервера: " + res.status);
  return res.json();
}

// Карточка с картинкой и названием
function card(title, image, link, linkText) {
  const box = document.createElement("div");
  box.className = "item";
  if (image) {
    const img = document.createElement("img");
    img.src = image;
    img.alt = title;
    box.append(img);
  }
  const h = document.createElement("h3");
  h.textContent = title;
  box.append(h);
  if (link) {
    const a = document.createElement("a");
    a.href = link;
    a.target = "_blank";
    a.textContent = linkText;
    box.append(a);
  }
  return box;
}

// Получите бесплатный ключ на https://www.omdbapi.com/apikey.aspx
const API_KEY = "2efe7e17";

$("#form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = encodeURIComponent($("#query").value.trim());
  $("#list").innerHTML = "";
  $("#status").textContent = "Загрузка…";
  try {
    const data = await getJSON(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
    if (data.Response === "False") throw new Error(data.Error);
    data.Search.forEach((m) => {
      const poster = m.Poster === "N/A" ? "" : m.Poster;
      const link = "https://www.imdb.com/title/" + m.imdbID;
      $("#list").append(card(`${m.Title} (${m.Year})`, poster, link, "Подробнее"));
    });
    $("#status").textContent = "";
  } catch (err) {
    $("#status").textContent = err.message;
  }
});
