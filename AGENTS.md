# AGENTS.md — fraction-add-subtract

## 開始前必讀

1. 讀本資料夾 `CLAUDE.md`。
2. 讀本資料夾 `handoff.md`。
3. 遵守上層與全域規則。

## 專案定位

- 異分母分數加減法互動工具。
- 技術：純 HTML + CSS + Canvas + 原生 JS。
- 測試：`node fraction-core.test.js`。

## 修改規則

- 修改既有檔案前先備份 `.bak`。
- 改分數核心邏輯時必跑 `node fraction-core.test.js`。
- 保持 GitHub Pages 靜態部署。

## 結束時

更新本資料夾固定文件；核心邏輯改動需記錄測試結果。
