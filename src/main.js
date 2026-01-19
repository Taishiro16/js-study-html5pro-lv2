const domText = document.getElementById("dom-text");
const domButton = document.getElementById("dom-button");

const asyncText = document.getElementById("async-text");
const asyncButton = document.getElementById("async-button");

const storageInput = document.getElementById("storage-input");
const storageSave = document.getElementById("storage-save");
const storageLoad = document.getElementById("storage-load");
const storageClear = document.getElementById("storage-clear");
const storageResult = document.getElementById("storage-result");

const fetchButton = document.getElementById("fetch-button");
const fetchResult = document.getElementById("fetch-result");

const STORAGE_KEY = "html5pro-lv2-demo";

function updateDomText() {
  const now = new Date().toLocaleTimeString();
  domText.textContent = `クリックされました: ${now}`;
}

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function updateAsyncText() {
  asyncText.textContent = "待機中...";
  await wait(1000);
  asyncText.textContent = "1秒経過";
}

function saveStorage() {
  const value = storageInput.value.trim();
  if (!value) {
    storageResult.textContent = "空のため保存しません";
    return;
  }
  localStorage.setItem(STORAGE_KEY, value);
  storageResult.textContent = `保存: ${value}`;
}

function loadStorage() {
  const value = localStorage.getItem(STORAGE_KEY);
  storageResult.textContent = value ? `読み込み: ${value}` : "未保存";
}

function clearStorage() {
  localStorage.removeItem(STORAGE_KEY);
  storageResult.textContent = "削除しました";
}

async function readJson() {
  fetchResult.textContent = "読み込み中...";
  try {
    const response = await fetch("data/sample.json");
    if (!response.ok) {
      throw new Error(`status ${response.status}`);
    }
    const data = await response.json();
    fetchResult.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    fetchResult.textContent = `エラー: ${error.message}`;
  }
}

domButton.addEventListener("click", updateDomText);
asyncButton.addEventListener("click", updateAsyncText);
storageSave.addEventListener("click", saveStorage);
storageLoad.addEventListener("click", loadStorage);
storageClear.addEventListener("click", clearStorage);
fetchButton.addEventListener("click", readJson);
