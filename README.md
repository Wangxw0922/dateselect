# DateSelect

无需 Vue、Element Plus 或其他依赖，只要引入 `dateselect.js` 即可使用。

## 文件

- `dateselect.js`：日期选择器库，自动注入样式。
- `index.html`：完整演示页面。
- `README.md`：使用文档。

## 快速使用

在 input 上添加 `data-dateselect` 及配置属性，然后调用 `DateSelect.init()` 一次性初始化所有选择器：

```html
<input id="date" data-dateselect data-type="date" data-placeholder="选择日期">
<input id="dt"   data-dateselect data-type="datetime" data-placeholder="选择日期时间"
       data-theme-primary="#2563eb">
<input id="r"    data-dateselect data-type="range" data-placeholder="选择日期范围">
<input id="m"    data-dateselect data-type="month" data-placeholder="选择月份">

<script src="./dateselect.js"></script>
<script>
  DateSelect.init({
    onChange: function (value, instance) {
      console.log(instance.input.id, value);
    }
  });
</script>
```

需要精细控制某个实例时，用 `DateSelect.create()`：

```html
<input id="bookingDate">
<script src="./dateselect.js"></script>
<script>
  DateSelect.create("#bookingDate", {
    type: "datetime",
    placeholder: "选择日期时间",
    onChange: function (value) {
      console.log(value);
    }
  });
</script>
```

## 支持类型

- `date` — 单日期，返回 `YYYY-MM-DD`
- `datetime` — 日期 + 时间，返回 `YYYY-MM-DD HH:mm:ss`
- `range` — 日期范围，返回 `["YYYY-MM-DD", "YYYY-MM-DD"]`
- `month` — 年月，返回 `YYYY-MM`

## data 属性

所有选项都可以通过 `data-*` 属性在 HTML 上声明，无需 JS：

| data 属性                 | 对应选项            | 示例                                      |
| ------------------------- | ------------------- | ----------------------------------------- |
| `data-type`               | `type`              | `data-type="datetime"`                    |
| `data-placeholder`        | `placeholder`       | `data-placeholder="选择日期"`             |
| `data-format`             | `format`            | `data-format="YYYY年MM月DD日"`            |
| `data-value-format`       | `valueFormat`       | `data-value-format="YYYY-MM-DD HH:mm:ss"` |
| `data-time-step`          | `timeStep`          | `data-time-step="10"`                     |
| `data-min-date`           | `minDate`           | `data-min-date="2026-01-01"`              |
| `data-max-date`           | `maxDate`           | `data-max-date="2026-12-31"`              |
| `data-clearable`          | `clearable`         | `data-clearable="false"`                  |
| `data-theme-primary`      | `theme.primary`     | `data-theme-primary="#2563eb"`            |
| `data-theme-primary-soft` | `theme.primarySoft` | `data-theme-primary-soft="#eff6ff"`       |

`range` 初始值在 `value` 属性里用逗号分隔：

```html
<input data-dateselect data-type="range" value="2026-05-01,2026-05-19">
```

## 配置项（JS）

| 参数                  | 类型             | 默认值          | 说明                                      |
| --------------------- | ---------------- | --------------- | ----------------------------------------- |
| `type`                | string           | `date`          | 可选 `date`、`datetime`、`range`、`month` |
| `placeholder`         | string           | `选择日期`      | 空值时显示的文字                          |
| `value`               | string / array   | input 当前值    | 初始值，range 类型传数组                  |
| `clearable`           | boolean          | `true`          | 是否显示清空按钮                          |
| `name`                | string           | 空              | 设置原 input 的 name                      |
| `format`              | string           | 同提交格式      | 显示格式，例如 `YYYY年MM月DD日`           |
| `valueFormat`         | string           | 按类型默认      | 写入 input 和回调的格式                   |
| `minDate`             | string / Date    | 空              | 最小可选日期                              |
| `maxDate`             | string / Date    | 空              | 最大可选日期                              |
| `disabledDate`        | function         | 空              | 返回 `true` 时禁用该日期                  |
| `timeStep`            | number           | `1`             | 分钟步长，例如 `5`、`10`、`30`            |
| `appendTo`            | string / Element | `document.body` | 弹窗 DOM 挂载容器                         |
| `className`           | string           | 空              | 给外层容器追加 class                      |
| `theme`               | object           | 空              | 当前实例主题变量，见下方"主题色"          |
| `onChange`            | function         | 空              | 值变化回调，参数 `(value, instance)`      |
| `onOpen`              | function         | 空              | 弹窗打开回调                              |
| `onClose`             | function         | 空              | 弹窗关闭回调                              |
| `onClear`             | function         | 空              | 清空回调                                  |
| `clearTriggersChange` | boolean          | `true`          | 清空时是否同时触发 `onChange`             |

## API

```js
// 自动发现 [data-dateselect] 并初始化，返回实例数组
DateSelect.init(options?)

// 指定选择器批量初始化
DateSelect.init(selector, options?)

// 初始化单个
var picker = DateSelect.create("#date", options?)

// 实例方法
picker.setValue("2026-05-19");
picker.open();
picker.close();
picker.destroy();
```

## 主题色

**全局主题**（影响页面所有选择器）：

```js
DateSelect.setTheme({
  primary: "#2563eb",
  primarySoft: "#eff6ff"
});
```

**单实例主题**（JS 选项）：

```js
DateSelect.create("#date", {
  theme: {
    primary: "#16a34a",
    primarySoft: "#ecfdf5"
  }
});
```

**单实例主题**（data 属性）：

```html
<input data-dateselect data-type="date"
       data-theme-primary="#16a34a"
       data-theme-primary-soft="#ecfdf5">
```

**CSS 变量**（手动覆盖）：

```css
:root {
  --ds-primary: #2563eb;
  --ds-primary-soft: #eff6ff;
  --ds-primary-line: #c7d2fe;
  --ds-danger: #ef4444;
  --ds-text: #111827;
  --ds-muted: #6b7280;
  --ds-border: #d1d5db;
  --ds-bg: #ffffff;
}
```

## 完整示例

```js
DateSelect.create("#datetime", {
  type: "datetime",
  format: "YYYY年MM月DD日 HH:mm",
  valueFormat: "YYYY-MM-DD HH:mm:ss",
  minDate: "2026-05-01",
  maxDate: "2026-12-31",
  timeStep: 10,
  className: "booking-date",
  theme: { primary: "#16a34a", primarySoft: "#ecfdf5" },
  disabledDate: function (date) {
    return date.getDay() === 0; // 禁用周日
  },
  onChange: function (value) { console.log(value); },
  onOpen:  function () { console.log("opened"); },
  onClose: function () { console.log("closed"); }
});
```

格式占位符：`YYYY` `MM` `DD` `HH` `mm` `ss`。

## 键盘支持

- 聚焦后按 `Enter`、`Space`、`↓` 打开弹窗。
- 弹窗内按 `Esc` 关闭。
- `date` / `datetime` 模式下方向键移动选中日期。
- 选中日期后按 `Enter` 确认。

## 注意

- 库会把目标 `input` 改成 `type="hidden"`，选中的值仍会写入该 input，表单提交可正常带上值。
- 移动端宽度小于 `768px` 时自动切换为底部弹层。
- `range` 写入 input 的显示值格式为 `开始日期 至 结束日期`，回调拿到的是数组。
