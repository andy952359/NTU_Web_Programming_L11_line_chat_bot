// All course content in one place — edit here to update bot responses.

export const COURSE = {
  classInfo: {
    title: '📋 課程資訊',
    lines: [
      '【課程名稱】網路服務程式設計（Web Programming）',
      '【開課系所】台大電機系 / 黃鐘揚教授（Ric）',
      '【上課時間】每週二 & 四（詳見台大課程網）',
      '【上課地點】電機二館 ED202',
      '【上課形式】實體授課為主，課程資料公開於 Notion',
      '【語言】中文授課，部分投影片為英文',
    ],
    notionUrl: 'https://ric2k1.notion.site/00-Course-Introduction-23b0e6ef618280bb9e9fc19853fc67ab',
  },

  instructor: {
    title: '👨‍🏫 講師介紹 — Ric（黃鐘揚教授）',
    lines: [
      '台大電機系副教授',
      '研究領域：電腦輔助設計（CAD）、演算法',
      '同時也是一位活躍的軟體工程師與創業者',
      '開設本課程是因為希望讓同學在學校就能接觸業界真實的網路開發技術',
    ],
    notionUrl: 'https://ric2k1.notion.site/00-Course-Introduction-23b0e6ef618280bb9e9fc19853fc67ab',
  },

  whyCourse: {
    title: '💡 為什麼開這門課？',
    lines: [
      '1. 台灣大學生普遍缺乏實際開發網路服務的經驗',
      '2. 學術課程與業界需求之間存在落差',
      '3. 希望讓同學畢業前就能建立出真實可用的網路應用程式',
      '4. 課程採用業界主流技術堆疊，讓學習馬上能應用',
    ],
  },

  requirements: {
    title: '📌 課程要求（Prerequisites）',
    lines: [
      '✅ 具備基本程式能力（任何語言皆可）',
      '✅ 有使用過 terminal / command line',
      '✅ 願意花時間自學與除錯',
      '⚠️  不要求 Web 開發經驗',
      '⚠️  不要求 JavaScript 經驗（但有的話更好）',
      '❌  期待老師帶著你寫每一行 code → 這門課不適合你',
    ],
  },

  schedule: [
    { week: 'L01', title: 'Course Intro & Web Basics', desc: 'HTML, CSS, HTTP 基礎' },
    { week: 'L02', title: 'JavaScript Basics', desc: 'JS 語法、DOM 操作' },
    { week: 'L03', title: 'React Basics', desc: 'Component、Props、State' },
    { week: 'L04', title: 'React Advanced', desc: 'Hooks、useEffect、Context' },
    { week: 'L05', title: 'Next.js Basics', desc: 'App Router、SSR、SSG' },
    { week: 'L06', title: 'Database & Prisma', desc: 'PostgreSQL、ORM 基礎' },
    { week: 'L07', title: 'Authentication', desc: 'NextAuth、JWT、Session' },
    { week: 'L08', title: 'REST API Design', desc: 'API Route Handler、CRUD' },
    { week: 'L09', title: 'Real-time & WebSocket', desc: 'Socket.io、即時通訊' },
    { week: 'L10', title: 'Deployment & CI/CD', desc: 'Vercel、GitHub Actions' },
  ],

  homework: {
    title: '📝 作業說明',
    lines: [
      '共約 5~6 次作業，每次涵蓋當週主題',
      '作業以實作為主，需上傳至 GitHub 並附上 Demo 影片或部署連結',
      '遲交扣分，超過一週不收',
      '嚴禁抄襲，發現一律零分且通報系辦',
      '作業總分佔學期成績 40%',
    ],
  },

  finalProject: {
    title: '🚀 期末專案',
    lines: [
      '2~4 人一組，自訂題目，建立一個完整的網路應用程式',
      '需包含：前端 UI、後端 API、資料庫、部署上線',
      '期末 Demo Day：每組 10 分鐘 Demo + Q&A',
      '評分標準：技術完整度、創意、UI/UX、簡報表達',
      '期末專案佔學期成績 40%',
    ],
  },

  grading: {
    title: '🎯 評分方式',
    items: [
      { label: '作業', percent: '40%' },
      { label: '期末專案', percent: '40%' },
      { label: '出席 & 課堂參與', percent: '10%' },
      { label: 'Bonus（助教評定）', percent: '10%' },
    ],
  },

  suggestions: {
    title: '💬 修課建議',
    lines: [
      '🔹 每週至少花 6~10 小時在課程與作業上',
      '🔹 遇到問題先自己查，查不到再問助教',
      '🔹 善用 Google、MDN、ChatGPT 等工具',
      '🔹 盡早開始期末專案，不要拖到最後兩週',
      '🔹 組員溝通很重要，盡早分工',
    ],
    checklistLines: [
      '📌 確認修課後，請儘速完成：',
      '1. 加入課程 Discord Server',
      '2. 填寫選課問卷',
      '3. 設定好開發環境（Node.js、VSCode、Git）',
    ],
  },
};
