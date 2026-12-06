/** @type {import("stylelint").Config} */
export default {
  extends: [
    "stylelint-config-standard",
    "@dreamsicle.io/stylelint-config-tailwindcss",
    "stylelint-config-html",
    "stylelint-config-recommended-vue",
  ],
  plugins: ["stylelint-order"],
  overrides: [
    // 对 HTML 文件禁用 no-invalid-position-declaration 规则，因为自 postcss 8.5.7 开始，又产生了类似 https://github.com/stylelint/stylelint/issues/8695 的问题
    { files: ["**/*.html"], rules: { "no-invalid-position-declaration": null } },
  ],
  rules: {
    // 嵌套选择器规则
    "selector-nested-pattern": "^&|&$",
    "no-descending-specificity": null,

    // 颜色函数与透明度
    "color-function-notation": "modern", // 使用现代颜色函数表示法 rgba(27 31 36 / 15%)
    "alpha-value-notation": "percentage", // 使用百分比表示透明度 15% 而非 0.15

    // 媒体查询
    "media-feature-range-notation": "context", // 使用上下文表示法 (width >= 480px)

    // 允许 CSS at unknown 值语
    "at-rule-no-unknown": [
      true,
      {
        ignoreAtRules: ["plugin"],
      },
    ],

    // 属性排序
    "order/properties-alphabetical-order": true,

    // 空行规则
    // 控制属性声明前是否应该有空行
    "declaration-empty-line-before": "never",
    // 控制选择器规则（整个样式块）前是否应该有空行
    "rule-empty-line-before": [
      "always",
      {
        except: ["first-nested"],
        ignore: ["after-comment"],
      },
    ],
    // 控制注释前是否应该有空行
    "comment-empty-line-before": [
      "always",
      {
        except: ["first-nested"],
        ignore: ["stylelint-commands", "after-comment"],
      },
    ],
    // 未知类型选择器错误
    "selector-type-no-unknown": [
      true,
      {
        // 允许自定义标签名
        ignoreTypes: ["hide", "spoiler", "comment-widget"],
      },
    ],

    // 关闭类选择器命名规则
    "selector-class-pattern": null,

    // 废弃选择器规则
    // 以下标签用于兼容旧式 HTML，主题有意为其重置字体，故放行
    "selector-no-deprecated": [
      true,
      {
        ignoreSelectors: ["tt", "xmp", "plaintext", "listing"],
      },
    ],

    // 值关键字大小写规则
    "value-keyword-case": [
      "lower", // 关键字要求小写
      {
        ignoreProperties: [
          "/^--.*font-family.*/", // 忽略所有包含 font-family 的 CSS 变量
        ],
      },
    ],

    // 其他规则
    "no-empty-source": null, // 允许空文件
    "max-nesting-depth": 99, // 限制嵌套深度
    "color-hex-length": "short", // 使用短十六进制颜色代码
    "unit-allowed-list": ["px", "em", "rem", "%", "s", "vh", "vw", "deg", "fr", "vmax", "vmin", "ms", "ch"], // 允许的单位
  },
};
