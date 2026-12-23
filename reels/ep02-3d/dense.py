import sys,subprocess,os
d,a,b,st,cols,out=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]),sys.argv[5],sys.argv[6]
t=a;L=[]
while t<b:
    f=f'{d}/{int(round(t*30)):05d}.jpg'
    if os.path.exists(f):L.append(f"file '{os.path.abspath(f)}'\n")
    t+=st
open(out+'.txt','w').writelines(L);rows=-(-len(L)//int(cols))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',out+'.txt','-vf',f'scale=170:-1,tile={cols}x{rows}','-frames:v','1','-q:v','3',out],check=True)
