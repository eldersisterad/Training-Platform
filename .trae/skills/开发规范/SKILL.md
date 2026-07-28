---
name: 开发规范
description: 项目专属前端开发约束规则，智能体所有代码编写、组件添加、代码审核、代码修改、答疑优化，必须严格遵循以下全部规则。
---

# 项目架构
1. 采用vite+ts 构建 
2. react 作为前端框架
3. tailwindcssV3.4.17 作为css 框架
4. 图标使用lucide-react 图标库
5. 模拟数据需要图片地址占位的，用户头像相关，使用https://pravatar.cc/ 生成随机头像,其余图片占位使用https://picsum.photos/ 生成随机图片

# 样式规范
1. 禁止在Vue单文件内编写任意css/scss样式，禁止添加style标签、禁止使用行内style属性 
2. 全局样式在styles/index.scss 中定义
3. 样式命名采用短横线式

# 组件规范
1. 全局通用ui组件使用shadcn-ui 组件库,通过pnpm dlx shadcn@2.3.0 add XXX进行安装,组件不满足需求时，可使用其他支持tailwindcss的组件库，都不满足则在components 目录下自定义组件，但必须遵循tailwindcss 规范，
3. 组件命名采用驼峰式

# 编码规范
1. 组件方法要清晰标明 方法作用
2. 公共方法应该在utils 目录下定义
3. 全局变量在const/index.ts 中定义 
4. 图片资源放在assets/images 
5. API接口方法必须以request开头,回调方法必须以handle开头，其他方法命名采用驼峰式
6. 路由页面组件在pages目录下定义，根据路由层级文件夹，页面组件命名采用驼峰式 必须以Page结尾