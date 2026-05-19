(function (global) {
  "use strict";

  var STYLE_ID = "dateselect-style";
  var ITEM_H = 44;
  var WEEKS = ["一", "二", "三", "四", "五", "六", "日"];

  var css = `
:root {
  --ds-primary: #6366f1;
  --ds-primary-soft: #eef2ff;
  --ds-primary-line: #c7d2fe;
  --ds-danger: #ef4444;
  --ds-text: #111827;
  --ds-muted: #6b7280;
  --ds-placeholder: #9ca3af;
  --ds-border: #d1d5db;
  --ds-border-light: #e5e7eb;
  --ds-bg: #ffffff;
  --ds-fill: #f3f4f6;
  --ds-hover: #f9fafb;
}
.ds-picker { position: relative; display: block; width: 100%; font-family: inherit; box-sizing: border-box; }
.ds-picker * { box-sizing: border-box; }
.ds-trigger {
  display: flex; align-items: center; gap: 6px; width: 100%; height: 34px; padding: 0 10px;
  border: 1px solid var(--ds-border); border-radius: 6px; background: var(--ds-bg);
  cursor: pointer; user-select: none; transition: border-color .2s, box-shadow .2s;
}
.ds-trigger:hover { border-color: var(--ds-primary-line); }
.ds-picker.is-open .ds-trigger { border-color: var(--ds-primary); box-shadow: 0 0 0 3px rgba(99,102,241,.1); }
.ds-picker.is-error .ds-trigger { border-color: var(--ds-danger) !important; box-shadow: 0 0 0 3px rgba(239,68,68,.08) !important; }
.ds-icon { width: .875rem; height: .875rem; flex-shrink: 0; color: var(--ds-placeholder); }
.ds-value { flex: 1; font-size: .875rem; color: var(--ds-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ds-value.is-placeholder { color: var(--ds-placeholder); }
.ds-clear {
  display: none; align-items: center; justify-content: center; width: 1rem; height: 1rem;
  border: 0; background: none; border-radius: 50%; color: var(--ds-placeholder); cursor: pointer; padding: 0;
}
.ds-picker.has-value .ds-clear { display: flex; }
.ds-clear svg { width: .75rem; height: .75rem; }
.ds-clear:hover { color: var(--ds-muted); background: var(--ds-border-light); }
.ds-overlay { position: fixed !important; inset: 0; background: rgba(0,0,0,.35); z-index: 2147483646 !important; touch-action: none; }
.ds-panel {
  position: fixed !important; z-index: 2147483647 !important; background: var(--ds-bg); border: 1px solid var(--ds-border);
  border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.10), 0 2px 8px rgba(0,0,0,.06);
  padding: 12px; font-family: inherit; animation: ds-pop .15s ease;
}
.ds-panel.is-mobile {
  left: 0 !important; right: 0 !important; bottom: 0 !important; top: auto !important; width: 100% !important;
  border-radius: 16px 16px 0 0; border-bottom: 0; padding: 0 16px 24px; max-height: 90vh; overflow-y: auto;
  animation: ds-slide .24s cubic-bezier(.32,1,.36,1);
}
.ds-mobile-bar { display: flex; align-items: center; justify-content: space-between; padding: 14px 0 12px; border-bottom: 1px solid var(--ds-border-light); margin-bottom: 12px; }
.ds-mobile-title { font-size: .9375rem; font-weight: 600; color: var(--ds-text); }
.ds-nav { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.ds-nav-title { font-size: .875rem; font-weight: 600; color: var(--ds-text); }
.ds-nav-btn {
  display: flex; align-items: center; justify-content: center; width: 32px; height: 32px;
  border: 0; background: none; border-radius: 6px; cursor: pointer; color: var(--ds-muted); transition: background .15s, color .15s; flex-shrink: 0;
}
.ds-nav-btn svg { width: 1rem; height: 1rem; }
.ds-nav-btn:hover { background: var(--ds-hover); color: var(--ds-primary); }
.ds-weekrow { display: grid; grid-template-columns: repeat(7, 1fr); margin-bottom: 4px; }
.ds-weekrow span { text-align: center; font-size: .75rem; color: var(--ds-placeholder); padding: 4px 0; }
.ds-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
.ds-day {
  display: flex; align-items: center; justify-content: center; height: 32px; border: 0; background: none;
  border-radius: 6px; font-size: .8125rem; color: var(--ds-text); cursor: pointer; transition: background .12s, color .12s; font-family: inherit;
}
.ds-panel.is-mobile .ds-day { height: 40px; font-size: .9375rem; }
.ds-panel.is-mobile .ds-weekrow span { padding: 6px 0; font-size: .8125rem; }
.ds-day:hover:not(.is-selected):not(.is-in-range) { background: var(--ds-hover); }
.ds-day.is-other { color: var(--ds-placeholder); }
.ds-day.is-today { font-weight: 700; color: var(--ds-primary); }
.ds-day.is-selected { background: var(--ds-primary) !important; color: #fff !important; font-weight: 600; border-radius: 6px; }
.ds-day.is-in-range { background: var(--ds-primary-soft); border-radius: 0; color: var(--ds-primary); }
.ds-day.is-disabled { color: var(--ds-border) !important; background: transparent !important; cursor: not-allowed; font-weight: 400; }
.ds-day.is-start { border-radius: 6px 0 0 6px !important; }
.ds-day.is-end { border-radius: 0 6px 6px 0 !important; }
.ds-day.is-start.is-end { border-radius: 6px !important; }
.ds-month-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; padding: 8px 0 0; }
.ds-month-btn {
  height: 36px; border: 1px solid var(--ds-border-light); border-radius: 6px; background: var(--ds-bg);
  font-size: .875rem; color: var(--ds-text); cursor: pointer; transition: all .15s;
}
.ds-month-btn:hover { border-color: var(--ds-primary-line); background: var(--ds-primary-soft); color: var(--ds-primary); }
.ds-month-btn.is-today { border-color: var(--ds-primary-line); color: var(--ds-primary); font-weight: 600; }
.ds-month-btn.is-selected { background: var(--ds-primary) !important; border-color: var(--ds-primary) !important; color: #fff !important; font-weight: 600; }
.ds-month-btn.is-disabled { color: var(--ds-border) !important; background: transparent !important; cursor: not-allowed; font-weight: 400; }
.ds-bar, .ds-range-footer { display: flex; align-items: center; gap: 8px; margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--ds-border-light); }
.ds-time-btn { flex: 1; background: none; border: 0; padding: 0; text-align: left; font-size: .9375rem; font-weight: 600; color: var(--ds-primary); cursor: pointer; font-family: inherit; }
.ds-time-btn:hover { opacity: .75; }
.ds-ok {
  height: 32px; padding: 0 14px; border: 0; border-radius: 6px; background: var(--ds-primary); color: #fff;
  font-size: .8125rem; font-family: inherit; cursor: pointer; flex-shrink: 0; transition: opacity .15s;
}
.ds-panel.is-mobile .ds-ok { height: 40px; padding: 0 20px; font-size: .9375rem; }
.ds-ok:hover { opacity: .88; }
.ds-ok:disabled { opacity: .4; cursor: not-allowed; }
.ds-tp-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; gap: 8px; }
.ds-tp-back {
  display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 10px; border: 0; border-radius: 6px;
  background: none; color: var(--ds-primary); font-size: .875rem; font-family: inherit; cursor: pointer; flex-shrink: 0;
}
.ds-tp-back svg { width: .875rem; height: .875rem; }
.ds-tp-back:hover { background: var(--ds-primary-soft); }
.ds-tp-date { flex: 1; text-align: center; font-size: .875rem; font-weight: 600; color: var(--ds-text); }
.ds-ios-picker { position: relative; display: flex; align-items: stretch; height: 220px; overflow: hidden; }
.ds-ios-band {
  position: absolute; top: 50%; transform: translateY(-50%); left: 8px; right: 8px; height: 44px;
  background: var(--ds-fill); border-top: 1px solid var(--ds-border); border-bottom: 1px solid var(--ds-border); border-radius: 8px; pointer-events: none; z-index: 1;
}
.ds-ios-col-wrap {
  flex: 1; height: 220px; position: relative;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%);
}
.ds-ios-col { height: 220px; overflow-y: scroll; scroll-snap-type: y mandatory; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; scrollbar-width: none; }
.ds-ios-col::-webkit-scrollbar { display: none; }
.ds-ios-spacer { height: 88px; flex-shrink: 0; }
.ds-ios-item {
  height: 44px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;
  font-weight: 500; color: var(--ds-text); scroll-snap-align: center; font-family: inherit; user-select: none;
}
.ds-panel.is-mobile .ds-ios-item { font-size: 1.75rem; }
.ds-ios-colon { display: flex; align-items: center; align-self: center; font-size: 1.75rem; font-weight: 600; color: var(--ds-text); flex-shrink: 0; padding: 0 6px; z-index: 2; }
.ds-range-months { display: flex; gap: 12px; }
.ds-cal { flex: 1; min-width: 0; }
.ds-range-footer { justify-content: space-between; }
.ds-range-hint { font-size: .8125rem; color: var(--ds-muted); flex: 1; }
.ds-panel.is-mobile .ds-range-hint { font-size: .9375rem; }
@keyframes ds-pop { from { opacity: 0; transform: translateY(-6px) scaleY(.96); transform-origin: top; } to { opacity: 1; transform: none; } }
@keyframes ds-slide { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
@media (max-width: 767px) {
  .ds-range-months { display: block; }
}
`;

  function pad(n) { return String(n).padStart(2, "0"); }
  function dateToTs(y, m, d) { return new Date(y, m, d).getTime(); }
  function tsToYMD(ts) {
    var d = new Date(ts);
    return { y: d.getFullYear(), m: d.getMonth(), d: d.getDate() };
  }
  function formatDate(y, m, d) { return y + "-" + pad(m + 1) + "-" + pad(d); }
  function formatDatetime(y, m, d, h, mi) { return formatDate(y, m, d) + " " + pad(h) + ":" + pad(mi) + ":00"; }
  function formatWithPattern(date, pattern) {
    if (!date) return "";
    return String(pattern || "YYYY-MM-DD")
      .replace(/YYYY/g, date.getFullYear())
      .replace(/MM/g, pad(date.getMonth() + 1))
      .replace(/DD/g, pad(date.getDate()))
      .replace(/HH/g, pad(date.getHours()))
      .replace(/mm/g, pad(date.getMinutes()))
      .replace(/ss/g, pad(date.getSeconds()));
  }
  function parseByType(value, type) {
    if (!value) return null;
    if (type === "month") {
      var monthMatch = String(value).match(/^(\d{4})-(\d{1,2})/);
      return monthMatch ? new Date(Number(monthMatch[1]), Number(monthMatch[2]) - 1, 1) : null;
    }
    return parseDate(value);
  }
  function parseDate(str) {
    if (!str) return null;
    if (str instanceof Date) return isNaN(str.getTime()) ? null : str;
    var text = String(str).trim();
    var match = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/);
    if (match) {
      var y = Number(match[1]);
      var m = Number(match[2]) - 1;
      var day = Number(match[3]);
      var h = Number(match[4] || 0);
      var mi = Number(match[5] || 0);
      var s = Number(match[6] || 0);
      var local = new Date(y, m, day, h, mi, s);
      return isNaN(local.getTime()) ? null : local;
    }
    var d = new Date(text.replace(" ", "T"));
    return isNaN(d.getTime()) ? null : d;
  }
  function normalizeRangeValue(value) {
    if (Array.isArray(value)) return value.filter(Boolean).slice(0, 2);
    if (!value) return [];
    var parts = String(value).split(/\s*(?:\u81f3|~|,|\uff0c|\|)\s*/).filter(Boolean);
    return parts.slice(0, 2);
  }

  function makeEl(tag, className, html) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (html != null) el.innerHTML = html;
    return el;
  }
  function addStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
  }
  function iconCalendar() {
    return '<svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>';
  }
  function iconX() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
  }
  function iconLeft() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"></path></svg>';
  }
  function iconRight() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"></path></svg>';
  }

  function DateSelect(target, options) {
    addStyle();
    this.options = Object.assign({
      type: "date",
      placeholder: "选择日期",
      clearable: true,
      value: null,
      onChange: null,
      name: "",
      format: null,
      valueFormat: null,
      minDate: null,
      maxDate: null,
      disabledDate: null,
      timeStep: 1,
      onOpen: null,
      onClose: null,
      onClear: null,
      clearTriggersChange: true,
      appendTo: null,
      className: "",
      theme: null
    }, options || {});
    this.type = this.options.type === "range" ? "range" : this.options.type || "date";
    this.input = typeof target === "string" ? document.querySelector(target) : target;
    if (!this.input) throw new Error("DateSelect target not found");
    this.originalTypeAttr = this.input.getAttribute("type");
    this.originalNameAttr = this.input.getAttribute("name");
    this.today = new Date();
    this.minTs = this.boundaryTs(this.options.minDate);
    this.maxTs = this.boundaryTs(this.options.maxDate);
    this.timeStep = Math.max(1, Math.min(60, parseInt(this.options.timeStep, 10) || 1));
    this.appendTo = this.resolveAppendTo(this.options.appendTo);
    this.value = this.options.value != null ? this.options.value : (this.input.value || (this.type === "range" ? [] : ""));
    if (this.type === "range") this.value = normalizeRangeValue(this.value);
    if (this.type === "datetime" && !this.value) {
      this.value = this.serializeDate(this.today);
    }
    this.todayTs = dateToTs(this.today.getFullYear(), this.today.getMonth(), this.today.getDate());
    this.isOpen = false;
    this.isMobile = false;
    this.showTime = false;
    this.initDom();
    this.bind();
    this.setValue(this.value, false);
    this.input.__dateSelectInstance = this;
  }

  DateSelect.prototype.initDom = function () {
    this.input.type = "hidden";
    if (this.options.name) this.input.name = this.options.name;
    this.wrap = makeEl("div", "ds-picker");
    if (this.options.className) this.wrap.className += " " + this.options.className;
    this.applyTheme(this.wrap);
    this.trigger = makeEl("div", "ds-trigger");
    this.trigger.setAttribute("role", "button");
    this.trigger.setAttribute("tabindex", "0");
    this.trigger.setAttribute("aria-haspopup", "dialog");
    this.trigger.setAttribute("aria-expanded", "false");
    this.text = makeEl("span", "ds-value");
    this.clear = makeEl("button", "ds-clear", iconX());
    this.clear.type = "button";
    this.trigger.innerHTML = iconCalendar();
    this.trigger.appendChild(this.text);
    this.trigger.appendChild(this.clear);
    this.input.parentNode.insertBefore(this.wrap, this.input);
    this.wrap.appendChild(this.input);
    this.wrap.appendChild(this.trigger);
  };

  DateSelect.prototype.bind = function () {
    var self = this;
    this.trigger.addEventListener("click", function () { self.toggle(); });
    this.trigger.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        self.open();
      }
    });
    this.clear.addEventListener("click", function (e) {
      e.stopPropagation();
      self.setValue(self.type === "range" ? [] : "", self.options.clearTriggersChange);
      if (typeof self.options.onClear === "function") self.options.onClear(self);
      self.close();
    });
    this.docClick = function (e) {
      if (self.isMobile || !self.isOpen) return;
      if (!self.wrap.contains(e.target) && (!self.panel || !self.panel.contains(e.target))) self.close();
    };
    this.onResize = function () {
      var wasMobile = self.isMobile;
      self.checkMobile();
      if (self.isOpen && wasMobile !== self.isMobile) self.renderPanel();
      else if (self.isOpen) self.positionPanel();
    };
    this.onScroll = function (e) {
      if (self.isMobile || !self.isOpen) return;
      if (self.panel && self.panel.contains(e.target)) return;
      self.close();
    };
    document.addEventListener("click", this.docClick);
    document.addEventListener("scroll", this.onScroll, true);
    window.addEventListener("resize", this.onResize);
  };

  DateSelect.prototype.destroy = function () {
    this.close(true);
    document.removeEventListener("click", this.docClick);
    document.removeEventListener("scroll", this.onScroll, true);
    window.removeEventListener("resize", this.onResize);
    if (this.wrap && this.wrap.parentNode) {
      this.wrap.parentNode.insertBefore(this.input, this.wrap);
      this.wrap.parentNode.removeChild(this.wrap);
      if (this.originalTypeAttr == null) this.input.removeAttribute("type");
      else this.input.setAttribute("type", this.originalTypeAttr);
      if (this.originalNameAttr == null) this.input.removeAttribute("name");
      else this.input.setAttribute("name", this.originalNameAttr);
    }
    if (this.input) delete this.input.__dateSelectInstance;
  };

  DateSelect.prototype.resolveAppendTo = function (appendTo) {
    if (!appendTo) return document.body;
    if (typeof appendTo === "string") return document.querySelector(appendTo) || document.body;
    if (appendTo instanceof Element) return appendTo;
    return document.body;
  };

  DateSelect.prototype.applyTheme = function (el) {
    if (!this.options.theme || !el) return;
    Object.keys(this.options.theme).forEach(function (key) {
      var cssKey = key.indexOf("--") === 0 ? key : "--ds-" + key.replace(/[A-Z]/g, function (m) { return "-" + m.toLowerCase(); });
      el.style.setProperty(cssKey, this.options.theme[key]);
    }, this);
  };

  DateSelect.prototype.boundaryTs = function (value) {
    var d = parseDate(value);
    return d ? dateToTs(d.getFullYear(), d.getMonth(), d.getDate()) : null;
  };

  DateSelect.prototype.getValuePattern = function () {
    if (this.options.valueFormat) return this.options.valueFormat;
    if (this.type === "datetime") return "YYYY-MM-DD HH:mm:ss";
    if (this.type === "month") return "YYYY-MM";
    return "YYYY-MM-DD";
  };

  DateSelect.prototype.getDisplayPattern = function () {
    return this.options.format || this.getValuePattern();
  };

  DateSelect.prototype.serializeDate = function (date) {
    return formatWithPattern(date, this.getValuePattern());
  };

  DateSelect.prototype.displayValue = function (value) {
    var self = this;
    if (this.type === "range") {
      return normalizeRangeValue(value).map(function (item) {
        var d = parseDate(item);
        return d ? formatWithPattern(d, self.getDisplayPattern()) : item;
      }).join(" 至 ");
    }
    var d = parseByType(value, this.type);
    return d ? formatWithPattern(d, this.getDisplayPattern()) : value;
  };

  DateSelect.prototype.isDateDisabled = function (ts) {
    if (this.minTs != null && ts < this.minTs) return true;
    if (this.maxTs != null && ts > this.maxTs) return true;
    if (typeof this.options.disabledDate === "function") {
      var ymd = tsToYMD(ts);
      if (this.options.disabledDate(new Date(ymd.y, ymd.m, ymd.d))) return true;
    }
    return false;
  };

  DateSelect.prototype.isMonthDisabled = function (year, month) {
    var monthStart = dateToTs(year, month, 1);
    var monthEnd = dateToTs(year, month + 1, 0);
    if (this.minTs != null && monthEnd < this.minTs) return true;
    if (this.maxTs != null && monthStart > this.maxTs) return true;
    if (typeof this.options.disabledDate === "function") {
      for (var d = new Date(year, month, 1); d.getMonth() === month; d.setDate(d.getDate() + 1)) {
        if (!this.isDateDisabled(dateToTs(d.getFullYear(), d.getMonth(), d.getDate()))) return false;
      }
      return true;
    }
    return false;
  };

  DateSelect.prototype.checkMobile = function () {
    this.isMobile = window.innerWidth < 768;
  };

  DateSelect.prototype.toggle = function () {
    this.isOpen ? this.close() : this.open();
  };

  DateSelect.prototype.open = function () {
    if (this.isOpen) return;
    this.checkMobile();
    this.initState();
    this.isOpen = true;
    this.wrap.classList.add("is-open");
    this.trigger.setAttribute("aria-expanded", "true");
    this.renderPanel();
    if (typeof this.options.onOpen === "function") this.options.onOpen(this);
  };

  DateSelect.prototype.close = function (silent) {
    var wasOpen = this.isOpen;
    this.isOpen = false;
    this.showTime = false;
    this.wrap.classList.remove("is-open");
    if (this.trigger) this.trigger.setAttribute("aria-expanded", "false");
    if (this.overlay) this.overlay.remove();
    if (this.panel) this.panel.remove();
    this.overlay = null;
    this.panel = null;
    if (!silent && wasOpen && typeof this.options.onClose === "function") this.options.onClose(this);
  };

  DateSelect.prototype.setValue = function (value, emit) {
    if (emit === void 0) emit = true;
    this.value = this.type === "range" ? normalizeRangeValue(value) : (value || "");
    if (this.type === "range") {
      this.input.value = Array.isArray(this.value) ? this.value.filter(Boolean).join(" 至 ") : "";
    } else {
      this.input.value = this.value || "";
    }
    this.renderValue();
    if (emit) {
      this.input.dispatchEvent(new Event("input", { bubbles: true }));
      this.input.dispatchEvent(new Event("change", { bubbles: true }));
      if (typeof this.options.onChange === "function") this.options.onChange(this.value, this);
    }
  };

  DateSelect.prototype.renderValue = function () {
    var display = this.displayValue(this.value);
    this.text.textContent = display || this.options.placeholder;
    this.text.classList.toggle("is-placeholder", !display);
    this.wrap.classList.toggle("has-value", !!display && this.options.clearable);
  };

  DateSelect.prototype.initState = function () {
    var now = new Date();
    this.showTime = false;
    this.curYear = now.getFullYear();
    this.curMonth = now.getMonth();
    this.selYear = null;
    this.selMonth = null;
    this.selDay = null;
    this.selH = 0;
    this.selM = 0;
    this.monthNavYear = now.getFullYear();
    this.rangeYear = now.getFullYear();
    this.rangeMonth = now.getMonth();
    this.rangeStart = null;
    this.rangeEnd = null;
    this.hoverDay = null;

    if (this.type === "month") {
      if (this.value) this.monthNavYear = parseInt(String(this.value).split("-")[0], 10) || now.getFullYear();
      return;
    }
    if (this.type === "datetime" || this.type === "date") {
      var d = parseDate(this.value);
      if (d) {
        this.curYear = d.getFullYear();
        this.curMonth = d.getMonth();
        this.selYear = d.getFullYear();
        this.selMonth = d.getMonth();
        this.selDay = d.getDate();
        this.selH = d.getHours();
        this.selM = d.getMinutes();
      } else if (this.type === "datetime") {
        this.curYear = now.getFullYear();
        this.curMonth = now.getMonth();
        this.selYear = now.getFullYear();
        this.selMonth = now.getMonth();
        this.selDay = now.getDate();
        this.selH = now.getHours();
        this.selM = now.getMinutes();
      }
      return;
    }
    if (this.type === "range") {
      var rangeValue = normalizeRangeValue(this.value);
      if (rangeValue[0]) {
        var s = parseDate(rangeValue[0]);
        if (s) {
          this.rangeYear = s.getFullYear();
          this.rangeMonth = s.getMonth();
          this.rangeStart = dateToTs(s.getFullYear(), s.getMonth(), s.getDate());
        }
      }
      if (rangeValue[1]) {
        var e = parseDate(rangeValue[1]);
        if (e) this.rangeEnd = dateToTs(e.getFullYear(), e.getMonth(), e.getDate());
      }
    }
  };

  DateSelect.prototype.renderPanel = function () {
    if (this.overlay) this.overlay.remove();
    if (this.panel) this.panel.remove();
    if (this.isMobile) {
      this.overlay = makeEl("div", "ds-overlay");
      this.overlay.addEventListener("click", this.close.bind(this));
      this.appendTo.appendChild(this.overlay);
    }
    this.panel = makeEl("div", "ds-panel" + (this.isMobile ? " is-mobile" : ""));
    this.panel.setAttribute("role", "dialog");
    this.panel.setAttribute("aria-modal", this.isMobile ? "true" : "false");
    this.applyTheme(this.panel);
    this.panel.tabIndex = -1;
    this.panel.addEventListener("click", function (e) { e.stopPropagation(); });
    this.panel.addEventListener("mousedown", function (e) { e.stopPropagation(); });
    this.panel.addEventListener("keydown", this.handlePanelKeydown.bind(this));
    if (this.isMobile) {
      var titles = { month: "选择月份", datetime: "选择日期时间", range: "选择日期范围", date: "选择日期" };
      var bar = makeEl("div", "ds-mobile-bar");
      bar.innerHTML = '<span class="ds-mobile-title">' + titles[this.type] + '</span>';
      var close = makeEl("button", "ds-nav-btn", iconX());
      close.type = "button";
      close.addEventListener("click", this.close.bind(this));
      bar.appendChild(close);
      this.panel.appendChild(bar);
    }
    if (this.type === "month") this.renderMonth();
    else if (this.type === "range") this.renderRange();
    else this.renderDateTime();
    this.appendTo.appendChild(this.panel);
    this.positionPanel();
    this.panel.focus({ preventScroll: true });
  };

  DateSelect.prototype.positionPanel = function () {
    if (!this.panel) return;
    if (this.isMobile) return;
    var rect = this.wrap.getBoundingClientRect();
    var panelW = this.type === "range" ? 560 : this.type === "month" ? 240 : 280;
    var panelH = this.type === "month" ? 220 : this.type === "datetime" ? 380 : 290;
    var goUp = window.innerHeight - rect.bottom < panelH && rect.top > window.innerHeight - rect.bottom;
    var left = rect.left;
    if (left + panelW > window.innerWidth - 8) left = window.innerWidth - panelW - 8;
    if (left < 8) left = 8;
    this.panel.style.width = panelW + "px";
    this.panel.style.left = left + "px";
    this.panel.style.top = goUp ? "auto" : rect.bottom + 4 + "px";
    this.panel.style.bottom = goUp ? window.innerHeight - rect.top + 4 + "px" : "auto";
  };

  DateSelect.prototype.handlePanelKeydown = function (e) {
    if (e.key === "Escape") {
      e.preventDefault();
      this.close();
      this.trigger.focus();
      return;
    }
    if (e.key === "Enter") {
      var target = e.target;
      if (target && target.tagName === "BUTTON") return;
      e.preventDefault();
      if (this.type === "datetime") this.confirmDatetime();
      else if (this.type === "range") this.confirmRange();
      else if (this.type === "date" && this.selYear != null) {
        this.setValue(this.serializeDate(new Date(this.selYear, this.selMonth, this.selDay)));
        this.close();
      }
      return;
    }
    if (this.type !== "date" && this.type !== "datetime") return;
    var delta = 0;
    if (e.key === "ArrowLeft") delta = -1;
    if (e.key === "ArrowRight") delta = 1;
    if (e.key === "ArrowUp") delta = -7;
    if (e.key === "ArrowDown") delta = 7;
    if (!delta) return;
    e.preventDefault();
    this.moveSelectedDay(delta);
  };

  DateSelect.prototype.moveSelectedDay = function (delta) {
    var base = this.selYear == null
      ? new Date(this.curYear, this.curMonth, 1)
      : new Date(this.selYear, this.selMonth, this.selDay);
    var next = new Date(base.getFullYear(), base.getMonth(), base.getDate() + delta);
    var guard = 0;
    while (this.isDateDisabled(dateToTs(next.getFullYear(), next.getMonth(), next.getDate())) && guard < 370) {
      next = new Date(next.getFullYear(), next.getMonth(), next.getDate() + (delta > 0 ? 1 : -1));
      guard++;
    }
    if (guard >= 370) return;
    this.selYear = next.getFullYear();
    this.selMonth = next.getMonth();
    this.selDay = next.getDate();
    this.curYear = this.selYear;
    this.curMonth = this.selMonth;
    this.renderPanel();
  };

  DateSelect.prototype.nav = function (title, prev, next) {
    var self = this;
    var nav = makeEl("div", "ds-nav");
    var p = makeEl("button", "ds-nav-btn", iconLeft());
    var n = makeEl("button", "ds-nav-btn", iconRight());
    p.type = n.type = "button";
    p.addEventListener("click", function () { prev.call(self); self.afterNavChange(); });
    n.addEventListener("click", function () { next.call(self); self.afterNavChange(); });
    nav.appendChild(p);
    nav.appendChild(makeEl("span", "ds-nav-title", title));
    nav.appendChild(n);
    return nav;
  };

  DateSelect.prototype.afterNavChange = function () {
    if (this.type === "month") this.updateMonthSelection();
    else this.renderPanel();
  };

  DateSelect.prototype.renderMonth = function () {
    var self = this;
    this.panel.appendChild(this.nav(this.monthNavYear + "年", function () { this.monthNavYear--; }, function () { this.monthNavYear++; }));
    var grid = makeEl("div", "ds-month-grid");
    for (var i = 0; i < 12; i++) {
      var btn = makeEl("button", "ds-month-btn", (i + 1) + "月");
      btn.type = "button";
      var val = this.monthNavYear + "-" + pad(i + 1);
      var monthDisabled = this.isMonthDisabled(this.monthNavYear, i);
      btn.disabled = monthDisabled;
      if (monthDisabled) btn.classList.add("is-disabled");
      if (this.value === val) btn.classList.add("is-selected");
      if (this.monthNavYear === this.today.getFullYear() && i === this.today.getMonth()) btn.classList.add("is-today");
      (function (month) {
        btn.addEventListener("click", function () {
          if (self.isMonthDisabled(self.monthNavYear, month)) return;
          self.setValue(self.serializeDate(new Date(self.monthNavYear, month, 1)));
          self.close();
        });
      })(i);
      grid.appendChild(btn);
    }
    this.panel.appendChild(grid);
  };

  DateSelect.prototype.updateMonthSelection = function () {
    if (!this.panel || this.type !== "month") return;
    var title = this.panel.querySelector(".ds-nav-title");
    if (title) title.textContent = this.monthNavYear + "年";
    var buttons = this.panel.querySelectorAll(".ds-month-btn");
    for (var i = 0; i < buttons.length; i++) {
      var val = this.monthNavYear + "-" + pad(i + 1);
      var monthDisabled = this.isMonthDisabled(this.monthNavYear, i);
      buttons[i].className = "ds-month-btn";
      buttons[i].disabled = monthDisabled;
      buttons[i].classList.toggle("is-disabled", monthDisabled);
      buttons[i].classList.toggle("is-selected", this.value === val);
      buttons[i].classList.toggle("is-today", this.monthNavYear === this.today.getFullYear() && i === this.today.getMonth());
    }
  };

  DateSelect.prototype.renderDateTime = function () {
    if (this.type === "datetime" && this.showTime) return this.renderTimePicker();
    var self = this;
    this.panel.appendChild(this.nav(this.curYear + "年" + (this.curMonth + 1) + "月", this.prevMonth, this.nextMonth));
    this.panel.appendChild(this.weekRow());
    var days = makeEl("div", "ds-days");
    this.buildDateCells(this.curYear, this.curMonth, false).forEach(function (cell) {
      var btn = makeEl("button", self.dayClass(cell), cell.d);
      btn.type = "button";
      btn.disabled = cell.disabled;
      btn.setAttribute("aria-label", self.cellAriaLabel(cell));
      if (cell.selected) btn.setAttribute("aria-selected", "true");
      btn.addEventListener("click", function () {
        if (cell.disabled) return;
        var d = new Date(cell.ts);
        self.selYear = d.getFullYear();
        self.selMonth = d.getMonth();
        self.selDay = d.getDate();
        if (cell.other) {
          self.curYear = self.selYear;
          self.curMonth = self.selMonth;
        }
        if (self.type === "date") {
          self.setValue(self.serializeDate(new Date(self.selYear, self.selMonth, self.selDay)));
          self.close();
        } else {
          if (cell.other) self.renderPanel();
          else self.updateDateTimeSelection();
        }
      });
      days.appendChild(btn);
    });
    this.panel.appendChild(days);
    if (this.type === "datetime") {
      var bar = makeEl("div", "ds-bar");
      var time = makeEl("button", "ds-time-btn", "选择时间 " + pad(this.selH) + ":" + pad(this.selM));
      var ok = makeEl("button", "ds-ok", "确定");
      time.type = ok.type = "button";
      ok.disabled = this.selYear == null;
      time.addEventListener("click", function () { self.showTime = true; self.renderPanel(); });
      ok.addEventListener("click", function () { self.confirmDatetime(); });
      bar.appendChild(time);
      bar.appendChild(ok);
      this.panel.appendChild(bar);
    }
  };

  DateSelect.prototype.updateDateTimeSelection = function () {
    if (!this.panel || this.type !== "datetime" || this.showTime) return;
    var buttons = this.panel.querySelectorAll(".ds-days .ds-day");
    var cells = this.buildDateCells(this.curYear, this.curMonth, false);
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].className = this.dayClass(cells[i]);
      buttons[i].disabled = cells[i].disabled;
      buttons[i].setAttribute("aria-label", this.cellAriaLabel(cells[i]));
      if (cells[i].selected) buttons[i].setAttribute("aria-selected", "true");
      else buttons[i].removeAttribute("aria-selected");
    }
    var ok = this.panel.querySelector(".ds-ok");
    if (ok) ok.disabled = this.selYear == null;
    var time = this.panel.querySelector(".ds-time-btn");
    if (time) time.textContent = "选择时间 " + pad(this.selH) + ":" + pad(this.selM);
  };

  DateSelect.prototype.renderTimePicker = function () {
    var self = this;
    var header = makeEl("div", "ds-tp-header");
    var back = makeEl("button", "ds-tp-back", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"></path></svg>返回');
    var date = makeEl("span", "ds-tp-date", this.selYear == null ? "请先选择日期" : formatDate(this.selYear, this.selMonth, this.selDay));
    var ok = makeEl("button", "ds-ok", "确定");
    back.type = ok.type = "button";
    ok.disabled = this.selYear == null;
    back.addEventListener("click", function () { self.showTime = false; self.renderPanel(); });
    ok.addEventListener("click", function () { self.confirmDatetime(); });
    header.appendChild(back); header.appendChild(date); header.appendChild(ok);
    this.panel.appendChild(header);

    var picker = makeEl("div", "ds-ios-picker");
    picker.appendChild(makeEl("div", "ds-ios-band"));
    this.hourCol = this.timeCol(24, 1, function (v) { self.selH = v; });
    this.minCol = this.timeCol(60, this.timeStep, function (v) { self.selM = v; });
    picker.appendChild(this.hourCol.wrap);
    picker.appendChild(makeEl("span", "ds-ios-colon", ":"));
    picker.appendChild(this.minCol.wrap);
    this.panel.appendChild(picker);
    requestAnimationFrame(function () {
      if (self.hourCol) self.hourCol.col.scrollTop = self.selH * ITEM_H;
      if (self.minCol) self.minCol.col.scrollTop = Math.round(self.selM / self.timeStep) * ITEM_H;
    });
  };

  DateSelect.prototype.timeCol = function (count, step, onPick) {
    var wrap = makeEl("div", "ds-ios-col-wrap");
    var col = makeEl("div", "ds-ios-col");
    col.appendChild(makeEl("div", "ds-ios-spacer"));
    var values = [];
    for (var i = 0; i < count; i += step) {
      values.push(i);
      col.appendChild(makeEl("div", "ds-ios-item", pad(i)));
    }
    col.appendChild(makeEl("div", "ds-ios-spacer"));
    var timer = null;
    col.addEventListener("scroll", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var index = Math.min(values.length - 1, Math.max(0, Math.round(col.scrollTop / ITEM_H)));
        onPick(values[index]);
      }, 80);
    });
    wrap.appendChild(col);
    return { wrap: wrap, col: col };
  };

  DateSelect.prototype.confirmDatetime = function () {
    if (this.selYear == null) return;
    if (this.hourCol) this.selH = Math.min(23, Math.max(0, Math.round(this.hourCol.col.scrollTop / ITEM_H)));
    if (this.minCol) {
      this.selM = Math.min(59, Math.max(0, Math.round(this.minCol.col.scrollTop / ITEM_H) * this.timeStep));
    }
    this.setValue(this.serializeDate(new Date(this.selYear, this.selMonth, this.selDay, this.selH, this.selM, 0)));
    this.close();
  };

  DateSelect.prototype.prevMonth = function () {
    if (this.curMonth === 0) { this.curYear--; this.curMonth = 11; } else this.curMonth--;
  };
  DateSelect.prototype.nextMonth = function () {
    if (this.curMonth === 11) { this.curYear++; this.curMonth = 0; } else this.curMonth++;
  };

  DateSelect.prototype.weekRow = function () {
    var row = makeEl("div", "ds-weekrow");
    WEEKS.forEach(function (w) { row.appendChild(makeEl("span", "", w)); });
    return row;
  };

  DateSelect.prototype.buildDateCells = function (y, m, rangeMode) {
    var firstDow = new Date(y, m, 1).getDay();
    var daysInMonth = new Date(y, m + 1, 0).getDate();
    var offset = (firstDow + 6) % 7;
    var cells = [];
    var prevDays = new Date(y, m, 0).getDate();
    for (var i = offset - 1; i >= 0; i--) cells.push(this.makeCell(y, m - 1, prevDays - i, true, rangeMode));
    for (var d = 1; d <= daysInMonth; d++) cells.push(this.makeCell(y, m, d, false, rangeMode));
    var rem = (7 - cells.length % 7) % 7;
    for (var n = 1; n <= rem; n++) cells.push(this.makeCell(y, m + 1, n, true, rangeMode));
    return cells;
  };

  DateSelect.prototype.makeCell = function (y, m, d, other, rangeMode) {
    var ts = dateToTs(y, m, d);
    var cell = { ts: ts, d: d, other: other, today: ts === this.todayTs, disabled: this.isDateDisabled(ts) };
    if (rangeMode) {
      var s = this.rangeStart, e = this.rangeEnd, h = this.hoverDay;
      cell.start = s != null && ts === s;
      cell.end = e != null && ts === e;
      cell.inRange = false;
      if (s != null && e != null) cell.inRange = ts > Math.min(s, e) && ts < Math.max(s, e);
      else if (s != null && h != null) cell.inRange = ts > Math.min(s, h) && ts < Math.max(s, h);
    } else {
      cell.selected = this.selYear === new Date(ts).getFullYear() && this.selMonth === new Date(ts).getMonth() && this.selDay === new Date(ts).getDate();
    }
    return cell;
  };

  DateSelect.prototype.dayClass = function (cell) {
    var cls = ["ds-day"];
    if (cell.other) cls.push("is-other");
    if (cell.today) cls.push("is-today");
    if (cell.disabled) cls.push("is-disabled");
    if (cell.selected || cell.start || cell.end) cls.push("is-selected");
    if (cell.inRange) cls.push("is-in-range");
    if (cell.start) cls.push("is-start");
    if (cell.end) cls.push("is-end");
    return cls.join(" ");
  };

  DateSelect.prototype.cellAriaLabel = function (cell) {
    var d = new Date(cell.ts);
    var label = formatDate(d.getFullYear(), d.getMonth(), d.getDate());
    if (cell.today) label += " today";
    if (cell.disabled) label += " disabled";
    return label;
  };

  DateSelect.prototype.renderRange = function () {
    var self = this;
    var months = makeEl("div", "ds-range-months");
    var secondYear = this.rangeMonth === 11 ? this.rangeYear + 1 : this.rangeYear;
    var secondMonth = this.rangeMonth === 11 ? 0 : this.rangeMonth + 1;
    var items = this.isMobile ? [[this.rangeYear, this.rangeMonth]] : [[this.rangeYear, this.rangeMonth], [secondYear, secondMonth]];
    items.forEach(function (item, index) {
      var cal = makeEl("div", "ds-cal");
      var nav = makeEl("div", "ds-nav");
      var prev = makeEl("button", "ds-nav-btn", iconLeft());
      var next = makeEl("button", "ds-nav-btn", iconRight());
      prev.type = next.type = "button";
      if (index === 0) prev.addEventListener("click", function () { self.shiftRange(-1); self.renderPanel(); });
      else prev.style.visibility = "hidden";
      if (index === items.length - 1) next.addEventListener("click", function () { self.shiftRange(1); self.renderPanel(); });
      else next.style.visibility = "hidden";
      nav.appendChild(prev);
      nav.appendChild(makeEl("span", "ds-nav-title", item[0] + "年" + (item[1] + 1) + "月"));
      nav.appendChild(next);
      cal.appendChild(nav);
      cal.appendChild(self.weekRow());
      var days = makeEl("div", "ds-days");
      self.buildDateCells(item[0], item[1], true).forEach(function (cell) {
        var btn = makeEl("button", self.dayClass(cell), cell.d);
        btn.type = "button";
        btn.disabled = cell.disabled;
        btn.setAttribute("aria-label", self.cellAriaLabel(cell));
        if (cell.start || cell.end) btn.setAttribute("aria-selected", "true");
        btn.addEventListener("click", function () {
          if (cell.disabled) return;
          self.pickRange(cell);
          self.updateRangeSelection();
        });
        btn.addEventListener("mouseenter", function () {
          if (cell.disabled) return;
          self.hoverDay = cell.ts;
          self.updateRangeSelection();
        });
        days.appendChild(btn);
      });
      cal.appendChild(days);
      months.appendChild(cal);
    });
    this.panel.appendChild(months);
    var footer = makeEl("div", "ds-range-footer");
    var hint = makeEl("span", "ds-range-hint", this.rangeHint());
    var ok = makeEl("button", "ds-ok", "确定");
    ok.type = "button";
    ok.disabled = !(this.rangeStart != null && this.rangeEnd != null);
    ok.addEventListener("click", function () { self.confirmRange(); });
    footer.appendChild(hint);
    footer.appendChild(ok);
    this.panel.appendChild(footer);
  };

  DateSelect.prototype.shiftRange = function (dir) {
    this.rangeMonth += dir;
    if (this.rangeMonth > 11) { this.rangeMonth = 0; this.rangeYear++; }
    if (this.rangeMonth < 0) { this.rangeMonth = 11; this.rangeYear--; }
  };

  DateSelect.prototype.updateRangeSelection = function () {
    if (!this.panel || this.type !== "range") return;
    var monthData;
    var secondYear = this.rangeMonth === 11 ? this.rangeYear + 1 : this.rangeYear;
    var secondMonth = this.rangeMonth === 11 ? 0 : this.rangeMonth + 1;
    if (this.isMobile) monthData = [[this.rangeYear, this.rangeMonth]];
    else monthData = [[this.rangeYear, this.rangeMonth], [secondYear, secondMonth]];

    var calendars = this.panel.querySelectorAll(".ds-cal");
    for (var i = 0; i < calendars.length; i++) {
      var buttons = calendars[i].querySelectorAll(".ds-days .ds-day");
      var cells = this.buildDateCells(monthData[i][0], monthData[i][1], true);
      for (var j = 0; j < buttons.length; j++) {
        buttons[j].className = this.dayClass(cells[j]);
        buttons[j].disabled = cells[j].disabled;
        buttons[j].setAttribute("aria-label", this.cellAriaLabel(cells[j]));
        if (cells[j].start || cells[j].end) buttons[j].setAttribute("aria-selected", "true");
        else buttons[j].removeAttribute("aria-selected");
      }
    }
    var hint = this.panel.querySelector(".ds-range-hint");
    if (hint) hint.textContent = this.rangeHint();
    var ok = this.panel.querySelector(".ds-range-footer .ds-ok");
    if (ok) ok.disabled = !(this.rangeStart != null && this.rangeEnd != null);
  };

  DateSelect.prototype.pickRange = function (cell) {
    if (this.rangeStart == null || (this.rangeStart != null && this.rangeEnd != null)) {
      this.rangeStart = cell.ts;
      this.rangeEnd = null;
      this.hoverDay = null;
    } else if (cell.ts < this.rangeStart) {
      this.rangeEnd = this.rangeStart;
      this.rangeStart = cell.ts;
    } else {
      this.rangeEnd = cell.ts;
    }
  };

  DateSelect.prototype.rangeHint = function () {
    if (this.rangeStart == null) return "请选择开始日期";
    if (this.rangeEnd == null) return "请选择结束日期";
    var s = tsToYMD(this.rangeStart);
    var e = tsToYMD(this.rangeEnd);
    return this.displayValue([formatDate(s.y, s.m, s.d), formatDate(e.y, e.m, e.d)]);
  };

  DateSelect.prototype.confirmRange = function () {
    if (this.rangeStart == null || this.rangeEnd == null) return;
    var s = tsToYMD(this.rangeStart);
    var e = tsToYMD(this.rangeEnd);
    this.setValue([
      this.serializeDate(new Date(s.y, s.m, s.d)),
      this.serializeDate(new Date(e.y, e.m, e.d))
    ]);
    this.close();
  };

  function datasetToOptions(el) {
    var d = el.dataset;
    var opts = {};
    ["type", "placeholder", "format", "valueFormat", "minDate", "maxDate", "name"].forEach(function (k) {
      if (d[k] != null) opts[k] = d[k];
    });
    if (d.timeStep != null) opts.timeStep = parseInt(d.timeStep, 10);
    if (d.clearable === "false") opts.clearable = false;
    var theme = {};
    Object.keys(d).forEach(function (k) {
      var m = k.match(/^theme([A-Z].+)$/);
      if (m) theme[m[1].charAt(0).toLowerCase() + m[1].slice(1)] = d[k];
    });
    if (Object.keys(theme).length) opts.theme = theme;
    return opts;
  }

  function init(selector, options) {
    if (!selector || (typeof selector === "object" && !selector.nodeType && !(selector instanceof NodeList))) {
      options = selector || {};
      selector = "[data-dateselect]";
    }
    var list = typeof selector === "string" ? document.querySelectorAll(selector) : selector;
    if (list instanceof Element) return createInstance(list, Object.assign({}, datasetToOptions(list), options || {}));
    return Array.prototype.map.call(list, function (el) {
      return createInstance(el, Object.assign({}, datasetToOptions(el), options || {}));
    });
  }

  function setTheme(themeObj) {
    addStyle();
    Object.keys(themeObj).forEach(function (key) {
      var cssKey = key.indexOf("--") === 0 ? key : "--ds-" + key.replace(/[A-Z]/g, function (m) { return "-" + m.toLowerCase(); });
      document.documentElement.style.setProperty(cssKey, themeObj[key]);
    });
  }

  function createInstance(target, options) {
    var el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) throw new Error("DateSelect target not found");
    if (el.__dateSelectInstance) return el.__dateSelectInstance;
    return new DateSelect(el, options);
  }

  global.DateSelect = {
    create: createInstance,
    init: init,
    setTheme: setTheme,
    version: "1.0.0"
  };
})(window);
