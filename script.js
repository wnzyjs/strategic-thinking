const quotes = [
  { text: "战略的本质是选择不做什么。", author: "彼得·德鲁克" },
  { text: "如果你不了解对手和自己，那么每一次竞争都将危险重重。", author: "孙子" },
  { text: "效率是把事情做对，战略是做对的事情。", author: "彼得·德鲁克" },
  { text: "真正的领导者，不只是解决问题，而是定义问题。", author: "约翰·加德纳" },
  { text: "在不确定中建立方向感，是战略思维最重要的价值。", author: "战略实践共识" },
  { text: "最好的战略，不是反应变化，而是利用变化。", author: "迈克尔·波特" },
  { text: "你不能只是问顾客想要什么，然后去做出来。等你做出来时，他们已经想要新的东西了。", author: "史蒂夫·乔布斯" },
  { text: "预测未来最好的方式，就是去创造未来。", author: "彼得·德鲁克" },
  { text: "战术如果没有战略的支持，只是失败前的忙碌。", author: "孙子思想引申" },
  { text: "远见不是看到未来，而是看清现在什么最重要。", author: "彼得·圣吉思想引申" },
  { text: "企业竞争的终局，不在于规模，而在于是否拥有独特优势。", author: "迈克尔·波特思想引申" },
  { text: "伟大的公司会比别人更早看到拐点。", author: "安迪·格鲁夫" },
  { text: "只有偏执狂才能生存。", author: "安迪·格鲁夫" },
  { text: "当变化的速度超过内部改变的速度，终点已经不远。", author: "杰克·韦尔奇" },
  { text: "战略不是一份文件，而是一系列相互一致的选择。", author: "罗杰·马丁" },
  { text: "竞争优势来自你能否以不同方式完成同样的价值创造。", author: "迈克尔·波特思想引申" },
  { text: "真正的机会，往往藏在别人忽视的结构变化里。", author: "投资与战略实践共识" },
  { text: "如果一家公司什么都想做，它最终什么都做不强。", author: "管理实践共识" },
  { text: "长期来看，最重要的不是你看到了什么，而是你坚持了什么。", author: "长期主义实践共识" },
  { text: "战略思维要求我们既抬头看天，也低头布阵。", author: "组织战略实践共识" }
];

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const quoteIndex = document.getElementById("quoteIndex");
const quoteDots = document.getElementById("quoteDots");
const nextQuoteBtn = document.getElementById("nextQuoteBtn");

const DAY_IN_MS = 24 * 60 * 60 * 1000;
const baseDate = new Date("2026-01-01T00:00:00");
const today = new Date();
const dayOffset = Math.floor((today - baseDate) / DAY_IN_MS);
const orderedQuotes = quotes.map((_, index) => quotes[(index + (dayOffset % quotes.length) + quotes.length) % quotes.length]);

let activeQuote = 0;
let quoteTimer;

function renderDots() {
  quoteDots.innerHTML = "";

  orderedQuotes.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = `quote-dot${index === activeQuote ? " active" : ""}`;
    dot.type = "button";
    dot.setAttribute("aria-label", `切换到第 ${index + 1} 条名言`);
    dot.addEventListener("click", () => {
      activeQuote = index;
      renderQuote();
      restartTimer();
    });
    quoteDots.appendChild(dot);
  });
}

function renderQuote() {
  const quote = orderedQuotes[activeQuote];
  quoteText.textContent = `“${quote.text}”`;
  quoteAuthor.textContent = quote.author;
  quoteIndex.textContent = `${String(activeQuote + 1).padStart(2, "0")} / ${String(orderedQuotes.length).padStart(2, "0")}`;

  [...quoteDots.children].forEach((dot, index) => {
    dot.classList.toggle("active", index === activeQuote);
  });
}

function nextQuote() {
  activeQuote = (activeQuote + 1) % orderedQuotes.length;
  renderQuote();
}

function restartTimer() {
  clearInterval(quoteTimer);
  quoteTimer = setInterval(nextQuote, 6000);
}

nextQuoteBtn.addEventListener("click", () => {
  nextQuote();
  restartTimer();
});

renderDots();
renderQuote();
restartTimer();
