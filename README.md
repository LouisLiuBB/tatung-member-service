# tatung-member-service

專案主體位於 `myapp/`，已啟用 TypeScript。
Docker 啟動後由 PM2 接管程序，並支援「更新程式自動編譯 + 重啟」：`git pull` 後即會自動生效，不需要重新 build image。

Dockerfile 會把 `myapp/` 複製到容器 `/app/myapp`，並用 `pm2-runtime` 直接啟動 `./bin/www.ts`：
- `pm2-runtime start ./bin/www.ts --interpreter ./node_modules/.bin/tsx --watch`
- 變更程式碼會觸發 PM2 重啟，達成自動編譯/重啟

## 功能重點
- Express + TypeScript
- 專案目錄：`myapp/`
- Docker 啟動後由 PM2 管理程序
- 程式更新自動編譯、變更自動重啟
- `docker-compose` 掛載 `myapp/` 到容器，方便線上更新

## 需求
- Docker Desktop（或 Docker Engine + Compose plugin）

## TS 執行方式（重點）
要達到「更新程式自動編譯」，請確保 `myapp/package.json` 的 `start` 會直接執行 TS，例如：
```json
{
  "scripts": {
    "start": "tsx src/index.ts"
  }
}
```

若 `start` 依賴 `tsx` / `ts-node` 等執行器，請放在 `dependencies`（不是 `devDependencies`），避免正式環境 `NODE_ENV=production` 時被略過。
若你偏好先編譯到 `dist/`，就需要在更新後跑 build；不建議用在「git pull 自動生效」的模式。

## 專案結構
```
.
├── Dockerfile
├── docker-compose.yml
├── docker-compose.prod.yml
└── myapp
    ├── app.ts
    ├── bin
    │   └── www.ts
    ├── routes
    ├── public
    ├── views
    ├── tsconfig.json
    └── package.json
```

## 測試環境如何開發（開發/測試）
1. 啟動（首次需 build）
```bash
docker compose up --build
```

2. 驗證
```bash
curl http://localhost:3000/health
```

3. 開發更版（不重建 image）
直接修改 `myapp/` 內的程式碼，PM2 會監看變更並自動編譯/重啟。

若更新依賴（`myapp/package.json`）：
```bash
docker compose exec app npm install
```

第一次啟動若 `node_modules` 還不存在，容器會自動執行 `npm install`。

## 測試
目前未建立自動化測試。建議先用健康檢查與端點測試：
```bash
curl http://localhost:3000/
curl http://localhost:3000/health
```

未來若加入測試，可在 `myapp/package.json` 新增 `test` script，並在容器內執行：
```bash
docker compose exec app npm test
```

## 正式環境如何部署（簡化版）
```bash
docker compose -f docker-compose.prod.yml up -d --build
```

## 正式環境如何更版（你只需要 git pull）
前提：正式環境已用 `docker-compose.prod.yml` 啟動，且 PM2 監看已開啟。

1. 更新代碼
```bash
git pull
```

2. 完成
PM2 會偵測檔案變更並自動編譯/重啟服務，不需要重新 build image。

若依賴有變動：
```bash
docker compose -f docker-compose.prod.yml exec app npm install
```

## Express Generator（參考指令）
若要用官方範本初始化新專案：
```bash
npx express-generator myapp --view=ejs
```

或全域安裝後使用：
```bash
npm install -g express-generator
express myapp --view=ejs
```

## 其他
- 服務監聽 `PORT`（預設 `3000`）
- `docker-compose.yml` / `docker-compose.prod.yml` 都會掛載 `./myapp:/app/myapp`，確保 `git pull` 後即時生效
