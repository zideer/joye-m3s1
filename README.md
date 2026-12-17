# joye-m3s1

《佳宜时光》初三上学期（M3-S1），35 篇原创儿童校园成长故事。初中篇第五册，骨架来自 joye-m2s2。

## 这一册讲什么

- 九月一日开学，韩梅在黑板左上角写下两个字——配速。不抢跑，不掉队，按自己的节奏跑完初三这一年。化学课第一次点开酒精灯，朱老师说：现象不会撒谎。
- 九月：白露、教师节、秋分（影子又回到一米一）、中秋、九月月考。
- 十月：国庆、寒露、第一次月考成绩、体育中考项目公布、霜降、家长会、六个人的小聚会。
- 十一月：立冬的饺子、期中考试、小雪腌萝卜、一次冬夜里的低谷、冬季长跑启动。
- 十二月：大雪、八百米模拟测试、冬至（影子最长，饺子最暖）、最后一个元旦联欢会、跨年、小寒。
- 一月：复习周、期末考试、大寒、成绩、休业式——寒假开始。
- 这一册的主题是“配速”：每一圈都算数，把年终跑成自己的。

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5189
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4189
```
