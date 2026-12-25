import math,base64,sys,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../assets/modern/')
# Draws the app icon: two matching tiles smashing together. usage: python3 scripts/icon.py <out folder>
b64=lambda n:'data:image/webp;base64,'+base64.b64encode(open(R+n+'.webp','rb').read()).decode()
def rays(cx,cy,n,r,op,col='#fff'):
    d=''
    for i in range(n):
        a=2*math.pi*i/n; w=math.pi/n*.95
        d+=f'M{cx} {cy}L{cx+r*math.cos(a-w/2):.1f} {cy+r*math.sin(a-w/2):.1f}L{cx+r*math.cos(a+w/2):.1f} {cy+r*math.sin(a+w/2):.1f}Z'
    return f'<path d="{d}" fill="{col}" opacity="{op}"/>'
def star(cx,cy,n,r1,r2,fill,rot=0,jag=(1,.8)):
    p=[]
    for i in range(n*2):
        a=math.pi*i/n+rot; r=(r1*jag[(i//2)%2]) if i%2==0 else r2
        p.append(f'{cx+r*math.cos(a):.1f},{cy+r*math.sin(a):.1f}')
    return f'<polygon points="{" ".join(p)}" fill="{fill}"/>'
def tile(cx,cy,w,rot,face,side=1,depth=26):
    h=w*1.3; r=w*.17
    s=f'<g transform="translate({cx} {cy}) rotate({rot})">'
    s+=f'<rect x="{-w/2+side*8}" y="{-h/2+depth+16}" width="{w}" height="{h}" rx="{r}" fill="#1a0838" opacity=".35"/>'
    s+=f'<rect x="{-w/2}" y="{-h/2+depth}" width="{w}" height="{h}" rx="{r}" fill="#0fa37f"/><rect x="{-w/2}" y="{-h/2+depth*.55}" width="{w}" height="{h}" rx="{r}" fill="#d9d2c4"/>'
    s+=f'<rect x="{-w/2}" y="{-h/2}" width="{w}" height="{h}" rx="{r}" fill="url(#t)"/><rect x="{-w/2+5}" y="{-h/2+5}" width="{w-10}" height="{h-10}" rx="{r-5}" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/>'
    k=w*.88; s+=f'<image href="{b64(face)}" x="{-k/2}" y="{-k/2}" width="{k}" height="{k}"/></g>'
    return s
def bits(cx,cy,items):
    return ''.join(f'<g transform="rotate({a} {cx} {cy})"><rect x="{cx+d}" y="{cy-w/2}" width="{l}" height="{w}" rx="{w/2}" fill="{c}"/></g>' for a,d,l,w,c in items)
def svg(bg,body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs>{bg}<linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f3eee2"/></linearGradient><radialGradient id="g"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#ffe88a" stop-opacity=".85"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs><rect width="512" height="512" fill="url(#b)"/>{body}</svg>'
rad=lambda a,b,c,cy=.5:f'<radialGradient id="b" cx=".5" cy="{cy}" r=".75"><stop offset="0" stop-color="{a}"/><stop offset=".55" stop-color="{b}"/><stop offset="1" stop-color="{c}"/></radialGradient>'
def clash(faces,colours,cx=256,cy=250,w=196,rot=12,gap=121):
    sp=[]
    for i,a in enumerate([-90,-68,-112,-48,-132,90,68,112,48,132]): sp.append((a,[196,186,186,206,206,186,190,190,212,212][i],[44,30,30,24,24,40,28,28,22,22][i],[16,13,13,11,11,15,12,12,10,10][i],colours[i%len(colours)]))
    return star(cx,cy,14,226,132,'#ffc62e',.11)+star(cx,cy,14,180,110,'#fff6c9',.3)+tile(cx-gap,cy+8,w,-rot,faces[0],-1)+tile(cx+gap,cy+8,w,rot,faces[1],1)+bits(cx,cy,sp)
A=svg(rad('#ff5fa2','#a42be0','#3d10a0'),rays(256,250,14,420,.16)+'<g id="art">'+clash(['gem-stone','gem-stone'],['#fff','#ffe14d','#5ff0ff'])+'</g>')
B=svg(rad('#ffb238','#ff5a3c','#c4137a'),rays(256,250,14,420,.2)+'<g id="art">'+clash(['black-cat','black-cat'],['#fff','#fff19a','#6df2ff'])+'</g>')
C=svg(rad('#3fe0ff','#2a6bff','#2413a8'),rays(256,250,14,420,.17)+'<g id="art">'+clash(['fire','fire'],['#fff','#ffe14d','#ff7bd0'])+'</g>')
out=sys.argv[1]
for n,s in zip('ABC',[A,B,C]): open(f'{out}/icon-{n}.svg','w').write(s)
