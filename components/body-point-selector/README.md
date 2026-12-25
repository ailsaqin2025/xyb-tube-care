# 项目用人体引流管点位组件

从只读模板 `xyb小程序开发经验模版集合/components/body-point-selector/` 复制并适配；**项目组件不反向修改模板**。用于未来小程序页面，当前仓库尚无 `app.json` 与页面，组件不能独立运行。

使用无标记底图 `docs/tube-guide-clean.png`（由 `preview.html` 中的人体 SVG 去掉引导线导出）。在小程序项目中把该图复制到小程序资源目录，传入其资源路径；`imageHeightPercent` 默认 `780/920*100=84.7826`，若更换底图须同时调整比例和点坐标。不要使用旧的 `tube-guide-illustration.png`，它自带红点和文字。

父页面仅维护一份引流管状态数组 `tubes`；由其生成 `zones` 传给本组件，图上的编号与组件内列表及图中引导标签/虚线同源：

```js
const POSITIONS = {
  right_upper: { label: '右上腹引流管', x: 42.1, y: 41.8 },
  right_lower: { label: '右下腹引流管', x: 41.4, y: 60.2 },
  left_upper:  { label: '左上腹引流管', x: 57.9, y: 41.8 },
  left_lower:  { label: '左下腹引流管', x: 58.6, y: 60.2 },
};
const zones = tubes.map((tube) => ({
  id: tube.id,
  ...POSITIONS[tube.position],
  status: tube.status, // pending | completed | abnormal; 仅展示服务端确认的状态
}));
```

正面视角：**患者右腹在画面左边**，`right_*` 的 `x < 50`。图上触点与列表“去记录”均发出 `zoneselect`（`{ zoneId, zone, selectedIds, zones }`，与模板事件兼容）；父页面处理同一个 `bind:zoneselect="onSelectTube"`，使用 `zoneId` 打开记录页，更新 `tubes` 后重传 `zones`。组件不负责医学评估，也不自行判断异常。视觉点 40rpx，热区 88rpx，最多展示由业务层校验的 1–4 根管；未配置位置时不要默认映射到正中腹。
