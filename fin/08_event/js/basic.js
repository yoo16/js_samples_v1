// ===========================
// 1. addEventListener() の書き方
// ===========================
// ① 要素を取得する
const counterText = document.getElementById("counterText");
const countButton = document.getElementById("countButton");
const resetButton = document.getElementById("resetButton");
let count = 0;

// ② イベント名と、実行する関数を登録する
countButton.addEventListener("click", () => {
    // ③ クリックされたときの処理
    count++;
    counterText.textContent = count;
});

resetButton.addEventListener("click", () => {
    count = 0;
    counterText.textContent = count;
});

// ===========================
// 2. 関数の渡し方
// ===========================
const greetLog = document.getElementById("greetLog");
const arrowButton = document.getElementById("arrowButton");
const namedButton = document.getElementById("namedButton");

// ① アロー関数をその場で書く
arrowButton.addEventListener("click", () => {
    greetLog.textContent = "アロー関数が実行されました";
});

// ② 名前を付けた関数を渡す
function showNamed() {
    greetLog.textContent = "名前付き関数が実行されました";
}
namedButton.addEventListener("click", showNamed); // () を付けない

// ===========================
// 3. mouseover / mouseout
// ===========================
const hoverBox = document.getElementById("hoverBox");

hoverBox.addEventListener("mouseover", () => {
    hoverBox.textContent = "マウスが入りました！";
    hoverBox.style.backgroundColor = "#fde68a";
});

hoverBox.addEventListener("mouseout", () => {
    hoverBox.textContent = "ここにマウスを乗せてください";
    hoverBox.style.backgroundColor = "#f1f5f9";
});

// ===========================
// 4. input / change
// ===========================
const nameInput = document.getElementById("nameInput");
const inputLog = document.getElementById("inputLog");
const changeLog = document.getElementById("changeLog");

// 1文字入力するたびに実行
nameInput.addEventListener("input", () => {
    inputLog.textContent = `input：${nameInput.value}`;
});

// 入力を確定したとき（Enter / フォーカスが外れたとき）に実行
nameInput.addEventListener("change", () => {
    changeLog.textContent = `change：${nameInput.value}`;
});

// ===========================
// 5. keydown（キーボード）
// ===========================
const player = document.getElementById("player");
const keyLog = document.getElementById("keyLog");
let playerX = 120;

// キーボードは、ページ全体（document）に登録する
document.addEventListener("keydown", (event) => {
    keyLog.textContent = `押したキー：${event.key}`;

    if (event.key === "ArrowLeft") playerX -= 20;
    if (event.key === "ArrowRight") playerX += 20;

    // 0 〜 240 の範囲におさめる
    playerX = Math.max(0, Math.min(240, playerX));
    player.style.left = `${playerX}px`;
});

// ===========================
// 6. イベントオブジェクト
// ===========================
const eventLog = document.getElementById("eventLog");

function handleClick(event) {
    // event.target: イベントが起きた要素 / event.type: イベントの種類
    eventLog.textContent = `押されたのは ${event.target.id}、イベントの種類は ${event.type}`;
}

// 3つのボタンに、同じ関数を登録する
document.querySelectorAll(".eventBtn").forEach((btn) => {
    btn.addEventListener("click", handleClick);
});

// ===========================
// 7. 複数のリスナー
// ===========================
const multiButton = document.getElementById("multiButton");
const multiLog = document.getElementById("multiLog");
let multiCount = 0;

// 同じ click に、2つ登録する
multiButton.addEventListener("click", () => {
    multiCount++;
    multiLog.textContent = `クリック ${multiCount} 回目`;
});

multiButton.addEventListener("click", () => {
    multiButton.classList.toggle("bg-emerald-600");
    multiButton.classList.toggle("bg-sky-600");
});
