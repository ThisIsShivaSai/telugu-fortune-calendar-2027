# Builds docs/ (a plain static site) and its zip from site/. Usage: python3 website.py [https://your-address]
import os,re,shutil,sys,zipfile
url=(sys.argv[1].rstrip('/') if len(sys.argv)>1 else '')
O='docs';shutil.rmtree(O,ignore_errors=True);shutil.copytree('site',O)
open(O+'/.nojekyll','w').close()
def r(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:90]);return s.replace(a,b)
h=open('site/index.html').read()
h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
D='మీ పుట్టిన తేదీతో 2027లో ఏ రోజు మంచిదో చూడండి. పంచాంగం, పండుగలు, వర్జ్యం, గోడ క్యాలెండర్ PDF. Free Telugu fortune calendar for the whole family.'
T='2027 అదృష్ట క్యాలెండర్ | Telugu fortune calendar'
head=f'''<title>{T}</title>
<meta name="description" content="{D}"><meta property="og:type" content="website"><meta property="og:title" content="{T}"><meta property="og:description" content="{D}">
<link rel="icon" href="icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="icon-180.png"><link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#a50f18">
'''+(f'<link rel="canonical" href="{url}/"><meta property="og:url" content="{url}/"><meta property="og:image" content="{url}/share.png"><meta name="twitter:card" content="summary_large_image">\n' if url else '')
h=r(h,'<title>Telugu fortune calendar 2027</title>\n',head)
h=r(h,'<script src="panchang.js">','<script src="save.js"></script><script src="panchang.js">')
h=r(h,"'PDF సేవ్ అయింది.','The PDF is saved.'","'PDF డౌన్‌లోడ్ అవుతోంది. మీ ఫోన్ లేదా కంప్యూటర్‌లోని Downloadsలో చూడండి.','The PDF is downloading. Look in Downloads on your phone or computer.'")
open(O+'/index.html','w').write(h)
open(O+'/save.js','w').write('''// Lets this website save files the ordinary way (an in-browser download). Nothing is uploaded.
window.claude = { use: async name => name !== 'downloads' ? null : { save: async ({ filename, data }) => {
  const a = document.createElement('a'), u = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
  a.href = u; a.download = filename; a.hidden = true; (document.querySelector('dialog[open]') || document.body).append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 60000); return { status: 'saved' };
} } };
''')
open(O+'/manifest.webmanifest','w').write('{"name":"2027 అదృష్ట క్యాలెండర్","short_name":"2027 క్యాలెండర్","lang":"te","start_url":"./","display":"standalone","background_color":"#fffdf6","theme_color":"#a50f18","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"}]}')
for f in os.listdir('web-assets'):shutil.copy('web-assets/'+f,O)
Z='telugu-calendar-2027-website.zip'
with zipfile.ZipFile(Z,'w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(O)):
        if not f.startswith('.'):z.write(O+'/'+f,f)
print(len(os.listdir(O)),'files',os.path.getsize(Z)//1024,'KB zip')
