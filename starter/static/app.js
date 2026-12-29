
// Calls the Flask API and handles network errors.
async function api(method, url, body) {
  const options = { method, headers: {} };

  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);

    return {
      ok: res.ok,
      status: res.status,
      data
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      data: {
        error: "Cannot reach the server. Is it running?"
      }
    };
  }
}


// Displays a readable error message.
function errorText(data) {
  if (data && typeof data.error === "string") {
    return data.error;
  }

  if (data && data.errors && typeof data.errors === "object") {
    return Object.values(data.errors).join(" ");
  }

  return "Something went wrong. Please try again.";
}


// Page elements.
const nextButton = document.getElementById("next");
const message = document.getElementById("message");
const historyList = document.getElementById("history");


// Display the current quote.
function showQuote(quote) {
  document.getElementById("quote-text").textContent = quote.text;
  document.getElementById("quote-author").textContent = quote.author;
  document.getElementById("quote").hidden = false;
}


// Display the latest saved quotes.
function showHistory(quotes) {
  historyList.replaceChildren();

  quotes.forEach((quote) => {
    const item = document.createElement("li");
    const text = document.createElement("span");
    const author = document.createElement("small");

    text.textContent = quote.text;
    author.textContent = quote.author;

    item.appendChild(text);
    item.appendChild(author);
    historyList.appendChild(item);
  });
}


// Fetch and display a new quote.
async function getQuote() {
  nextButton.disabled = true;
  message.textContent = "";
  message.classList.remove("error");

  const result = await api("GET", "/api/quote");

  if (result.ok && result.data && result.data.quote) {
    showQuote(result.data.quote);
    showHistory(result.data.history || []);
  } else {
    message.textContent = errorText(result.data);
    message.classList.add("error");

    if (result.data && Array.isArray(result.data.history)) {
      showHistory(result.data.history);
    }
  }

  nextButton.disabled = false;
}


// Load saved history when the page opens.
async function loadHistory() {
  const result = await api("GET", "/api/history");

  if (result.ok && Array.isArray(result.data)) {
    showHistory(result.data);
  } else {
    message.textContent = errorText(result.data);
    message.classList.add("error");
  }
}


nextButton.addEventListener("click", getQuote);

loadHistory();
