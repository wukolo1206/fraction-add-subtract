---
project: fraction-add-subtract
category: 學科工具集
status: 穩定
version: "子專案文件初始化 2026-05-26"
url: https://wukolo1206.github.io/fraction-add-subtract/
next_action: 視需要執行 fraction-core.test.js 並確認 GitHub Pages
updated: 2026-05-26
---

# CLAUDE.md — fraction-add-subtract

異分母分數加減法四步驟互動教學工具。

## 技術框架

- 純 HTML + CSS + Canvas + 原生 JavaScript
- `fraction-core.js` 放核心計算
- `fraction-core.test.js` 放 Node 測試
- GitHub Pages 靜態部署

## 主要檔案

- `index.html`：互動主頁
- `fraction-core.js`：分數核心邏輯
- `fraction-core.test.js`：核心測試

## 不能動的地方

- 通分、加減、負數防呆與分子 clamp 是核心邏輯，改動後必測。

## 部署後驗證清單

- `node fraction-core.test.js`
- 開啟 GitHub Pages 首頁。
- 例題 `1/2 + 1/4` 可進到通分與計算。
- 非倍數分母與負數結果有防呆提示。
