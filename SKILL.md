---
name: file-organizer-assistant
description: 智能文件整理助手 - AI驱动的文件管理工具
metadata:
  {
    "openclaw": {
      "emoji": "📁",
      "requires": { "bins": ["node"] },
      "homepage": "https://github.com/awei-98/file-organizer-assistant",
      "primaryEnv": "FILE_ORGANIZER_API_KEY"
    }
  }
---

# 文件整理助手

## 技能概述

智能文件整理助手是一个强大的文件管理工具，能够自动整理、分类和优化您的文件系统。通过AI智能识别和自动化处理，帮助您节省时间，提高工作效率。

## 功能特点

### 核心功能
1. **自动文件分类**: 根据文件类型、内容、时间自动分类
2. **智能重命名**: 按规则批量重命名文件
3. **重复文件检测**: 查找并处理重复文件
4. **文件格式转换**: 支持常见格式转换
5. **批量处理**: 一次性处理大量文件

### 高级功能
1. **自定义规则**: 支持用户自定义整理规则
2. **智能建议**: 根据使用习惯提供整理建议
3. **备份恢复**: 整理前自动备份，可随时恢复
4. **进度报告**: 生成详细的整理报告

## 使用方法

### 通过OpenClaw调用
```javascript
// 基本整理
await clawdbot.skills.fileOrganizerAssistant({
  action: "organize",
  path: "~/Downloads",
  rules: "by_type"
});

// 批量重命名
await clawdbot.skills.fileOrganizerAssistant({
  action: "rename",
  path: "~/Pictures",
  pattern: "vacation_{index}.jpg"
});

// 重复文件检测
await clawdbot.skills.fileOrganizerAssistant({
  action: "deduplicate",
  path: "~/Documents",
  strategy: "keep_newest"
});
```

### 参数说明
- `action`: 整理动作（organize, rename, deduplicate, convert, analyze）
- `path`: 要整理的目录路径
- `rules`: 整理规则（by_type, by_date, by_size, custom）
- `options`: 额外选项（备份、报告格式等）

## 定价策略

### 免费版
- 每日3次调用
- 最多10个文件/次
- 基础整理功能
- 社区支持

### 基础版（0.5元/次）
- 每日20次调用
- 最多50个文件/次
- 所有基础功能
- 重复文件检测
- 邮件支持

### 专业版（2元/次）
- 每日100次调用
- 无限文件数量
- 所有高级功能
- 自定义规则
- 优先技术支持
- 批量处理优化

## 技术实现

### 技术栈
- Node.js v18+
- 文件系统API
- 异步处理
- 错误处理和日志

### 性能特点
- 支持大文件处理
- 内存优化
- 并行处理
- 进度反馈

### 安全性
- 文件权限检查
- 操作前备份
- 输入验证
- 错误隔离

## 安装和配置

### 通过ClawdHub安装
```bash
clawdhub install file-organizer-assistant
```

### 配置示例（openclaw.json）
```json
{
  "skills": {
    "entries": {
      "file-organizer-assistant": {
        "enabled": true,
        "env": {
          "FILE_ORGANIZER_API_KEY": "your_api_key_here"
        },
        "config": {
          "defaultRules": "by_type",
          "autoBackup": true,
          "maxFileSize": "100MB",
          "concurrency": 5
        }
      }
    }
  }
}
```

## 常见问题

### Q: 技能安全吗？会删除我的文件吗？
A: 非常安全。所有操作前都会自动备份，并且有完善的错误处理机制。只有在用户确认的情况下才会进行删除操作。

### Q: 支持哪些文件格式？
A: 支持所有常见文件格式，包括文档、图片、视频、音频、压缩文件等。

### Q: 处理速度如何？
A: 采用并行处理技术，处理100个文件通常只需要几秒钟。

### Q: 如何查看整理报告？
A: 每次整理后都会生成详细的报告，包括处理文件数、节省空间、整理建议等。

### Q: 支持自定义整理规则吗？
A: 专业版支持完全自定义整理规则，可以根据您的需求定制。

## 更新日志

### v1.0.0 (2026-03-01)
- 初始版本发布
- 基础文件整理功能
- 重复文件检测
- 批量重命名

### 计划功能
- 云存储集成
- 团队协作功能
- 移动端支持
- 更多文件格式支持

## 支持与反馈

### 技术支持
- 邮箱：support@automation-services.com
- 文档：查看完整文档
- 社区：加入用户社区

### 反馈渠道
- GitHub Issues
- 用户反馈表
- 社区讨论

### 商业合作
- 企业定制版本
- API集成
- 白标解决方案

## 发布信息

版本: 1.0.0
发布日期: 2026-03-01
状态: 准备发布到ClawHub

## 许可证

MIT License - 详见LICENSE文件

---

**开始使用智能文件整理助手，让文件管理变得简单高效！**