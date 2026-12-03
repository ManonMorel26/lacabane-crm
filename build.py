"""Construit la web app à partir des sources du CRM (/home/claude/crm) : un seul code pour les deux versions."""
import shutil,re,os,time
SRC='/home/claude/crm';DST='/home/claude/webapp'
V=time.strftime('%Y%m%d%H%M')
for f in ['app.js','fiche.json','fiche.pdf','icon.png','logo.png','logo-blanc.png','manon.jpg','nathalie.jpg']:shutil.copy(os.path.join(SRC,f),os.path.join(DST,f))
h=open(os.path.join(SRC,'index.html'),encoding='utf-8').read()
h=re.sub(r'<script type="application/json" id="claude-artifacts-manifest">.*?</script>\n','',h)
h=h.replace('<title>La Cabane – CRM</title>','''<title>La Cabane – CRM</title>
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#002054">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon.png">
<link rel="apple-touch-icon" href="icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="La Cabane CRM">''')
login_css='''<style>
#login{position:fixed;inset:0;z-index:100;display:grid;place-items:center;background:linear-gradient(160deg,#002054,#0b2a63 60%,#97AFD4);font-family:Montserrat,system-ui,sans-serif}
#login[hidden]{display:none}#login .lg{background:#fff;border-radius:18px;padding:34px 30px;width:min(360px,90vw);display:grid;gap:12px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.25)}
#login img{width:170px;margin:0 auto}#login h1{margin:0 0 6px;color:#002054;font-size:15px;letter-spacing:.3em}
#login input{padding:12px 14px;border:1px solid #d6deea;border-radius:10px;font:inherit;font-size:15px}#login button{padding:12px;border:0;border-radius:10px;background:#002054;color:#fff;font:600 15px Montserrat,sans-serif;cursor:pointer}
#login a{color:#5D6A80;font-size:13px}#login .msg{min-height:18px;margin:0;color:#C54846;font-size:13px}#login p{margin:0;color:#5D6A80;font-size:14px}
</style>'''
h=h.replace('</head>',login_css+'\n</head>',1)
h=h.replace('<script src="app.js"></script>',f'''<div id="login" hidden></div>
<script>window.CRM_VERSION='{V}'</script>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>
<script src="config.js?v={V}"></script>
<script src="shim.js?v={V}"></script>''')
assert 'shim.js' in h
open(os.path.join(DST,'index.html'),'w',encoding='utf-8').write(h)
s=open(os.path.join(DST,'sw.js'),encoding='utf-8').read() if os.path.exists(os.path.join(DST,'sw.js')) else ''
s=re.sub(r"const V='[^']*'",f"const V='{V}'",s);open(os.path.join(DST,'sw.js'),'w').write(s)
print('ok',V)
