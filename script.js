'use strict';

const elA = document.getElementById('numA');
const elB = document.getElementById('numB');
const elC = document.getElementById('numC');

const answerInput = document.getElementById('answerInput');
const submitBtn = document.getElementById('submitBtn');

const resultPanel = document.getElementById('resultPanel');
const statusText = document.getElementById('statusText');
const yourAnswerText = document.getElementById('yourAnswerText');
const correctAnswerText = document.getElementById('correctAnswerText');
const step1Text = document.getElementById('step1Text');
const step2Text = document.getElementById('step2Text');

let a = 0, b = 0, c = 0;

function genDigit() {
  // 0 ~ 9
  return Math.floor(Math.random() * 10);
}

function setNewProblem() {
  a = genDigit();
  b = genDigit();
  c = genDigit();

  elA.textContent = String(a);
  elB.textContent = String(b);
  elC.textContent = String(c);

  // reset UI state
  answerInput.value = '';
  submitBtn.disabled = true;
  hideResult();
  answerInput.focus();
}

function isAllDigits(text) {
  return /^[0-9]+$/.test(text);
}

function hideResult() {
  resultPanel.classList.add('hidden');
  statusText.textContent = '';
  yourAnswerText.textContent = '-';
  correctAnswerText.textContent = '-';
  step1Text.textContent = '';
  step2Text.textContent = '';
}

function showResult({ correctSum, userAnswer, correct }) {
  resultPanel.classList.remove('hidden');

  statusText.textContent = correct ? '✅ 正確！' : '❌ 錯誤，再看看怎麼算～';
  yourAnswerText.textContent = String(userAnswer);
  correctAnswerText.textContent = String(correctSum);

  const x = a + b;
  step1Text.textContent = `${a} + ${b} = ${x}`;
  step2Text.textContent = `${x} + ${c} = ${correctSum}`;
}

function handleSubmit() {
  const raw = answerInput.value.trim();
  if (raw === '' || !isAllDigits(raw)) return; // guard

  const userAnswer = parseInt(raw, 10);
  const correctSum = a + b + c;
  const correct = userAnswer === correctSum;

  showResult({ correctSum, userAnswer, correct });
}

// 只允許數字輸入：如果輸入含非數字，就把它們拿掉
answerInput.addEventListener('input', () => {
  const original = answerInput.value;
  const filtered = original.replace(/[^0-9]/g, '');
  if (original !== filtered) answerInput.value = filtered;

  const raw = answerInput.value.trim();
  submitBtn.disabled = !(raw !== '' && isAllDigits(raw));

  // 若使用者改動輸入，結果先隱藏（避免小朋友以為結果跟著變）
  if (!resultPanel.classList.contains('hidden')) {
    hideResult();
  }
});

// Enter 送出
answerInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  if (submitBtn.disabled) return; // 空白或不合法不送出
  handleSubmit();
});

submitBtn.addEventListener('click', handleSubmit);

// 初始化：進頁面就出一題
setNewProblem();

// 你如果之後想加「下一題」按鈕，直接呼叫 setNewProblem() 即可。
