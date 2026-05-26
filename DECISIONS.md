# DECISIONS — fraction-add-subtract

## 核心邏輯與畫面分離

**選擇：** 將分數計算邏輯放在 `fraction-core.js`，畫面放在 `index.html`。
**原因：** 核心可用 Node 測試保護，畫面可維持靜態部署。
**棄選方案：** 全部寫在單一 HTML；會降低測試與維護性。
**生效版本：** 2026-05-26
