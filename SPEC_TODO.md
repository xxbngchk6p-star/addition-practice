# 三個數字加法練習（規格與前端 TODO）

> 目標族群：約 9 歲小朋友（介面清楚、操作單純、同頁顯示回饋）

---

## 規格文件 v1

### 1) 目標
做一個單頁網頁，讓小朋友練習「三個個位數相加」，輸入答案後可立即知道對錯，並看到「一步一步」的解題過程。

### 2) 出題規則
- 題目由 3 個隨機整數組成：`a, b, c`
- 亂數範圍：**0～9（含 0 與 9）**
- **允許重複**
- **進入頁面就自動出一題**
- 同一題在「作答 → 顯示結果」的過程中 **題目必須固定不變**
- 顯示格式：`a + b + c =`

### 3) 輸入規則
- 答案輸入框：
  - **不可空白**
  - **只能輸入數字**（不允許負號、小數點、英文字母、符號）
- 送出方式：
  - 點擊「送出」按鈕
  - 或在輸入框按 **Enter**（效果等同送出）
- 若輸入框空白：
  - 「送出」按鈕 **disabled**
  - Enter **不可送出**（不做事）

### 4) 顯示結果（同頁）
- **不換頁**，同一頁顯示結果
- 送出後：
  - 顯示 ✅ 正確 或 ❌ 錯誤
  - 顯示「你的答案」與「正確答案」
  - 顯示解題步驟（如下）

### 5) 解題步驟（教學用，固定方法）
- 一律使用「由左到右逐步相加」
- **不要使用湊 10**、不要重新排列數字
- 固定顯示兩步：
  - Step 1：`a + b = x`
  - Step 2：`x + c = sum`

---

## 前端開發 TODO（對照規格）

### A. State / 資料
- [ ] `a, b, c`（題目數字）
- [ ] `answerText`（輸入框字串）
- [ ] `isSubmittable`（可送出：非空且全數字）
- [ ] `submitted`（是否已送出）
- [ ] `correctSum`（正確答案）
- [ ] `isCorrect`（對/錯）
- [ ] `steps`（Step1/Step2 文字）

### B. 初始化出題（進頁面就出一題）
- [ ] `genDigit()`：回傳 0~9
- [ ] 頁面載入時設定 `a,b,c`
- [ ] 同時重置：`answerText=""`, `submitted=false`, `steps=[]`

### C. 輸入限制（只能數字，不能空白）
- [ ] input 綁 `onChange`
- [ ] 過濾或拒絕非數字字元（regex：`/^[0-9]*$/`）
- [ ] `isSubmittable = answerText.trim() !== "" && /^[0-9]+$/.test(answerText)`

### D. 送出（按鈕 + Enter）
- [ ] 按鈕 `disabled = !isSubmittable`
- [ ] input 綁 `onKeyDown`：Enter 且 `isSubmittable` → `handleSubmit()`

### E. handleSubmit（同頁顯示結果）
- [ ] guard：不可送出就 return
- [ ] `userAnswer = parseInt(answerText, 10)`
- [ ] `correctSum = a + b + c`
- [ ] `x = a + b`
- [ ] `steps = ["Step 1: a + b = x", "Step 2: x + c = correctSum"]`
- [ ] `isCorrect = (userAnswer === correctSum)`
- [ ] `submitted=true`，顯示結果區

### F. UI 顯示控制
- [ ] `submitted=false`：結果區隱藏（或顯示提示文字）
- [ ] `submitted=true`：顯示 ✅/❌、你的答案、正確答案、Step1/Step2
- [ ] 確保送出後不會重新產生 `a,b,c`（題目固定）

---

## 檔案說明
- `index.html`：頁面結構
- `style.css`：畫面樣式（字體大、適合小朋友）
- `script.js`：亂數出題、輸入限制、Enter/按鈕送出、同頁顯示結果與解題步驟
