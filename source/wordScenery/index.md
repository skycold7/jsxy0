---
# 页面基础信息
title: 世界各地风景          # 相册标题
date: 2022-10-23 15:57:51   # 创建日期
updated: 2024-09-20 16:45:00 # 最后更新日期（记录相册内容更新时间）

# 页面布局与类型
type: "album_detail"         # 标识为相册详情页（主题会加载对应展示组件）
aside: false                 # 隐藏侧边栏，聚焦相册内容
top_img: false               # 不显示默认顶部图（避免与相册封面冲突）

# 相册详情专属配置
album_detail:
  cover: https://picsum.photos/id/10/1200/600 # 相册封面图（详情页顶部展示）
  description: "记录在全球各地旅行时拍摄的自然风光与城市景观" # 相册简介
  photo_count: 42            # 照片总数（可选，用于页面展示统计）
  sort: "date_desc"          # 照片排序方式（按拍摄日期倒序）
  layout: "masonry"          # 照片布局（masonry=瀑布流，grid=网格）
  show_exif: true            # 显示照片拍摄信息（如相机型号、地点等）

# 交互与SEO配置
comments: true               # 允许访客评论交流
description: "世界各地风景相册 - 包含42张全球自然风光与城市景观摄影作品" # SEO描述
---

