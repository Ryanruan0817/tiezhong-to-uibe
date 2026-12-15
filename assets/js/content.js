/* =========================================================
   数据文件：想改分数、专业或往年数据，改这里就够了。
   数据截至 2026 年 12 月，来源见页面底部“数据与说明”。
   ========================================================= */
window.SITE_DATA = {
  updated: '2026-12-15',

  /* 2026 年辽宁普通类本科批 · 对外经济贸易大学投档最低分
     来源：辽宁招生考试之窗（官方） */
  admission: {
    sourceName: '辽宁招生考试之窗',
    sourceUrl: 'https://www.lnzsks.com/newsinfo/IMS_20260721_46232_GlYkFBqUyV.htm',
    sourceTitle: '辽宁省 2026 年普通高等学校招生录取普通类本科批投档最低分',
    /* 条形图刻度范围 */
    scaleMin: 595,
    scaleMax: 650,
    physics: {
      label: '物理学科类',
      short: '物理类',
      normalRange: [629, 640],
      rows: [
        { major: '经济学类', detail: '国际经济与贸易、财政学、税收学', note: '分流时专业任选', score: 633, category: 'normal' },
        { major: '金融工程', detail: '大类招生', note: '项目选拔进入，分流时专业任选', score: 634, category: 'normal' },
        { major: '金融工程（量化金融实验班）', detail: '', note: '', score: 640, category: 'normal' },
        { major: '金融学（鸿儒金融人才培养实验班）', detail: '', note: '', score: 632, category: 'normal' },
        { major: '工商管理类', detail: '会计学、财务管理、人力资源管理、市场营销、工商管理', note: '含北邮联合学士学位项目；项目选拔进入，分流时专业任选', score: 637, category: 'normal' },
        { major: '法学（涉外型卓越经贸法律人才实验班）', detail: '', note: '', score: 637, category: 'normal' },
        { major: '法学类', detail: '法学、法学（大数据双学士学位项目）', note: '', score: 635, category: 'normal' },
        { major: '数据科学与大数据技术', detail: '大类招生', note: '项目选拔进入，分流时专业任选', score: 629, category: 'normal' },
        { major: '精算学', detail: '', note: '选拔进入双学士学位项目或实验班', score: 629, category: 'normal' },
        { major: '金融数学', detail: '', note: '', score: 629, category: 'normal' },
        { major: '经济统计学', detail: '', note: '', score: 630, category: 'normal' },
        { major: '数据科学与大数据技术（中外合作办学）', detail: '', note: '', score: 602, category: 'sino' },
        { major: '保险学（中外合作办学）', detail: '', note: '', score: 608, category: 'sino' },
        { major: '精算学（中外合作办学）', detail: '', note: '', score: 618, category: 'sino' },
        { major: '公共管理类', detail: '海关管理、行政管理、公共事业管理、文化产业管理', note: '教育部高校专项计划', score: 627, category: 'special' }
      ]
    },
    history: {
      label: '历史学科类',
      short: '历史类',
      normalRange: [631, 642],
      rows: [
        { major: '金融学类', detail: '金融学、金融学（国际金融与市场）、经济与金融、投资学、保险学', note: '', score: 631, category: 'normal' },
        { major: '经济学类', detail: '国际经济与贸易、财政学、税收学', note: '分流时专业任选', score: 634, category: 'normal' },
        { major: '国际经济与贸易（国际组织人才基地班）', detail: '', note: '', score: 640, category: 'normal' },
        { major: '工商管理类', detail: '会计学、财务管理、人力资源管理、市场营销、工商管理', note: '含北邮联合学士学位项目；项目选拔进入，分流时专业任选', score: 637, category: 'normal' },
        { major: '法学（涉外型卓越经贸法律人才实验班）', detail: '', note: '', score: 642, category: 'normal' },
        { major: '法学类', detail: '法学、法学（大数据双学士学位项目）', note: '', score: 639, category: 'normal' },
        { major: '保险学', detail: '全部进入法学双学士学位项目', note: '', score: 632, category: 'normal' },
        { major: '海关管理（海关与大数据应用拔尖人才实验班）', detail: '', note: '', score: 637, category: 'normal' },
        { major: '保险学（中外合作办学）', detail: '', note: '', score: 617, category: 'sino' },
        { major: '外国语言文学类', detail: '商务英语、翻译、英语，含双学士学位项目', note: '教育部高校专项计划', score: 612, category: 'special' }
      ]
    }
  },

  /* 近三年普通批投档最低分区间（不含高校专项计划与中外合作办学） */
  past: [
    { year: '2026', history: '631 – 642', physics: '629 – 640', note: '辽宁招生考试之窗；普通批，不含专项与中外合作办学' },
    { year: '2025', history: '629 – 644', physics: '627 – 646', note: '对外经济贸易大学录取查询页；中外合作办学 599 – 616' },
    { year: '2024', history: '634 – 646', physics: '642 – 660', note: '辽宁招生考试之窗；普通批' }
  ]
};
