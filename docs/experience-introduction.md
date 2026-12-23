# ToneRelay 使用说明

## 工具介绍

### 让 Agent 在 Lightroom 里选片、调色

ToneRelay 在本机连接 Agent 和 Lightroom Classic。用对话调整照片，直接在聊天里看结果。

## 修图实例

也可以从画廊下载 Reef 的风格包，把参考图和说明交给 Agent。

<!-- comparison-content:start -->
```json
{
  "note": "实拍案例来自作者的 Lightroom 操作和对话记录。",
  "sceneEntries": [
    {
      "name": "看目录",
      "prompt": "看看我选中了哪张照片。"
    },
    {
      "name": "选片",
      "prompt": "按构图打星，保留已有标记。"
    },
    {
      "name": "仿色",
      "prompt": "参考这张图调色，肤色保持自然。"
    }
  ],
  "shots": {
    "sliders": {
      "alt": "Lightroom Classic 显影界面中的山景照片与右侧调色滑块",
      "caption": "显影参数"
    },
    "masks": {
      "alt": "Lightroom Classic 中的山景照片与蒙版调整面板",
      "caption": "局部蒙版"
    },
    "landscape": {
      "alt": "Lightroom Classic 中的草地风景照片与显影参数面板",
      "caption": "调整后预览"
    },
    "refine": {
      "alt": "Agent 对话截图：用户看过第一版后要求提亮过黑的暗部并留意色调，Agent 带回第二版结果",
      "caption": "第二轮调整"
    },
    "loupe": {
      "alt": "Lightroom Classic 放大视图与底部胶片网格，逐张浏览照片",
      "caption": "放大检查细节"
    },
    "grid": {
      "alt": "Lightroom Classic 目录网格中同一组人像照片的缩略图",
      "caption": "整组缩略图"
    },
    "compare": {
      "alt": "Lightroom Classic 比较视图中并排显示两张人像照片",
      "caption": "两张并排比较"
    },
    "rating": {
      "alt": "Agent 对话截图：对整组照片逐张评分，返回星级分布并写回目录",
      "caption": "星级分布"
    },
    "color": {
      "alt": "Agent 对话截图：用户给出 9 张参考图与修图目标，Agent 按每张照片的光线分别选择参考图，完成 14 张浓郁风格修图并逐张带回渲染预览",
      "caption": "9 张参考图，14 张成片"
    },
    "mask": {
      "alt": "Agent 对话截图：用户要求分别调整人物与整体画面，Agent 使用全局参数和主体蒙版，返回原图与虚拟副本对比及实际参数回读",
      "caption": "人物补光前后"
    }
  },
  "first": {
    "number": "01",
    "label": "对话修图",
    "title": "看完预览，接着改",
    "description": "告诉 Agent 想怎么调。它会在虚拟副本上修改，原片保持不变。",
    "beforeLabel": "Lightroom",
    "beforeTitle": "调整滑块和蒙版",
    "afterLabel": "对话",
    "afterTitle": "看图后继续微调"
  },
  "batch": {
    "number": "02",
    "label": "批量选片",
    "title": "按你的标准打星、标旗",
    "description": "Agent 逐张查看照片，把星级和旗标写回 Lightroom。",
    "beforeLabel": "Lightroom",
    "beforeTitle": "浏览和比较照片",
    "afterLabel": "对话",
    "afterTitle": "查看评分结果"
  },
  "computer": {
    "number": "03",
    "label": "局部光影",
    "title": "让 Agent 直接在 Lightroom 里画蒙版",
    "description": "沿发束和肩线补一点光。画笔大小、羽化和流量都能调。",
    "beforeLabel": "主体蒙版",
    "beforeTitle": "单独提亮人物，保留背景层次",
    "afterLabel": "参考图仿色",
    "afterTitle": "按每张照片的光线挑选参考图"
  }
}
```
<!-- comparison-content:end -->
