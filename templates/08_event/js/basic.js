// ===========================
// 1. addEventListener() の書き方
// ===========================
// 要素を取得する
const counterText = document.getElementById("counterText");
const countButton = document.getElementById("countButton");
const resetButton = document.getElementById("resetButton");
let count = 0;

// イベント名と、実行する関数を登録する
// TODO: countButton に "click" イベントを登録
countButton.addEventListener("", () => {
    count++;
    counterText.textContent = count;
});


// TODO: resetButton に addEventListener() を追加し "click" イベントを登録
count = 0;
counterText.textContent = count;


// ===========================
// 2. 関数の渡し方
// ===========================
const greetLog = document.getElementById("greetLog");
const arrowButton = document.getElementById("arrowButton");
const namedButton = document.getElementById("namedButton");

// アロー関数をその場で書く
// TODO: アロー関数を追加
// TODO: greetLog.textContent に "アロー関数が実行されました" を代入
arrowButton.addEventListener("click")


// 名前を付けた関数を渡す
function showNamed() {
    greetLog.textContent = "名前付き関数が実行されました";
}
// TODO: namedButton に "click" イベントを登録し、showNamed を渡す
// 注意: showNamed に () を付けない


// ===========================
// 3. mouseover / mouseout
// ===========================
const hoverBox = document.getElementById("hoverBox");

// TODO: hoverBox に "mouseover" イベントを登録
hoverBox.addEventListener("", () => {
    hoverBox.textContent = "マウスが入りました！";
    hoverBox.style.backgroundColor = "#fde68a";
});

// TODO: hoverBox に "mouseout" イベントを登録
hoverBox.addEventListener("", () => {
    hoverBox.textContent = "ここにマウスを乗せてください";
    hoverBox.style.backgroundColor = "#f1f5f9";
});

// ===========================
// 4. input / change
// ===========================
const nameInput = document.getElementById("nameInput");
const inputLog = document.getElementById("inputLog");
const changeLog = document.getElementById("changeLog");

// TODO: nameInput に "input" イベントを登録（1文字入力するたびに実行）
// TODO: inputLog.textContent に `input：${nameInput.value}` を代入
nameInput.addEventListener("", () => {
    inputLog.textContent = `input：`;
});

// TODO: nameInput に "change" イベントを登録（入力を確定したときに実行）
// TODO: changeLog.textContent に `change：${nameInput.value}` を代入
nameInput.addEventListener("", () => {
    changeLog.textContent = `change：`;
});


// ===========================
// 5. keydown（キーボード）
// ===========================
const player = document.getElementById("player");
const keyLog = document.getElementById("keyLog");
let playerX = 120;

// TODO: document に "keydown" イベントを登録（引数 event を受け取る）
document.addEventListener("", (event) => {
    // TODO: event.key を表示
    keyLog.textContent = `押したキー：`;
    // TODO: event.key が "ArrowLeft" なら playerX を 20 減らす
    if (false) {
        playerX -= 20;
    }
    // TODO: event.key が "ArrowRight" なら playerX を 20 増やす
    if (false) {
        playerX += 20;
    }
    // playerX を 0 〜 240 の範囲におさめる
    playerX = Math.max(0, Math.min(240, playerX));
    player.style.left = `${playerX}px`;
});


// ===========================
// 6. イベントオブジェクト
// ===========================
const eventLog = document.getElementById("eventLog");

function handleClick(event) {
    // TODO: event.target.id を取得して eventId に代入
    const eventId = "";
    // TODO: event.type を取得して eventType に代入
    const eventType = "";
    eventLog.textContent = `押されたのは ${eventId}、イベントの種類は ${eventType}`;
}

// 3つのボタンに、同じ関数を登録する
// TODO: querySelectorAll(".eventBtn") の結果を、変数 buttons に代入
const buttons = [];

buttons.forEach((btn) => {
    // TODO: btn に "click" イベントを登録し、handleClick を渡す
    btn.addEventListener();
});

// ===========================
// 7. 複数のリスナー
// ===========================
const multiButton = document.getElementById("multiButton");
const multiLog = document.getElementById("multiLog");
let multiCount = 0;

// multiButton に "click" イベントを登録（1つ目）
multiButton.addEventListener("", () => {
    multiCount++;
    multiLog.textContent = `クリック ${multiCount} 回目`;
});


// multiButton に "click" イベントを登録（2つ目）
multiButton.addEventListener("", () => {
    multiButton.classList.toggle("bg-emerald-600");
    multiButton.classList.toggle("bg-sky-600");
});