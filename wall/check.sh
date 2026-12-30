#!/bin/zsh
# check.sh person.json : finds text that collides or runs out of its box on any page
T=${TMPDIR:-/tmp}/telugu-calendar; N=$T/chk-$(basename $1 .json)$2; mkdir -p $N
node wall/make.js $1 $N/c.html $2 >/dev/null
cat >> $N/c.html <<'J'
<script>document.fonts.ready.then(()=>{const o=[];document.querySelectorAll('.c').forEach(c=>{const p=c.querySelector('p').getBoundingClientRect(),e=c.querySelector('em')?.getBoundingClientRect(),b=c.getBoundingClientRect(),q=c.querySelector('p');const m=c.closest('.pg').querySelector('h2').textContent+c.querySelector('strong').textContent;if(e&&e.bottom>p.top+1)o.push('em/p '+m+' '+(e.bottom-p.top).toFixed(0));if(q.offsetLeft+q.scrollWidth>c.clientWidth||p.right>b.right)o.push('wide '+m)});document.querySelectorAll('.pg').forEach((g,i)=>{const h=g.getBoundingClientRect().bottom;[...g.children].forEach(k=>{if(k.getBoundingClientRect().bottom>h+1)o.push('page '+(i+1)+' '+k.className)})});document.title='CHK'+o.length+' '+o.join(' | ')})</script>
J
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --user-data-dir=$N/prof --no-first-run --virtual-time-budget=4000 --dump-dom "file://$N/c.html" 2>/dev/null | grep -o '<title>[^<]*'
