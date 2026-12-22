import urllib.parse,re
R=lambda f:open(f,encoding='utf-8').read()
js=R('art.js')+'\n'+R('main.js').replace('//@@AUDIO@@','/* ---------- sound ---------- */\n'+R('audio.js')).replace('//@@GLOBE@@',R('globe.js')).replace('//@@LIFE@@',R('life.js')).replace('//@@TOWN@@',R('town.js')).replace('//@@PLAY@@',R('play.js'))
body=R('body.html'); css=R('style.css')
tc=lambda s:''.join(sorted(set(c for c in s if ord(c)>0x2000 and ord(c)<0x1F000)))
card=js[js.index('const CARD'):js.index('const OG')]
q=urllib.parse.quote
serif=tc(body+js); hand=tc(card+body)
latin=''.join(chr(i) for i in range(32,127))
html=f'''<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">
<meta name="theme-color" content="#070d1f">
<title>給 Tiffany 的冬夜禮物</title>
<meta name="description" content="今晚下著雪，窗邊有一支蠟燭為你留著。">
<meta property="og:type" content="website">
<meta property="og:title" content="給 Tiffany 的冬夜禮物">
<meta property="og:description" content="今晚下著雪，窗邊有一支蠟燭為你留著。">
<meta property="og:url" content="https://tomyeung90-dotcom.github.io/xmas/">
<meta property="og:image" content="https://tomyeung90-dotcom.github.io/xmas/preview3.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC&display=swap&text={q(hand+latin)}" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400;600&display=swap&text={q(serif+latin)}" rel="stylesheet">
<style>
{css}</style>
</head>
<body>
{body}<script>
{js}</script>
</body>
</html>
'''
open('build.html','w',encoding='utf-8').write(html); print(len(html), len(serif), len(hand))
