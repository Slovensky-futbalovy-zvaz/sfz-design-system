/* @ds-bundle: {"format":4,"namespace":"SFZ","components":[{"name":"Button"},{"name":"IconButton"},{"name":"Input"},{"name":"Textarea"},{"name":"Select"},{"name":"Checkbox"},{"name":"Toggle"},{"name":"Card"},{"name":"Frame"},{"name":"Badge"},{"name":"Chip"},{"name":"Alert"},{"name":"Toast"},{"name":"Avatar"},{"name":"Skeleton"},{"name":"EmptyState"},{"name":"Stepper"},{"name":"Accordion"},{"name":"AccordionItem"},{"name":"ProgressBar"},{"name":"Tabs"},{"name":"SectionTabs"},{"name":"NavBar"},{"name":"TabBar"},{"name":"Modal"},{"name":"Drawer"},{"name":"MenuPanel"},{"name":"MenuSheet"},{"name":"BottomSheet"},{"name":"Breadcrumbs"},{"name":"SearchField"},{"name":"SearchResults"},{"name":"Table"},{"name":"DataTable"},{"name":"Calendar"},{"name":"PitchScene"},{"name":"Icon"}]} */

var SFZ = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // g:react
  var require_react = __commonJS({
    "g:react"(exports, module) {
      module.exports = window.React;
    }
  });

  // ../ds/project/components/src/index.ts
  var index_exports = {};
  __export(index_exports, {
    Accordion: () => Accordion,
    AccordionItem: () => AccordionItem,
    Alert: () => Alert,
    Avatar: () => Avatar,
    Badge: () => Badge,
    BottomSheet: () => BottomSheet,
    Breadcrumbs: () => Breadcrumbs,
    Button: () => Button,
    Calendar: () => Calendar,
    Card: () => Card,
    Checkbox: () => Checkbox,
    Chip: () => Chip,
    DataTable: () => DataTable,
    Drawer: () => Drawer,
    EmptyState: () => EmptyState,
    Field: () => Field,
    Frame: () => Frame,
    ICON_PATHS: () => ICON_PATHS,
    Icon: () => Icon,
    IconButton: () => IconButton,
    Input: () => Input,
    MenuPanel: () => MenuPanel,
    SectionTabs: () => SectionTabs,
    MenuSheet: () => MenuSheet,
    Modal: () => Modal,
    NavBar: () => NavBar,
    PitchScene: () => PitchScene,
    ProgressBar: () => ProgressBar,
    SearchField: () => SearchField,
    SearchResults: () => SearchResults,
    Select: () => Select,
    Skeleton: () => Skeleton,
    Stepper: () => Stepper,
    TabBar: () => TabBar,
    Table: () => Table,
    Tabs: () => Tabs,
    Textarea: () => Textarea,
    Toast: () => Toast,
    Toggle: () => Toggle
  });

  // ../ds/project/components/src/icons.tsx
  var React = __toESM(require_react());
  var ICON_PATHS = {
    check: "M20 6 9 17l-5-5",
    x: "M18 6 6 18M6 6l12 12",
    search: "M21 21l-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z",
    "chevron-down": "m6 9 6 6 6-6",
    "chevron-up": "m18 15-6-6-6 6",
    "chevron-left": "m15 18-6-6 6-6",
    "chevron-right": "m9 18 6-6-6-6",
    "arrow-up-down": "m21 16-4 4-4-4M17 20V4M3 8l4-4 4 4M7 4v16",
    plus: "M5 12h14M12 5v14",
    minus: "M5 12h14",
    menu: "M4 6h16M4 12h16M4 18h16",
    home: "m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10",
    trophy: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z",
    calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    user: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    settings: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0",
    info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01",
    "alert-triangle": "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3zM12 9v4M12 17h.01",
    "check-circle": "M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3",
    "x-circle": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM15 9l-6 6M9 9l6 6",
    inbox: "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
    "file-text": "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
    "log-out": "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
    "more-horizontal": "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
    filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
    download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
    edit: "M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z",
    trash: "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
    loader: "M21 12a9 9 0 1 1-6.22-8.56",
    map: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zM15 5.764v15M9 3.236v15",
    "map-pin": "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    compass: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
    "book-open": "M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
    star: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
    flag: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
    handshake: "M11 17l2 2a1 1 0 1 0 3-3M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4M21 3l1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8",
    "clipboard-list": "M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01",
    "file-check": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2zM14 2v5a1 1 0 0 0 1 1h5M9 15l2 2 4-4",
    sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41",
    moon: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z",
    monitor: "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 21h8M12 17v4",
    "log-in": "M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",
    "external-link": "M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
    shield: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 7l-8.99 5.73a2 2 0 0 1-2.02 0L2 7"
  };
  function Icon({ name, size = 20, label, className, ...rest }) {
    var _a;
    const d = (_a = ICON_PATHS[name]) != null ? _a : ICON_PATHS.info;
    return /* @__PURE__ */ React.createElement(
      "svg",
      {
        className: ["sfz-icon", className].filter(Boolean).join(" "),
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        role: label ? "img" : void 0,
        "aria-label": label,
        "aria-hidden": label ? void 0 : true,
        ...rest
      },
      /* @__PURE__ */ React.createElement("path", { d })
    );
  }

  // ../ds/project/components/src/controls.tsx
  var React2 = __toESM(require_react());
  var cx = (...a) => a.filter(Boolean).join(" ");
  var Button = React2.forwardRef(function Button2({ variant = "primary", size = "md", icon, loading, block, className, children, disabled, type = "button", ...rest }, ref) {
    return /* @__PURE__ */ React2.createElement(
      "button",
      {
        ref,
        type,
        className: cx("sfz-btn", `sfz-btn--${variant}`, `sfz-btn--${size}`, block && "sfz-btn--block", loading && "is-loading", className),
        disabled: disabled || loading,
        "aria-busy": loading || void 0,
        ...rest
      },
      loading ? /* @__PURE__ */ React2.createElement(Icon, { name: "loader", className: "sfz-spin", size: size === "sm" ? 16 : 20 }) : icon ? /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: size === "sm" ? 16 : 20 }) : null,
      children && /* @__PURE__ */ React2.createElement("span", { className: "sfz-btn__label" }, children)
    );
  });
  var IconButton = React2.forwardRef(function IconButton2({ icon, label, variant = "tertiary", size = "md", className, type = "button", ...rest }, ref) {
    return /* @__PURE__ */ React2.createElement("button", { ref, type, className: cx("sfz-btn", "sfz-btn--icon", `sfz-btn--${variant}`, `sfz-btn--${size}`, className), "aria-label": label, title: label, ...rest }, /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: size === "sm" ? 16 : size === "lg" ? 24 : 20 }));
  });
  function Field({ label, hint, error, required, id, children, className }) {
    return /* @__PURE__ */ React2.createElement("div", { className: cx("sfz-field", error && "has-error", className) }, label && /* @__PURE__ */ React2.createElement("label", { className: "sfz-field__label", htmlFor: id }, label, required && /* @__PURE__ */ React2.createElement("span", { className: "sfz-field__req", "aria-hidden": "true" }, " *")), children, error ? /* @__PURE__ */ React2.createElement("p", { className: "sfz-field__error", role: "alert", id: id ? `${id}-error` : void 0 }, /* @__PURE__ */ React2.createElement(Icon, { name: "alert-triangle", size: 14 }), " ", error) : hint ? /* @__PURE__ */ React2.createElement("p", { className: "sfz-field__hint", id: id ? `${id}-hint` : void 0 }, hint) : null);
  }
  var Input = React2.forwardRef(function Input2({ label, hint, error, icon, id, className, required, ...rest }, ref) {
    const autoId = React2.useId();
    const inputId = id != null ? id : `sfz-in-${autoId}`;
    return /* @__PURE__ */ React2.createElement(Field, { label, hint, error, required, id: inputId, className }, /* @__PURE__ */ React2.createElement("div", { className: cx("sfz-input", icon && "has-icon") }, icon && /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: 18, className: "sfz-input__icon" }), /* @__PURE__ */ React2.createElement(
      "input",
      {
        ref,
        id: inputId,
        required,
        "aria-invalid": error ? true : void 0,
        "aria-describedby": error ? `${inputId}-error` : hint ? `${inputId}-hint` : void 0,
        ...rest
      }
    )));
  });
  var Textarea = React2.forwardRef(function Textarea2({ label, hint, error, id, className, required, rows = 4, ...rest }, ref) {
    const autoId = React2.useId();
    const inputId = id != null ? id : `sfz-ta-${autoId}`;
    return /* @__PURE__ */ React2.createElement(Field, { label, hint, error, required, id: inputId, className }, /* @__PURE__ */ React2.createElement("div", { className: "sfz-input sfz-input--textarea" }, /* @__PURE__ */ React2.createElement("textarea", { ref, id: inputId, rows, required, "aria-invalid": error ? true : void 0, ...rest })));
  });
  var Select = React2.forwardRef(function Select2({ label, hint, error, options, placeholder, id, className, required, ...rest }, ref) {
    const autoId = React2.useId();
    const inputId = id != null ? id : `sfz-sel-${autoId}`;
    return /* @__PURE__ */ React2.createElement(Field, { label, hint, error, required, id: inputId, className }, /* @__PURE__ */ React2.createElement("div", { className: "sfz-input sfz-input--select" }, /* @__PURE__ */ React2.createElement("select", { ref, id: inputId, required, "aria-invalid": error ? true : void 0, ...rest }, placeholder && /* @__PURE__ */ React2.createElement("option", { value: "" }, placeholder), options.map((o) => /* @__PURE__ */ React2.createElement("option", { key: o.value, value: o.value, disabled: o.disabled }, o.label))), /* @__PURE__ */ React2.createElement(Icon, { name: "chevron-down", size: 18, className: "sfz-input__chevron" })));
  });
  var Checkbox = React2.forwardRef(function Checkbox2({ label, description, className, id, ...rest }, ref) {
    const autoId = React2.useId();
    const inputId = id != null ? id : `sfz-cb-${autoId}`;
    return /* @__PURE__ */ React2.createElement("label", { className: cx("sfz-check", className), htmlFor: inputId }, /* @__PURE__ */ React2.createElement("input", { ref, type: "checkbox", id: inputId, ...rest }), /* @__PURE__ */ React2.createElement("span", { className: "sfz-check__box", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement(Icon, { name: "check", size: 14 })), /* @__PURE__ */ React2.createElement("span", { className: "sfz-check__text" }, /* @__PURE__ */ React2.createElement("span", { className: "sfz-check__label" }, label), description && /* @__PURE__ */ React2.createElement("span", { className: "sfz-check__desc" }, description)));
  });
  var Toggle = React2.forwardRef(function Toggle2({ label, description, className, id, ...rest }, ref) {
    const autoId = React2.useId();
    const inputId = id != null ? id : `sfz-tg-${autoId}`;
    return /* @__PURE__ */ React2.createElement("label", { className: cx("sfz-toggle", className), htmlFor: inputId }, /* @__PURE__ */ React2.createElement("span", { className: "sfz-check__text" }, /* @__PURE__ */ React2.createElement("span", { className: "sfz-check__label" }, label), description && /* @__PURE__ */ React2.createElement("span", { className: "sfz-check__desc" }, description)), /* @__PURE__ */ React2.createElement("input", { ref, type: "checkbox", role: "switch", id: inputId, ...rest }), /* @__PURE__ */ React2.createElement("span", { className: "sfz-toggle__track", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("span", { className: "sfz-toggle__thumb" })));
  });

  // ../ds/project/components/src/display.tsx
  var React3 = __toESM(require_react());
  var cx2 = (...a) => a.filter(Boolean).join(" ");
  function Card({ title, action, variant = "raised", footer, flush, className, children, ...rest }) {
    return /* @__PURE__ */ React3.createElement("section", { className: cx2("sfz-card", `sfz-card--${variant}`, flush && "sfz-card--flush", className), ...rest }, (title || action) && /* @__PURE__ */ React3.createElement("header", { className: "sfz-card__head" }, title && /* @__PURE__ */ React3.createElement("h3", { className: "sfz-card__title" }, title), action && /* @__PURE__ */ React3.createElement("div", { className: "sfz-card__action" }, action)), /* @__PURE__ */ React3.createElement("div", { className: "sfz-card__body" }, children), footer && /* @__PURE__ */ React3.createElement("footer", { className: "sfz-card__foot" }, footer));
  }
  function Frame({ className, children, ...rest }) {
    return /* @__PURE__ */ React3.createElement("div", { className: cx2("sfz-frame", className), ...rest }, children);
  }
  function Badge({ tone = "neutral", dot, className, children, ...rest }) {
    return /* @__PURE__ */ React3.createElement("span", { className: cx2("sfz-badge", `sfz-badge--${tone}`, className), ...rest }, dot && /* @__PURE__ */ React3.createElement("span", { className: "sfz-badge__dot", "aria-hidden": "true" }), children);
  }
  function Chip({ selected, icon, onRemove, className, children, type = "button", ...rest }) {
    return /* @__PURE__ */ React3.createElement("button", { type, className: cx2("sfz-chip", selected && "is-selected", className), "aria-pressed": onRemove ? void 0 : selected, ...rest }, icon && /* @__PURE__ */ React3.createElement(Icon, { name: icon, size: 16 }), /* @__PURE__ */ React3.createElement("span", null, children), onRemove && /* @__PURE__ */ React3.createElement(
      "span",
      {
        className: "sfz-chip__remove",
        role: "button",
        "aria-label": "Odstr\xE1ni\u0165",
        tabIndex: 0,
        onClick: (e) => {
          e.stopPropagation();
          onRemove();
        },
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            onRemove();
          }
        }
      },
      /* @__PURE__ */ React3.createElement(Icon, { name: "x", size: 14 })
    ));
  }
  var toneIcon = { info: "info", success: "check-circle", warning: "alert-triangle", danger: "x-circle" };
  function Alert({ tone = "info", title, onClose, action, className, children, ...rest }) {
    return /* @__PURE__ */ React3.createElement("div", { className: cx2("sfz-alert", `sfz-alert--${tone}`, className), role: tone === "danger" || tone === "warning" ? "alert" : "status", ...rest }, /* @__PURE__ */ React3.createElement(Icon, { name: toneIcon[tone], size: 20, className: "sfz-alert__icon" }), /* @__PURE__ */ React3.createElement("div", { className: "sfz-alert__body" }, title && /* @__PURE__ */ React3.createElement("p", { className: "sfz-alert__title" }, title), /* @__PURE__ */ React3.createElement("div", { className: "sfz-alert__text" }, children), action && /* @__PURE__ */ React3.createElement("div", { className: "sfz-alert__action" }, action)), onClose && /* @__PURE__ */ React3.createElement("button", { type: "button", className: "sfz-alert__close", "aria-label": "Zavrie\u0165", onClick: onClose }, /* @__PURE__ */ React3.createElement(Icon, { name: "x", size: 18 })));
  }
  function Toast({ items, onDismiss, position = "bottom" }) {
    return /* @__PURE__ */ React3.createElement("div", { className: cx2("sfz-toast-region", `sfz-toast-region--${position}`), "aria-live": "polite", "aria-relevant": "additions" }, items.map((t) => /* @__PURE__ */ React3.createElement("div", { key: t.id, className: cx2("sfz-toast", t.tone && `sfz-toast--${t.tone}`), role: "status" }, t.tone && /* @__PURE__ */ React3.createElement(Icon, { name: toneIcon[t.tone], size: 18 }), /* @__PURE__ */ React3.createElement("span", { className: "sfz-toast__msg" }, t.message), t.actionLabel && /* @__PURE__ */ React3.createElement("button", { type: "button", className: "sfz-toast__action", onClick: t.onAction }, t.actionLabel), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "sfz-toast__close", "aria-label": "Zavrie\u0165", onClick: () => onDismiss(t.id) }, /* @__PURE__ */ React3.createElement(Icon, { name: "x", size: 16 })))));
  }
  function Avatar({ name, src, size = "md", status, className, ...rest }) {
    const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
    return /* @__PURE__ */ React3.createElement("span", { className: cx2("sfz-avatar", `sfz-avatar--${size}`, className), title: name, ...rest }, src ? /* @__PURE__ */ React3.createElement("img", { src, alt: name }) : /* @__PURE__ */ React3.createElement("span", { "aria-label": name, role: "img" }, initials), status && /* @__PURE__ */ React3.createElement("span", { className: cx2("sfz-avatar__status", `is-${status}`), "aria-hidden": "true" }));
  }
  function Skeleton({ shape = "text", width, height, lines = 1, className, style, ...rest }) {
    if (shape === "text" && lines > 1) {
      return /* @__PURE__ */ React3.createElement("span", { className: cx2("sfz-skeleton-group", className), "aria-hidden": "true", ...rest }, Array.from({ length: lines }).map((_, i) => /* @__PURE__ */ React3.createElement("span", { key: i, className: "sfz-skeleton sfz-skeleton--text", style: { width: i === lines - 1 ? "60%" : width != null ? width : "100%" } })));
    }
    return /* @__PURE__ */ React3.createElement("span", { className: cx2("sfz-skeleton", `sfz-skeleton--${shape}`, className), style: { width, height, ...style }, "aria-hidden": "true", ...rest });
  }
  function EmptyState({ icon = "inbox", title, description, action, className }) {
    return /* @__PURE__ */ React3.createElement("div", { className: cx2("sfz-empty", className) }, /* @__PURE__ */ React3.createElement("span", { className: "sfz-empty__icon" }, /* @__PURE__ */ React3.createElement(Icon, { name: icon, size: 28 })), /* @__PURE__ */ React3.createElement("h3", { className: "sfz-empty__title" }, title), description && /* @__PURE__ */ React3.createElement("p", { className: "sfz-empty__desc" }, description), action && /* @__PURE__ */ React3.createElement("div", { className: "sfz-empty__action" }, action));
  }
  function Stepper({ steps, current, orientation = "horizontal", className }) {
    return /* @__PURE__ */ React3.createElement("ol", { className: cx2("sfz-stepper", `sfz-stepper--${orientation}`, className) }, steps.map((s, i) => {
      const state = i < current ? "done" : i === current ? "current" : "todo";
      return /* @__PURE__ */ React3.createElement("li", { key: i, className: cx2("sfz-step", `is-${state}`), "aria-current": state === "current" ? "step" : void 0 }, /* @__PURE__ */ React3.createElement("span", { className: "sfz-step__marker", "aria-hidden": "true" }, state === "done" ? /* @__PURE__ */ React3.createElement(Icon, { name: "check", size: 14 }) : i + 1), /* @__PURE__ */ React3.createElement("span", { className: "sfz-step__text" }, /* @__PURE__ */ React3.createElement("span", { className: "sfz-step__label" }, s.label), s.description && /* @__PURE__ */ React3.createElement("span", { className: "sfz-step__desc" }, s.description)));
    }));
  }

  function Accordion({ className, children, ...rest }) {
    return /* @__PURE__ */ React3.createElement("div", { className: cx2("sfz-accordion", className), ...rest }, children);
  }
  function AccordionItem({ title, subtitle, defaultOpen, className, children, ...rest }) {
    return /* @__PURE__ */ React3.createElement("details", { className: cx2("sfz-accordion__item", className), open: defaultOpen, ...rest }, /* @__PURE__ */ React3.createElement("summary", { className: "sfz-accordion__summary" }, /* @__PURE__ */ React3.createElement("span", { className: "sfz-accordion__text" }, /* @__PURE__ */ React3.createElement("span", { className: "sfz-accordion__title" }, title), subtitle && /* @__PURE__ */ React3.createElement("span", { className: "sfz-accordion__subtitle" }, subtitle)), /* @__PURE__ */ React3.createElement("span", { className: "sfz-accordion__chevron", "aria-hidden": "true" }, /* @__PURE__ */ React3.createElement(Icon, { name: "chevron-down", size: 18 }))), /* @__PURE__ */ React3.createElement("div", { className: "sfz-accordion__body" }, children));
  }
  function ProgressBar({ value, max = 100, label, valueText, tone = "brand", className, ...rest }) {
    const pct = Math.max(0, Math.min(100, Math.round(value / max * 100))) || 0;
    return /* @__PURE__ */ React3.createElement(
      "div",
      {
        role: "progressbar",
        "aria-label": label,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": pct,
        "aria-valuetext": valueText,
        className: cx2("sfz-progress", `sfz-progress--${tone}`, className),
        ...rest
      },
      /* @__PURE__ */ React3.createElement("span", { className: "sfz-progress__bar", style: { width: `${pct}%` } })
    );
  }

  // ../ds/project/components/src/navigation.tsx
  var React4 = __toESM(require_react());
  var cx3 = (...a) => a.filter(Boolean).join(" ");
  function Tabs({ items, value, onChange, variant = "underline", className, ...rest }) {
    const refs = React4.useRef([]);
    const onKey = (e, i) => {
      var _a;
      const enabled = items.map((it, idx) => !it.disabled ? idx : -1).filter((x) => x >= 0);
      const pos = enabled.indexOf(i);
      let next = -1;
      if (e.key === "ArrowRight") next = enabled[(pos + 1) % enabled.length];
      if (e.key === "ArrowLeft") next = enabled[(pos - 1 + enabled.length) % enabled.length];
      if (e.key === "Home") next = enabled[0];
      if (e.key === "End") next = enabled[enabled.length - 1];
      if (next >= 0) {
        e.preventDefault();
        onChange(items[next].id);
        (_a = refs.current[next]) == null ? void 0 : _a.focus();
      }
    };
    return /* @__PURE__ */ React4.createElement("div", { className: cx3("sfz-tabs", `sfz-tabs--${variant}`, className), role: "tablist", "aria-label": rest["aria-label"] }, items.map((it, i) => /* @__PURE__ */ React4.createElement(
      "button",
      {
        key: it.id,
        ref: (el) => {
          refs.current[i] = el;
        },
        type: "button",
        role: "tab",
        id: `tab-${it.id}`,
        "aria-selected": value === it.id,
        "aria-controls": `panel-${it.id}`,
        tabIndex: value === it.id ? 0 : -1,
        disabled: it.disabled,
        className: cx3("sfz-tab", value === it.id && "is-active"),
        onClick: () => onChange(it.id),
        onKeyDown: (e) => onKey(e, i)
      },
      it.icon && /* @__PURE__ */ React4.createElement(Icon, { name: it.icon, size: 18 }),
      /* @__PURE__ */ React4.createElement("span", null, it.label),
      typeof it.count === "number" && /* @__PURE__ */ React4.createElement("span", { className: "sfz-tab__count" }, it.count)
    )));
  }
  function SectionTabs({ items, linkAs: L = "a", className, ...rest }) {
    var _a;
    const row = React4.useRef(null);
    const active = (_a = items.find((it) => it.active)) == null ? void 0 : _a.id;
    React4.useEffect(() => {
      var _a2, _b;
      const el = (_a2 = row.current) == null ? void 0 : _a2.querySelector('[aria-current="page"]');
      (_b = el == null ? void 0 : el.scrollIntoView) == null ? void 0 : _b.call(el, { block: "nearest", inline: "center" });
    }, [active]);
    return /* @__PURE__ */ React4.createElement("nav", { "aria-label": rest["aria-label"], className: cx3("sfz-sectiontabs", className) }, /* @__PURE__ */ React4.createElement("div", { ref: row, className: "sfz-sectiontabs__scroll" }, /* @__PURE__ */ React4.createElement("div", { className: "sfz-sectiontabs__track" }, items.map((it) => /* @__PURE__ */ React4.createElement(L, { key: it.id, href: it.href, "aria-current": it.active ? "page" : void 0, className: cx3("sfz-sectiontab", it.active && "is-active") }, it.icon && /* @__PURE__ */ React4.createElement(Icon, { name: it.icon, size: 18 }), /* @__PURE__ */ React4.createElement("span", null, it.label))))));
  }
  function NavBar({ brand, brandHref = "/", items, actions, tone = "light", onMenu, className }) {
    return /* @__PURE__ */ React4.createElement("header", { className: cx3("sfz-navbar", `sfz-navbar--${tone}`, className) }, /* @__PURE__ */ React4.createElement("div", { className: "sfz-navbar__inner" }, onMenu && /* @__PURE__ */ React4.createElement("button", { type: "button", className: "sfz-navbar__menu", "aria-label": "Menu", onClick: onMenu }, /* @__PURE__ */ React4.createElement(Icon, { name: "menu", size: 22 })), /* @__PURE__ */ React4.createElement("a", { className: "sfz-navbar__brand", href: brandHref }, brand), /* @__PURE__ */ React4.createElement("nav", { className: "sfz-navbar__nav", "aria-label": "Hlavn\xE1 navig\xE1cia" }, items.map((it) => {
      var _a;
      return /* @__PURE__ */ React4.createElement("a", { key: it.id, href: (_a = it.href) != null ? _a : "#", onClick: it.onClick, className: cx3("sfz-navbar__link", it.active && "is-active"), "aria-current": it.active ? "page" : void 0 }, it.icon && /* @__PURE__ */ React4.createElement(Icon, { name: it.icon, size: 18 }), it.label);
    })), actions && /* @__PURE__ */ React4.createElement("div", { className: "sfz-navbar__actions" }, actions)));
  }
  function TabBar({ items, value, onChange, className }) {
    return /* @__PURE__ */ React4.createElement("nav", { className: cx3("sfz-tabbar", className), "aria-label": "Navig\xE1cia" }, items.slice(0, 5).map((it) => {
      var _a;
      const active = it.id === value;
      return /* @__PURE__ */ React4.createElement(
        "a",
        {
          key: it.id,
          href: (_a = it.href) != null ? _a : "#",
          className: cx3("sfz-tabbar__item", active && "is-active"),
          "aria-current": active ? "page" : void 0,
          onClick: (e) => {
            var _a2;
            if (!it.href) e.preventDefault();
            (_a2 = it.onClick) == null ? void 0 : _a2.call(it);
            onChange == null ? void 0 : onChange(it.id);
          }
        },
        /* @__PURE__ */ React4.createElement("span", { className: "sfz-tabbar__icon" }, /* @__PURE__ */ React4.createElement(Icon, { name: it.icon, size: 24 }), it.badge ? /* @__PURE__ */ React4.createElement("span", { className: "sfz-tabbar__badge" }, it.badge > 99 ? "99+" : it.badge) : null),
        /* @__PURE__ */ React4.createElement("span", { className: "sfz-tabbar__label" }, it.label)
      );
    }));
  }
  function useLockBody(open) {
    React4.useEffect(() => {
      if (!open) return;
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }, [open]);
  }
  function useEscape(open, onClose) {
    React4.useEffect(() => {
      if (!open) return;
      const h = (e) => {
        if (e.key === "Escape") onClose();
      };
      document.addEventListener("keydown", h);
      return () => document.removeEventListener("keydown", h);
    }, [open, onClose]);
  }
  function Modal({ open, onClose, title, children, footer, size = "md", sheetOnMobile = true }) {
    useLockBody(open);
    useEscape(open, onClose);
    const ref = React4.useRef(null);
    React4.useEffect(() => {
      var _a;
      if (open) (_a = ref.current) == null ? void 0 : _a.focus();
    }, [open]);
    if (!open) return null;
    const id = `sfz-modal-${title.replace(/\W+/g, "-").toLowerCase()}`;
    return /* @__PURE__ */ React4.createElement("div", { className: "sfz-overlay", role: "presentation", onMouseDown: (e) => {
      if (e.target === e.currentTarget) onClose();
    } }, /* @__PURE__ */ React4.createElement("div", { ref, tabIndex: -1, role: "dialog", "aria-modal": "true", "aria-labelledby": id, className: cx3("sfz-modal", `sfz-modal--${size}`, sheetOnMobile && "sfz-modal--sheet") }, /* @__PURE__ */ React4.createElement("header", { className: "sfz-modal__head" }, /* @__PURE__ */ React4.createElement("h2", { id, className: "sfz-modal__title" }, title), /* @__PURE__ */ React4.createElement("button", { type: "button", className: "sfz-modal__close", "aria-label": "Zavrie\u0165", onClick: onClose }, /* @__PURE__ */ React4.createElement(Icon, { name: "x", size: 20 }))), /* @__PURE__ */ React4.createElement("div", { className: "sfz-modal__body" }, children), footer && /* @__PURE__ */ React4.createElement("footer", { className: "sfz-modal__foot" }, footer)));
  }
  function Drawer({ open, onClose, title, side = "left", children, width = 320 }) {
    useLockBody(open);
    useEscape(open, onClose);
    if (!open) return null;
    return /* @__PURE__ */ React4.createElement("div", { className: "sfz-overlay sfz-overlay--drawer", role: "presentation", onMouseDown: (e) => {
      if (e.target === e.currentTarget) onClose();
    } }, /* @__PURE__ */ React4.createElement("aside", { role: "dialog", "aria-modal": "true", "aria-label": title != null ? title : "Panel", className: cx3("sfz-drawer", `sfz-drawer--${side}`), style: { width: `min(85vw, ${width}px)` } }, /* @__PURE__ */ React4.createElement("header", { className: "sfz-drawer__head" }, title && /* @__PURE__ */ React4.createElement("h2", { className: "sfz-drawer__title" }, title), /* @__PURE__ */ React4.createElement("button", { type: "button", className: "sfz-modal__close", "aria-label": "Zavrie\u0165", onClick: onClose }, /* @__PURE__ */ React4.createElement(Icon, { name: "x", size: 20 }))), /* @__PURE__ */ React4.createElement("div", { className: "sfz-drawer__body" }, children)));
  }

  function useSheetFocus(open, panel, onClose, initialFocus) {
    const close = React4.useRef(onClose);
    React4.useEffect(() => {
      close.current = onClose;
    });
    React4.useEffect(() => {
      var _a;
      if (!open) return;
      const from = document.activeElement;
      const node = panel.current;
      (_a = node == null ? void 0 : node.querySelector(initialFocus)) == null ? void 0 : _a.focus();
      const onKey = (e) => {
        if (e.key === "Escape") close.current();
      };
      document.addEventListener("keydown", onKey);
      return () => {
        var _a2;
        document.removeEventListener("keydown", onKey);
        const now = document.activeElement;
        if (!now || now === document.body || (node == null ? void 0 : node.contains(now))) (_a2 = from == null ? void 0 : from.focus) == null ? void 0 : _a2.call(from);
      };
    }, [open, panel, initialFocus]);
  }
  function MenuPanel({ sections, columns = "auto", onPick, linkAs: L = "a", className }) {
    const uid = React4.useId();
    return /* @__PURE__ */ React4.createElement("div", { className: cx3("sfz-menupanel", `sfz-menupanel--${columns}`, className) }, sections.map((s) => /* @__PURE__ */ React4.createElement("section", { key: s.id, className: "sfz-menupanel__section", "aria-labelledby": `${uid}-${s.id}` }, /* @__PURE__ */ React4.createElement("h3", { id: `${uid}-${s.id}`, className: "sfz-menupanel__title" }, s.title), /* @__PURE__ */ React4.createElement("ul", { className: "sfz-menupanel__list" }, s.items.map((it) => /* @__PURE__ */ React4.createElement("li", { key: it.id }, /* @__PURE__ */ React4.createElement(L, { href: it.href, onClick: onPick, "aria-current": it.active ? "page" : void 0, className: cx3("sfz-menupanel__link", it.active && "is-active") }, it.icon && /* @__PURE__ */ React4.createElement(Icon, { name: it.icon, size: columns === "list" ? 20 : 18 }), /* @__PURE__ */ React4.createElement("span", null, it.label), columns === "list" && /* @__PURE__ */ React4.createElement(Icon, { name: "chevron-right", size: 18, className: "sfz-menupanel__chevron" }))))))));
  }
  function MenuSheet({ open, onClose, title, sections, escHint = "zavrie", id, linkAs }) {
    const panel = React4.useRef(null);
    useSheetFocus(open, panel, onClose, "a[href]");
    if (!open) return null;
    return /* @__PURE__ */ React4.createElement(React4.Fragment, null, /* @__PURE__ */ React4.createElement("div", { className: "sfz-menusheet__scrim", "aria-hidden": "true", onClick: onClose }), /* @__PURE__ */ React4.createElement("div", { ref: panel, id, role: "dialog", "aria-label": title, className: "sfz-menusheet" }, /* @__PURE__ */ React4.createElement(MenuPanel, { sections, onPick: onClose, linkAs }), escHint !== null && /* @__PURE__ */ React4.createElement("p", { className: "sfz-menusheet__foot" }, /* @__PURE__ */ React4.createElement("kbd", { className: "sfz-kbd" }, "Esc"), escHint)));
  }
  const SHEET_CLOSE_DRAG = 80;
  function BottomSheet({ open, onClose, title, children, closeLabel = "Zavrie\u0165", id, aboveTabBar = true }) {
    const panel = React4.useRef(null);
    const drag = React4.useRef(null);
    const titleId = React4.useId();
    useSheetFocus(open, panel, onClose, "button");
    if (!open) return null;
    const onPointerDown = (e) => {
      var _a, _b;
      if (e.target.closest("button")) return;
      drag.current = { y: e.clientY, dy: 0 };
      (_b = (_a = e.currentTarget).setPointerCapture) == null ? void 0 : _b.call(_a, e.pointerId);
    };
    const onPointerMove = (e) => {
      if (!drag.current || !panel.current) return;
      drag.current.dy = Math.max(0, e.clientY - drag.current.y);
      panel.current.style.transform = `translateY(${drag.current.dy}px)`;
    };
    const onPointerUp = () => {
      var _a, _b;
      const moved = (_b = (_a = drag.current) == null ? void 0 : _a.dy) != null ? _b : 0;
      drag.current = null;
      if (panel.current) panel.current.style.transform = "";
      if (moved > SHEET_CLOSE_DRAG) onClose();
    };
    return /* @__PURE__ */ React4.createElement(React4.Fragment, null, /* @__PURE__ */ React4.createElement("div", { className: cx3("sfz-bottomsheet__scrim", aboveTabBar && "is-above-tabbar"), "aria-hidden": "true", onClick: onClose }), /* @__PURE__ */ React4.createElement("div", { ref: panel, id, role: "dialog", "aria-modal": "true", "aria-labelledby": titleId, className: cx3("sfz-bottomsheet", aboveTabBar && "is-above-tabbar") }, /* @__PURE__ */ React4.createElement("div", { className: "sfz-bottomsheet__head", onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp }, /* @__PURE__ */ React4.createElement("span", { className: "sfz-bottomsheet__grip", "aria-hidden": "true" }), /* @__PURE__ */ React4.createElement("div", { className: "sfz-bottomsheet__bar" }, /* @__PURE__ */ React4.createElement("h2", { id: titleId, className: "sfz-bottomsheet__title" }, title), /* @__PURE__ */ React4.createElement(IconButton, { icon: "x", label: closeLabel, onClick: onClose }))), /* @__PURE__ */ React4.createElement("div", { className: "sfz-bottomsheet__body" }, children)));
  }
  function Breadcrumbs({ items, label = "Cesta k str\xE1nke", linkAs: L = "a", className }) {
    if (items.length < 2) return null;
    const parent = items.length - 2;
    return /* @__PURE__ */ React4.createElement("nav", { "aria-label": label, className: cx3("sfz-breadcrumbs", className) }, /* @__PURE__ */ React4.createElement("ol", { className: "sfz-breadcrumbs__list" }, items.map((it, i) => {
      const last = i === items.length - 1;
      return /* @__PURE__ */ React4.createElement("li", { key: `${i}-${it.label}`, className: cx3("sfz-breadcrumbs__item", i < parent && "is-collapsed") }, i > 0 && /* @__PURE__ */ React4.createElement("span", { "aria-hidden": "true", className: "sfz-breadcrumbs__sep" }, /* @__PURE__ */ React4.createElement(Icon, { name: "chevron-right", size: 14 })), i === parent && /* @__PURE__ */ React4.createElement("span", { "aria-hidden": "true", className: "sfz-breadcrumbs__back" }, /* @__PURE__ */ React4.createElement(Icon, { name: "chevron-left", size: 14 })), last ? /* @__PURE__ */ React4.createElement("span", { "aria-current": "page", className: "sfz-breadcrumbs__current" }, it.label) : it.href ? /* @__PURE__ */ React4.createElement(L, { href: it.href, className: "sfz-breadcrumbs__link" }, it.label) : /* @__PURE__ */ React4.createElement("span", { className: "sfz-breadcrumbs__text" }, it.label));
    })));
  }
  const SearchField = React4.forwardRef(function SearchField2({ label, shortcut, size = "md", className, id, placeholder, type = "search", autoComplete = "off", ...rest }, ref) {
    const auto = React4.useId();
    const fieldId = id != null ? id : auto;
    return /* @__PURE__ */ React4.createElement("span", { className: cx3("sfz-search", `sfz-search--${size}`, shortcut && "has-shortcut", className) }, /* @__PURE__ */ React4.createElement("label", { htmlFor: fieldId, className: "sfz-visually-hidden" }, label), /* @__PURE__ */ React4.createElement("span", { className: "sfz-search__icon", "aria-hidden": "true" }, /* @__PURE__ */ React4.createElement(Icon, { name: "search", size: 18 })), /* @__PURE__ */ React4.createElement("input", { ref, id: fieldId, type, autoComplete, placeholder: placeholder != null ? placeholder : label, className: "sfz-search__input", ...rest }), shortcut && /* @__PURE__ */ React4.createElement("kbd", { className: "sfz-kbd sfz-search__kbd", "aria-hidden": "true" }, shortcut));
  });
  function SearchResults({
    hits,
    status,
    listId,
    activeIndex = -1,
    onPick,
    allLink,
    label = "V\xFDsledky h\u013Eadania",
    idleText,
    emptyText = "Ni\u010D sa nena\u0161lo.",
    errorText = "H\u013Eadanie zlyhalo. Sk\xFAste to znova.",
    statusText,
    linkAs: L = "a",
    className
  }) {
    if (status === "idle") {
      return /* @__PURE__ */ React4.createElement("div", { className: cx3("sfz-searchresults", className) }, idleText && /* @__PURE__ */ React4.createElement("p", { className: "sfz-searchresults__note" }, idleText));
    }
    return /* @__PURE__ */ React4.createElement("div", { className: cx3("sfz-searchresults", className) }, /* @__PURE__ */ React4.createElement("p", { className: "sfz-visually-hidden", role: "status" }, status === "done" ? statusText != null ? statusText : "" : ""), status === "error" && /* @__PURE__ */ React4.createElement("p", { className: "sfz-searchresults__note" }, errorText), status === "done" && hits.length === 0 && /* @__PURE__ */ React4.createElement("p", { className: "sfz-searchresults__note" }, emptyText), /* @__PURE__ */ React4.createElement("ul", { id: listId, role: "listbox", "aria-label": label, className: "sfz-searchresults__list" }, hits.map((hit, i) => /* @__PURE__ */ React4.createElement("li", { key: hit.id, role: "option", "aria-selected": i === activeIndex }, /* @__PURE__ */ React4.createElement(L, { id: `${listId}-${i}`, href: hit.href, onClick: onPick, tabIndex: -1, className: cx3("sfz-searchresults__hit", i === activeIndex && "is-active") }, hit.overline && /* @__PURE__ */ React4.createElement("span", { className: "sfz-searchresults__overline" }, hit.overline), /* @__PURE__ */ React4.createElement("span", { className: "sfz-searchresults__title" }, hit.title), hit.snippet && /* @__PURE__ */ React4.createElement("span", { className: "sfz-searchresults__snippet" }, hit.snippet))))), allLink && /* @__PURE__ */ React4.createElement(L, { id: `${listId}-${hits.length}`, href: allLink.href, onClick: onPick, tabIndex: -1, className: cx3("sfz-searchresults__all", activeIndex === hits.length && "is-active") }, /* @__PURE__ */ React4.createElement(Icon, { name: "search", size: 18 }), allLink.label));
  }

  // ../ds/project/components/src/data.tsx
  var React5 = __toESM(require_react());
  var cx4 = (...a) => a.filter(Boolean).join(" ");
  function Table({ columns, rows, rowKey, onRowClick, density = "comfortable", caption, stackOnMobile = true, sort, onSort, className }) {
    return /* @__PURE__ */ React5.createElement("div", { className: cx4("sfz-table-wrap", className) }, /* @__PURE__ */ React5.createElement("table", { className: cx4("sfz-table", `sfz-table--${density}`, stackOnMobile && "sfz-table--stack", onRowClick && "is-clickable") }, caption && /* @__PURE__ */ React5.createElement("caption", { className: "sfz-visually-hidden" }, caption), /* @__PURE__ */ React5.createElement("thead", null, /* @__PURE__ */ React5.createElement("tr", null, columns.map((c) => /* @__PURE__ */ React5.createElement("th", { key: c.key, scope: "col", style: { width: c.width, textAlign: c.align }, className: cx4(c.hideOnMobile && "sfz-hide-mobile"), "aria-sort": c.sortable && (sort == null ? void 0 : sort.key) === c.key ? sort.dir === "asc" ? "ascending" : "descending" : void 0 }, c.sortable && onSort ? /* @__PURE__ */ React5.createElement("button", { type: "button", className: cx4("sfz-table__sort", (sort == null ? void 0 : sort.key) === c.key && "is-active"), onClick: () => onSort(c.key) }, c.header, /* @__PURE__ */ React5.createElement(Icon, { name: (sort == null ? void 0 : sort.key) === c.key ? sort.dir === "asc" ? "chevron-up" : "chevron-down" : "arrow-up-down", size: 14 })) : c.header)))), /* @__PURE__ */ React5.createElement("tbody", null, rows.map((r) => /* @__PURE__ */ React5.createElement("tr", { key: rowKey(r), onClick: onRowClick ? () => onRowClick(r) : void 0, tabIndex: onRowClick ? 0 : void 0, onKeyDown: onRowClick ? (e) => {
      if (e.key === "Enter") onRowClick(r);
    } : void 0 }, columns.map((c) => {
      var _a;
      return /* @__PURE__ */ React5.createElement("td", { key: c.key, "data-label": c.header, style: { textAlign: c.align }, className: cx4(c.align === "right" && "is-num", c.hideOnMobile && "sfz-hide-mobile") }, c.render ? c.render(r) : String((_a = r[c.key]) != null ? _a : ""));
    }))))));
  }
  function DataTable({ rows, columns, searchable = true, searchPlaceholder = "H\u013Eada\u0165", filters = [], pageSize = 10, toolbar, emptyTitle = "\u017Diadne z\xE1znamy", ...tableProps }) {
    const [q, setQ] = React5.useState("");
    const [sort, setSort] = React5.useState(null);
    const [page, setPage] = React5.useState(0);
    const [fvals, setFvals] = React5.useState({});
    const filtered = React5.useMemo(() => {
      let out = rows;
      if (q.trim()) {
        const needle = q.toLowerCase();
        out = out.filter((r) => columns.some((c) => {
          var _a;
          return String((_a = r[c.key]) != null ? _a : "").toLowerCase().includes(needle);
        }));
      }
      for (const [k, v] of Object.entries(fvals)) if (v) out = out.filter((r) => String(r[k]) === v);
      if (sort) {
        const dir = sort.dir === "asc" ? 1 : -1;
        out = [...out].sort((a, b) => {
          const av = a[sort.key], bv = b[sort.key];
          if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
          return String(av != null ? av : "").localeCompare(String(bv != null ? bv : ""), "sk") * dir;
        });
      }
      return out;
    }, [rows, q, fvals, sort, columns]);
    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const safePage = Math.min(page, pages - 1);
    const slice = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);
    return /* @__PURE__ */ React5.createElement("div", { className: "sfz-datatable" }, /* @__PURE__ */ React5.createElement("div", { className: "sfz-datatable__bar" }, searchable && /* @__PURE__ */ React5.createElement(Input, { icon: "search", placeholder: searchPlaceholder, value: q, onChange: (e) => {
      setQ(e.target.value);
      setPage(0);
    }, "aria-label": searchPlaceholder }), filters.map((f) => {
      var _a;
      return /* @__PURE__ */ React5.createElement(Select, { key: f.key, placeholder: f.label, "aria-label": f.label, options: f.options.map((o) => ({ value: o, label: o })), value: (_a = fvals[f.key]) != null ? _a : "", onChange: (e) => {
        setFvals({ ...fvals, [f.key]: e.target.value });
        setPage(0);
      } });
    }), toolbar && /* @__PURE__ */ React5.createElement("div", { className: "sfz-datatable__tools" }, toolbar)), slice.length === 0 ? /* @__PURE__ */ React5.createElement(EmptyState, { icon: "search", title: emptyTitle, description: q ? `Pre \u201E${q}\u201C sa ni\u010D nena\u0161lo.` : void 0 }) : /* @__PURE__ */ React5.createElement(
      Table,
      {
        ...tableProps,
        rows: slice,
        columns,
        sort,
        onSort: (key) => setSort((s) => (s == null ? void 0 : s.key) === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" })
      }
    ), /* @__PURE__ */ React5.createElement("div", { className: "sfz-datatable__foot" }, /* @__PURE__ */ React5.createElement("span", { className: "sfz-datatable__count" }, filtered.length, " z\xE1znamov"), /* @__PURE__ */ React5.createElement("div", { className: "sfz-datatable__pager" }, /* @__PURE__ */ React5.createElement(IconButton, { icon: "chevron-left", label: "Predch\xE1dzaj\xFAca strana", size: "sm", disabled: safePage === 0, onClick: () => setPage(safePage - 1) }), /* @__PURE__ */ React5.createElement("span", { className: "sfz-datatable__page" }, safePage + 1, " / ", pages), /* @__PURE__ */ React5.createElement(IconButton, { icon: "chevron-right", label: "\u010Eal\u0161ia strana", size: "sm", disabled: safePage >= pages - 1, onClick: () => setPage(safePage + 1) }))));
  }
  var SK_MONTHS = ["janu\xE1r", "febru\xE1r", "marec", "apr\xEDl", "m\xE1j", "j\xFAn", "j\xFAl", "august", "september", "okt\xF3ber", "november", "december"];
  var SK_DAYS = ["Po", "Ut", "St", "\u0160t", "Pi", "So", "Ne"];
  var iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function Calendar({ value, onChange, month, onMonthChange, events = [], min, max, className }) {
    const today = iso(/* @__PURE__ */ new Date());
    const [innerMonth, setInnerMonth] = React5.useState(() => {
      var _a;
      return ((_a = month != null ? month : value) != null ? _a : today).slice(0, 7);
    });
    const m = month != null ? month : innerMonth;
    const [y, mo] = m.split("-").map(Number);
    const first = new Date(y, mo - 1, 1);
    const offset = (first.getDay() + 6) % 7;
    const daysIn = new Date(y, mo, 0).getDate();
    const cells = [...Array(offset).fill(null), ...Array.from({ length: daysIn }, (_, i) => new Date(y, mo - 1, i + 1))];
    while (cells.length % 7) cells.push(null);
    const evByDay = React5.useMemo(() => {
      var _a, _b;
      const map = {};
      for (const e of events) ((_b = map[_a = e.date]) != null ? _b : map[_a] = []).push(e);
      return map;
    }, [events]);
    const setMonth = (delta) => {
      const d = new Date(y, mo - 1 + delta, 1);
      const next = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      onMonthChange ? onMonthChange(next) : setInnerMonth(next);
    };
    return /* @__PURE__ */ React5.createElement("div", { className: cx4("sfz-calendar", className) }, /* @__PURE__ */ React5.createElement("div", { className: "sfz-calendar__head" }, /* @__PURE__ */ React5.createElement(IconButton, { icon: "chevron-left", label: "Predch\xE1dzaj\xFAci mesiac", size: "sm", onClick: () => setMonth(-1) }), /* @__PURE__ */ React5.createElement("span", { className: "sfz-calendar__month", "aria-live": "polite" }, SK_MONTHS[mo - 1], " ", y), /* @__PURE__ */ React5.createElement(IconButton, { icon: "chevron-right", label: "Nasleduj\xFAci mesiac", size: "sm", onClick: () => setMonth(1) })), /* @__PURE__ */ React5.createElement("div", { className: "sfz-calendar__grid", role: "grid" }, SK_DAYS.map((d) => /* @__PURE__ */ React5.createElement("span", { key: d, className: "sfz-calendar__dow", role: "columnheader" }, d)), cells.map((d, i) => {
      var _a;
      if (!d) return /* @__PURE__ */ React5.createElement("span", { key: i, className: "sfz-calendar__cell is-empty" });
      const k = iso(d);
      const disabled = min && k < min || max && k > max;
      const evs = (_a = evByDay[k]) != null ? _a : [];
      return /* @__PURE__ */ React5.createElement(
        "button",
        {
          key: k,
          type: "button",
          role: "gridcell",
          className: cx4("sfz-calendar__cell", k === value && "is-selected", k === today && "is-today", d.getDay() === 0 && "is-sunday"),
          disabled: !!disabled,
          "aria-selected": k === value,
          "aria-label": `${d.getDate()}. ${SK_MONTHS[mo - 1]} ${y}${evs.length ? `, ${evs.length} udalost\xED` : ""}`,
          onClick: () => onChange == null ? void 0 : onChange(k)
        },
        /* @__PURE__ */ React5.createElement("span", { className: "sfz-calendar__num" }, d.getDate()),
        evs.length > 0 && /* @__PURE__ */ React5.createElement("span", { className: "sfz-calendar__dots", "aria-hidden": "true" }, evs.slice(0, 3).map((e, j) => {
          var _a2;
          return /* @__PURE__ */ React5.createElement("span", { key: j, className: cx4("sfz-calendar__dot", `is-${(_a2 = e.tone) != null ? _a2 : "brand"}`) });
        }))
      );
    })));
  }

  // ../ds/project/components/src/pitch-scene-data.ts
  var PITCH_W = 1200;
  var PITCH_H = 820;
  var PITCH_SHAPES = [
    { part: "wall", tag: "rect", attrs: { x: 20, y: 20, width: 1160, height: 720, rx: 64 } },
    { part: "seat", tag: "path", attrs: { d: "M120 40H1080M120 56H1080M120 72H1080" } },
    { part: "seat", tag: "path", attrs: { d: "M120 702H1080M120 716H1080M120 730H1080" } },
    { part: "seat", tag: "path", attrs: { d: "M48 110V650M72 110V650M96 110V650M120 110V650" } },
    {
      part: "seat",
      tag: "path",
      attrs: { d: "M1080 110V330M1104 110V330M1128 110V330M1152 110V330M1080 430V650M1104 430V650M1128 430V650M1152 430V650" }
    },
    { part: "gate", tag: "rect", attrs: { x: 1040, y: 338, width: 152, height: 84 } },
    { part: "gate-line", tag: "path", attrs: { d: "M1040 338H1184M1040 422H1184" } },
    { part: "box", tag: "rect", attrs: { x: 530, y: 28, width: 140, height: 50, rx: 12 } },
    { part: "apron", tag: "rect", attrs: { x: 160, y: 90, width: 880, height: 596, rx: 20 } },
    { part: "grass", tag: "rect", attrs: { x: 180, y: 108, width: 840, height: 544 } },
    {
      part: "stripes",
      tag: "path",
      attrs: { d: "M250 108h70v544h-70zM390 108h70v544h-70zM530 108h70v544h-70zM670 108h70v544h-70zM810 108h70v544h-70zM950 108h70v544h-70z" }
    },
    { part: "line", tag: "rect", attrs: { x: 180, y: 108, width: 840, height: 544 } },
    { part: "line", tag: "path", attrs: { d: "M600 108V652" } },
    { part: "line", tag: "circle", attrs: { cx: 600, cy: 380, r: 73.2 } },
    { part: "dot", tag: "circle", attrs: { cx: 600, cy: 380, r: 3.5 } },
    {
      part: "line",
      tag: "path",
      attrs: { d: "M180 218.7H312V541.3H180M180 306.7H224V453.3H180M1020 218.7H888V541.3H1020M1020 306.7H976V453.3H1020" }
    },
    { part: "dot", tag: "circle", attrs: { cx: 268, cy: 380, r: 3 } },
    { part: "dot", tag: "circle", attrs: { cx: 932, cy: 380, r: 3 } },
    { part: "line", tag: "path", attrs: { d: "M312 321.5A73.2 73.2 0 0 1 312 438.5M888 321.5A73.2 73.2 0 0 0 888 438.5" } },
    { part: "line", tag: "path", attrs: { d: "M180 350.7H164V409.3H180M1020 350.7H1036V409.3H1020" } },
    {
      part: "line",
      tag: "path",
      attrs: { d: "M188 108A8 8 0 0 1 180 116M1012 108A8 8 0 0 0 1020 116M180 644A8 8 0 0 1 188 652M1020 644A8 8 0 0 0 1012 652" }
    },
    { part: "tech", tag: "rect", attrs: { x: 416, y: 656, width: 128, height: 26, rx: 4 } },
    { part: "tech", tag: "rect", attrs: { x: 656, y: 656, width: 128, height: 26, rx: 4 } },
    { part: "bench", tag: "rect", attrs: { x: 436, y: 688, width: 88, height: 10, rx: 5 } },
    { part: "bench", tag: "rect", attrs: { x: 676, y: 688, width: 88, height: 10, rx: 5 } },
    { part: "ball", tag: "circle", attrs: { cx: 786, cy: 398, r: 7 } }
  ];
  var PITCH_TRAIL = {
    part: "trail",
    tag: "path",
    attrs: { d: "M1120 380C1190 380 1196 560 1176 680S1150 760 1150 786" }
  };
  var PITCH_PLAYERS = [
    [212, 380, 1],
    [300, 230, 2],
    [300, 330, 4],
    [300, 430, 5],
    [300, 530, 3],
    [450, 280, 6],
    [450, 380, 8],
    [450, 480, 10],
    [760, 250, 7],
    [760, 380, 9],
    [760, 510, 11]
  ];
  var PITCH_ROLES = [
    { key: "coach", x: 480, y: 669, icon: "clipboard-list" },
    { key: "teamManager", x: 720, y: 669, icon: "calendar" },
    { key: "clubBoard", x: 600, y: 53, icon: "home" },
    { key: "parents", x: 330, y: 56, icon: "users" },
    { key: "fans", x: 870, y: 56, icon: "flag" },
    { key: "volunteers", x: 1106, y: 380, icon: "handshake" },
    { key: "mentor", x: 84, y: 560, icon: "compass" }
  ];
  var PITCH_ROLE_LABELS = {
    coach: "Tr\xE9ner",
    teamManager: "T\xEDmov\xFD mana\u017E\xE9r",
    clubBoard: "Vedenie klubu",
    parents: "Rodi\u010Dia",
    fans: "Fan\xFA\u0161ikovia",
    volunteers: "Dobrovo\u013En\xEDci",
    mentor: "Mentor zv\xE4zu"
  };
  var PITCH_LOST = { x: 1150, y: 790 };
  var PITCH_MARK = 0.031 * PITCH_W;
  function pitchPoint(x, y, portrait) {
    return portrait ? { x: PITCH_H - y, y: x } : { x, y };
  }
  function pitchPlace(x, y, portrait) {
    const p = pitchPoint(x, y, portrait);
    const [w, h] = portrait ? [PITCH_H, PITCH_W] : [PITCH_W, PITCH_H];
    return { left: `${(p.x / w * 100).toFixed(2)}%`, top: `${(p.y / h * 100).toFixed(2)}%` };
  }

  // ../ds/project/components/src/pitch-scene.tsx
  var React6 = __toESM(require_react());
  var cx5 = (...a) => a.filter(Boolean).join(" ");
  function Shape({ shape }) {
    return React6.createElement(shape.tag, { className: `sfz-pitch__${shape.part}`, ...shape.attrs });
  }
  function PitchScene({
    labels = false,
    lost = false,
    portrait = false,
    roleLabels,
    lostLabel = "Vy",
    className,
    ...rest
  }) {
    const names = { ...PITCH_ROLE_LABELS, ...roleLabels };
    return /* @__PURE__ */ React6.createElement("div", { className: cx5("sfz-pitch", className), "aria-hidden": "true", ...rest }, /* @__PURE__ */ React6.createElement("svg", { viewBox: portrait ? `0 0 ${PITCH_H} ${PITCH_W}` : `0 0 ${PITCH_W} ${PITCH_H}`, focusable: "false" }, /* @__PURE__ */ React6.createElement("g", { transform: portrait ? `translate(${PITCH_H} 0) rotate(90)` : void 0 }, PITCH_SHAPES.map((s, i) => /* @__PURE__ */ React6.createElement(Shape, { key: i, shape: s })), lost && /* @__PURE__ */ React6.createElement(Shape, { shape: PITCH_TRAIL }))), PITCH_PLAYERS.map(([x, y, n]) => /* @__PURE__ */ React6.createElement("span", { key: n, className: "sfz-pitch__mark sfz-pitch__mark--player", style: pitchPlace(x, y, portrait) }, /* @__PURE__ */ React6.createElement("span", { className: "sfz-pitch__number" }, n))), PITCH_ROLES.map((r) => /* @__PURE__ */ React6.createElement("span", { key: r.key, className: "sfz-pitch__mark sfz-pitch__mark--role", style: pitchPlace(r.x, r.y, portrait) }, /* @__PURE__ */ React6.createElement(Icon, { name: r.icon }), labels && /* @__PURE__ */ React6.createElement("span", { className: "sfz-pitch__label" }, names[r.key]))), lost && /* @__PURE__ */ React6.createElement("span", { className: "sfz-pitch__mark sfz-pitch__mark--lost", style: pitchPlace(PITCH_LOST.x, PITCH_LOST.y, portrait) }, "?", labels && /* @__PURE__ */ React6.createElement("span", { className: "sfz-pitch__label sfz-pitch__label--lost" }, lostLabel)));
  }
  return __toCommonJS(index_exports);
})();
