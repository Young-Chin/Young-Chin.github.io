/* 把 assets/js/home-palette.js 中 PARAMS 推导出的颜色写进 _sass/_home.scss。
 *
 * 用法：
 *   1. 在 _demo/home.html 拖动滑轴，记下参数，填到 assets/js/home-palette.js 的 PARAMS；
 *   2. node _demo/palette.js && python3 _demo/build.py
 */
'use strict';

var fs = require('fs');
var path = require('path');
require('../assets/js/home-palette.js');

var file = path.join(__dirname, '..', '_sass', '_home.scss');
var scss = fs.readFileSync(file, 'utf8');
var themes = homePalette.build(homePalette.params);
var split = scss.indexOf('@mixin home-dark');
if (split < 0) throw new Error('_home.scss 中找不到 @mixin home-dark');
var parts = { light: scss.slice(0, split), dark: scss.slice(split) };

Object.keys(parts).forEach(function (name) {
  Object.keys(themes[name]).forEach(function (key) {
    var pattern = new RegExp('^( *)' + key + ': .*;$', 'gm');
    var count = (parts[name].match(pattern) || []).length;
    if (count !== 1) throw new Error(name + ' 主题中 ' + key + ' 出现 ' + count + ' 次，应为 1 次');
    parts[name] = parts[name].replace(pattern, function (_, indent) {
      return indent + key + ': ' + themes[name][key] + ';';
    });
  });
});
fs.writeFileSync(file, parts.light + parts.dark);
console.log('已更新 _sass/_home.scss，首屏正文对比度 ' + themes.contrast.toFixed(1));
