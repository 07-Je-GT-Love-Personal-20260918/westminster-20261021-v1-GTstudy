"""Check anonymous public access and matching built bytes across the three hosts."""
import urllib.request,hashlib,pathlib,concurrent.futures,json
root=pathlib.Path(__file__).parent
urls={
 'GitHub Pages':'https://07-je-gt-love-personal-20260918.github.io/westminster-20261021-v1-GTstudy/',
 'Surge':'https://westminster-20261203-v3-0-gtstudy.surge.sh/',
 'Vercel':'https://westminster-20261203-v3-0-gtstudy.vercel.app/'
}
files=['codex.js','codex.css','study-lens.js','study-lens.css','studio.js','studio.css','enhance.js','enhance.css','index.html','app.js','data.js','style.css','reader.css','atlas.js','reader.js','journey.js','scripture.js','vendor/leaflet.js','vendor/leaflet.css','vendor/LEAFLET-LICENSE.txt','study-offline.html','version.json','creed-apostles.html','creed-nicene.html','creed-athanasian.html','media/creed-scenes.mp4','media/creed-scenes.jpg','media/creed-scenes.vtt']
def check(item):
 name,base,filename=item
 try:
  with urllib.request.urlopen(base+filename,timeout=30) as r:body=r.read();status=r.status
  return name,{'file':filename,'status':status,'matchesBuild':body==(root/'public'/filename).read_bytes(),'sha256':hashlib.sha256(body).hexdigest()}
 except Exception as e:return name,{'file':filename,'error':type(e).__name__}
results=[{'platform':name,'url':base,'checks':[]} for name,base in urls.items()]
by_name={r['platform']:r for r in results}
with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
 for name,result in pool.map(check,[(name,base,f) for name,base in urls.items() for f in files]):by_name[name]['checks'].append(result)
print(json.dumps(results,indent=2))
assert all(x.get('status')==200 and x.get('matchesBuild') for r in results for x in r['checks']),'One or more public endpoints differ or are unavailable'
