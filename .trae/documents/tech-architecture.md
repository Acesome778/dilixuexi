# 技术架构文档 - 走进国家教育应用

## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A["React 18 + TypeScript"]
        B["Vite 构建工具"]
        C["Tailwind CSS 样式"]
        D["React Router 路由"]
        E["Zustand 状态管理"]
    end

    subgraph "数据层"
        F["静态JSON数据 - 国家知识点"]
        G["静态JSON数据 - 练习题库"]
        H["SVG地图资源"]
        I["图片资源"]
    end

    A --> D
    A --> E
    A --> C
    B --> A
    A --> F
    A --> G
    A --> H
    A --> I
```

纯前端应用，无需后端服务。所有数据以静态JSON文件形式存储在前端项目中。

## 2. 技术说明
- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS@3
- **路由**：react-router-dom@6
- **状态管理**：Zustand
- **地图方案**：SVG矢量地图，内嵌国家路径数据
- **图标**：lucide-react
- **后端**：无
- **数据库**：无，使用静态JSON数据

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 首页，交互式世界地图 |
| `/country/:id` | 国家知识点页面，id为国家英文标识（japan/egypt/france/russia/usa/australia/brazil） |
| `/quiz` | 练习题首页，选择难度 |
| `/quiz/:level` | 答题页面，level为难度（basic/medium/advanced） |

## 4. 数据结构定义

### 4.1 国家数据结构
```typescript
interface CountryData {
  id: string;           // 国家英文标识
  name: string;         // 国家中文名
  nameEn: string;       // 国家英文名
  mapPath: string;      // SVG地图路径数据
  mapCenter: [number, number]; // 地图中心坐标
  knowledge: {
    location: KnowledgeSection;    // 地理位置
    terrain: KnowledgeSection;     // 地形地势
    climate: KnowledgeSection;     // 气候特征
    rivers: KnowledgeSection;      // 主要河流
    humanities: KnowledgeSection;  // 人文地理
  };
  images: {
    location: string;    // 地理位置图片URL
    terrain: string;     // 地形地势图片URL
    climate: string;     // 气候特征图片URL
    rivers: string;      // 主要河流图片URL
    humanities: string;  // 人文地理图片URL
  };
}

interface KnowledgeSection {
  title: string;
  content: string;       // 支持换行的详细内容
  subItems?: {
    label: string;
    content: string;
  }[];
}
```

### 4.2 练习题数据结构
```typescript
interface QuizQuestion {
  id: number;
  level: 'basic' | 'medium' | 'advanced';
  type: 'choice' | 'fill' | 'short';
  country: string;       // 关联国家
  question: string;
  options?: string[];    // 选择题选项
  answer: string;
  explanation: string;
}
```

## 5. 项目目录结构

```
src/
├── components/
│   ├── Navbar.tsx           # 导航栏
│   ├── WorldMap.tsx         # 世界地图组件
│   ├── CountryHighlight.tsx # 国家高亮区域
│   ├── KnowledgeNav.tsx     # 知识分类导航
│   ├── ImagePanel.tsx       # 左侧图片面板
│   ├── TextPanel.tsx        # 右侧文字面板
│   ├── QuizCard.tsx         # 题目卡片
│   ├── QuizOption.tsx       # 选择题选项
│   ├── AnswerExplanation.tsx # 答案解析折叠面板
│   └── ProgressBar.tsx      # 进度条
├── pages/
│   ├── HomePage.tsx         # 首页
│   ├── CountryPage.tsx      # 国家知识点页
│   ├── QuizPage.tsx         # 练习题首页
│   └── QuizPlayPage.tsx     # 答题页
├── data/
│   ├── countries.ts         # 七国知识点数据
│   └── quizzes.ts           # 300道练习题数据
├── store/
│   └── useAppStore.ts       # Zustand全局状态
├── hooks/
│   └── useQuiz.ts           # 练习题相关逻辑hook
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 关键技术方案

### 6.1 SVG世界地图方案
- 使用简化的SVG世界地图，仅保留七大洲轮廓和七个目标国家的详细路径
- 每个国家使用独立的`<path>`元素，通过CSS类控制高亮效果
- 使用`viewBox`实现地图的缩放和自适应
- hover效果通过CSS transition实现，点击通过React事件处理

### 6.2 图片方案
- 使用API生成对应主题的教育图片（地形图、气候图等）
- 图片通过URL参数动态获取，按国家+知识分类组合
- 图片切换使用CSS opacity过渡动画

### 6.3 练习题随机算法
- 从对应难度的100道题库中使用Fisher-Yates洗牌算法
- 取前10道作为本次练习题目
- 每次进入重新洗牌，确保题目不重复且随机
