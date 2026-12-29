#!/usr/bin/env python3
"""从当前源码拼出首页的单文件预览（不需要 Jekyll，不联网）。

- _demo/site.html：与正式主页一致，用来看效果；
- _demo/home.html：多一个调参面板，用来挑默认颜色与间距。

用法：python3 _demo/build.py

预览与正式页面的区别：
- 占位符只显示字段名（不带方括号），不影响占位符统计与批量还原；
- 所有链接停用，源码中尚未匿名的公司名在预览里用字段名代替；
- 主题自带样式只取首页用到的基础部分。
"""
import base64
import datetime
import glob
import html
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# 源码里直接写出、没有用占位符的公司名：只在预览中遮住
UNMASKED = {'AFS Ltd.': 'INTERN_COMPANY'}

BASE_CSS = '''
*,*::before,*::after{box-sizing:border-box}
html{font-size:16px;-webkit-text-size-adjust:100%;position:relative;min-height:100%}
@media(min-width:768px){html{font-size:18px}}
body{line-height:1.5}
h1,h2,h3{margin:2em 0 .5em;line-height:1.2;font-weight:bold}
p{margin-bottom:1.3em} ul li,ol li{margin-bottom:.5em}
img{max-width:100%;height:auto;vertical-align:middle;border:0}
button{margin:0;font-size:100%;vertical-align:middle;line-height:normal;cursor:pointer}
@font-face{font-family:"FA Solid";font-weight:900;src:url(data:font/woff2;base64,@SOLID@) format("woff2")}
@font-face{font-family:"FA Brands";font-weight:400;src:url(data:font/woff2;base64,@BRANDS@) format("woff2")}
.fas,.fab{display:inline-block;font-style:normal;line-height:1;-webkit-font-smoothing:antialiased}
.fas{font-family:"FA Solid";font-weight:900}.fab{font-family:"FA Brands";font-weight:400}
.fa-envelope::before{content:"\\f0e0"}.fa-github::before{content:"\\f09b"}.fa-twitter::before{content:"\\f099"}
'''

LAYOUT_CSS = '''
html,body{background:var(--color-bg)}body{margin:0;padding:0}
'''

TUNER_CSS = '''
/* 调参面板：保持中性灰白，避免影响对颜色的判断 */
#tuner{position:fixed;right:16px;bottom:16px;z-index:9;width:290px;max-width:calc(100vw - 32px);border:1px solid #c9c9c9;border-radius:10px;background:#fff;color:#1c1c1c;font:14px/1.4 system-ui,sans-serif;box-shadow:0 12px 32px -12px rgba(0,0,0,.45)}
#tuner summary{padding:13px 16px;font-weight:600;cursor:pointer}
#tuner summary:focus-visible,#tuner button:focus-visible,#tuner input:focus-visible{outline:2px solid #1a5fd0;outline-offset:2px}
#tuner form{display:grid;gap:12px;margin:0;padding:2px 16px 16px}
#tuner label{display:grid;grid-template-columns:1fr auto;gap:2px 8px;font-size:14px}
#tuner output{font-variant-numeric:tabular-nums;color:#555}
#tuner input[type=range]{grid-column:1/-1;width:100%;height:24px;margin:0;accent-color:#444;cursor:pointer}
#tuner small{grid-column:1/-1;display:flex;justify-content:space-between;color:#666;font-size:13px}
#t-params{width:100%;height:40px;margin:0;padding:0 10px;border:1px solid #c9c9c9;border-radius:6px;background:#f5f5f5;color:#1c1c1c;font:13px ui-monospace,Menlo,Consolas,monospace}
#t-contrast{margin:0;color:#444;font-size:13px}#t-contrast.low{color:#b3261e;font-weight:600}
#tuner .row{display:flex;gap:8px}
#tuner button{flex:1;min-height:44px;padding:0 6px;border:1px solid #c9c9c9;border-radius:6px;background:#fff;color:#1c1c1c;font:600 13px system-ui,sans-serif}
#tuner #t-copy{border-color:#1c1c1c;background:#1c1c1c;color:#fff}
'''

TUNER_HTML = '''
<details id="tuner">
  <summary>调整颜色与间距</summary>
  <form>
    <label>色相 <output id="o-hue"></output><input id="t-hue" type="range" min="95" max="150" step="1"><small><span>偏黄</span><span>偏绿</span></small></label>
    <label>鲜艳度 <output id="o-chroma"></output><input id="t-chroma" type="range" min="0.02" max="0.14" step="0.005"><small><span>偏灰</span><span>鲜艳</span></small></label>
    <label>首屏明度 <output id="o-light"></output><input id="t-light" type="range" min="0.32" max="0.56" step="0.01"><small><span>深</span><span>浅</span></small></label>
    <label>首屏与 Expertise 的空档 <output id="o-gap"></output><input id="t-gap" type="range" min="2" max="18" step="0.5"><small><span>紧凑</span><span>宽松</span></small></label>
    <p id="t-contrast"></p>
    <input id="t-params" type="text" readonly aria-label="当前参数">
    <div class="row"><button id="t-copy" type="button">复制参数</button><button id="t-reset" type="button">重置</button></div>
  </form>
</details>
'''

LINKS_JS = '''
// 仅预览使用：停用链接
document.addEventListener('click', function (event) {
  if (event.target.closest('a')) event.preventDefault();
});
'''

TUNER_JS = '''
// 仅 demo 使用：调参面板
(function () {
  function $(id) { return document.getElementById(id); }
  var keys = ['hue', 'chroma', 'light', 'gap'];
  var defaults = Object.assign({}, homePalette.params);

  function show(params) {
    keys.forEach(function (key) {
      $('t-' + key).value = params[key];
      $('o-' + key).textContent = params[key];
    });
    $('t-params').value = keys.map(function (key) { return key + '=' + params[key]; }).join(' ');

    var contrast = homePalette.build(params).contrast;
    var low = contrast < 4.5;
    $('t-contrast').className = low ? 'low' : '';
    $('t-contrast').textContent = '首屏正文对比度 ' + contrast.toFixed(1) +
      (low ? '，偏低，文字会看不清' : '，清晰');
  }

  function tune(params) {
    homePalette.tune(params);
    show(params);
  }

  function read() {
    var params = {};
    keys.forEach(function (key) { params[key] = Number($('t-' + key).value); });
    return params;
  }

  keys.forEach(function (key) { $('t-' + key).addEventListener('input', function () { tune(read()); }); });
  $('t-reset').addEventListener('click', function () { tune(defaults); });
  $('t-copy').addEventListener('click', function () {
    var button = this;
    function done(text) {
      button.textContent = text;
      setTimeout(function () { button.textContent = '复制参数'; }, 1600);
    }
    function manual() { $('t-params').select(); done('请手动复制'); }
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText($('t-params').value).then(function () { done('已复制'); }, manual);
  });
  document.querySelector('#tuner form').addEventListener('submit', function (event) { event.preventDefault(); });
  $('t-hue').min = homePalette.hueRange[0];
  $('t-hue').max = homePalette.hueRange[1];
  $('tuner').open = innerWidth > 900;
  show(defaults);
})();
'''

DESCRIPTION = ('Preview of a personal homepage for an AI engineer. A green hero with a halftone '
               'dot field fades into a pale page, followed by expertise, a news timeline and blog posts '
               'arranged in a shrinking spiral. Visitors can shift the green and switch dark mode in the top corner. '
               'Names are shown as field labels and links are disabled.')


def read(path):
    with open(os.path.join(ROOT, path), encoding='utf-8') as handle:
        return handle.read()


def b64(path):
    with open(os.path.join(ROOT, path), 'rb') as handle:
        return base64.b64encode(handle.read()).decode()


def plain_css(scss):
    """两份 SCSS 只用到 // 注释、一个变量与一个无参数 mixin，其余都是普通 CSS。"""
    for name, value in re.findall(r'(?m)^\$([\w-]+):\s*(.*);$', scss):
        scss = re.sub(r'(?m)^\$' + name + r':.*\n', '', scss).replace('$' + name, value)
    for name, body in re.findall(r'(?ms)^@mixin ([\w-]+) \{\n(.*?)^\}\n', scss):
        scss = re.sub(r'(?ms)^@mixin ' + name + r' \{\n.*?^\}\n', '', scss)
        scss = re.sub(r'(?m)^\s*@include ' + name + r';\n', lambda _: body, scss)
    scss = re.sub(r'(?m)^\s*//.*\n|(?<=;) //.*$', '', scss)
    assert not re.search(r'(?m)^\s*(@mixin|@include|@extend|\$)|&[:.]', scss), 'SCSS 语法超出预览脚本的支持范围'
    return scss


def load_cards():
    entries = []
    for block in re.split(r'(?m)^- ', read('_data/home_posts.yml'))[1:]:
        def field(key):
            return re.search(key + r'\s*: "?([^"\n]+)"?', block)[1].strip()
        keywords = re.findall(r'"([^"]+)"', block.split('\n')[0])
        entries.append((keywords, {k: field(k) for k in ('title', 'label', 'tone', 'motif')}))
    return entries


def render_posts():
    entries = load_cards()
    posts = []
    for path in glob.glob(os.path.join(ROOT, '_posts', '*')):
        source = read(path)
        posts.append((re.search(r'(?m)^date: (\S+)', source)[1],
                      re.search(r"(?m)^title: '(.*)'", source)[1]))
    template = read('_includes/home/post-card.html')
    template = template[template.index('<a href'):]

    items = ''
    for date, title in sorted(posts, reverse=True)[:6]:
        default = {'title': title, 'label': 'Notes', 'tone': 'slate', 'motif': 'frame'}
        card = next((c for keys, c in entries if any(k in title for k in keys)), default)
        values = {
            'base_path': '',
            'include.post.url': '#',
            'include.post.title | escape': html.escape(title),
            "card.tone | default: 'slate'": card['tone'],
            "card.motif | default: 'frame'": card['motif'],
            "card.label | default: 'Notes'": card['label'],
            "include.post.date | date: '%Y-%m-%d'": date,
            "include.post.date | date: '%b %Y'": datetime.date.fromisoformat(date).strftime('%b %Y'),
            'card.title | default: include.post.title | escape': html.escape(card['title']),
        }
        item = template
        for key, value in values.items():
            item = item.replace('{{ ' + key + ' }}', value)
        items += '<li class="reveal">' + item + '</li>\n'
    return items


def render_body():
    body = read('_pages/about.md').split('---', 2)[2]
    body = re.sub(r'{::nomarkdown}|{:/nomarkdown}|{% include base_path %}', '', body)
    posts = render_posts()
    body = re.sub(r'{% for post in site.posts limit:6 %}.*?{% endfor %}', lambda _: posts, body, flags=re.S)
    body = re.sub(r'<script src=.*?</script>', '', body)
    body = body.replace("{{ 'now' | date: '%Y' }}", str(datetime.date.today().year))
    body = re.sub(r'<a href="[^"]*"', '<a href="#"', body)
    body = body.replace(' target="_blank" rel="noopener"', '')
    body = re.sub(r'\[\[PII:([A-Z0-9_]+)\]\]', r'\1', body)
    for text, label in UNMASKED.items():
        body = body.replace(text, label)
    body = body.replace('{{ base_path }}/images/personal photo.jpeg',
                        'data:image/jpeg;base64,' + b64('images/personal photo.jpeg'))
    for leftover in ('{{', '{%', 'PII:', 'http', 'mailto:'):
        assert leftover not in body, '预览中残留：' + leftover
    return body


def write(out, tuner):
    base = (BASE_CSS.replace('@SOLID@', b64('assets/fonts/fa-solid-900.woff2'))
            .replace('@BRANDS@', b64('assets/fonts/fa-brands-400.woff2')))
    css = base + plain_css(read('_sass/notion.scss')) + plain_css(read('_sass/_home.scss')) + LAYOUT_CSS + (TUNER_CSS if tuner else '')
    page = '\n'.join([
        '<!DOCTYPE html>',
        '<html lang="en" class="home-root js">',
        '<head>',
        '<meta charset="utf-8">',
        '<title>Personal homepage preview</title>',
        '<meta name="claude:search" content="%s">' % html.escape(DESCRIPTION),
        '<meta name="viewport" content="width=device-width, initial-scale=1">',
        '<meta name="color-scheme" content="light dark">',
        '<style>' + css + '</style>',
        '<script>',
        read('assets/js/home-palette.js') + '</script>',
        '</head>',
        '<body>',
        render_body(),
        TUNER_HTML if tuner else '',
        '<script>',
        read('assets/js/home.js') + '</script>',
        '<script>' + LINKS_JS + (TUNER_JS if tuner else '') + '</script>',
        '</body>',
        '</html>',
        '',
    ])
    with open(os.path.join(ROOT, out), 'w', encoding='utf-8') as handle:
        handle.write(page)
    print('已生成 %s（%d KB）' % (out, len(page.encode()) // 1024))


def main():
    write('_demo/site.html', tuner=False)
    write('_demo/home.html', tuner=True)


if __name__ == '__main__':
    main()
