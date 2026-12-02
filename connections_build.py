"""Original GTstudy cross-reading module; no third-party prose is copied."""
import json,html,re
from pathlib import Path
p=Path(__file__).parent
E=html.escape

def render_connections():
 rows=json.loads((p/'connections.json').read_text(encoding='utf8'))
 parts=['<section id="connections"><p class="eyebrow">BIBLE × CONFESSION / CROSS READING</p><h2>从整本圣经，读到信仰的骨架</h2><p class="connection-lead">圣经神学追踪启示怎样在历史中展开；信条把全经对一个主题的教导放在一起。两种读法相互帮助：先读经文，再看教义怎样归纳，最后回到敬拜与生活。</p><div class="connection-strip" aria-label="八条联读路线">']
 for i,r in enumerate(rows):parts.append(f'<a href="#connection-{r["id"]}" style="--tone:var(--route-{i%4})"><b>{i+1:02}</b><span>{E(r["word"])}</span></a>')
 parts.append('</div><div class="connection-method"><span><b>① 经文处境</b>作者在回应什么？</span><span><b>② 基督与圣约</b>应许怎样推进？</span><span><b>③ 教义对读</b>准则怎样归纳？</span><span><b>④ 感恩回应</b>今天如何活出？</span></div>')
 for i,r in enumerate(rows):
  links=''.join(f'<a href="#wcf-{n}">告白{n}章</a>' for n in r['wcf'])
  parts.append(f'''<article class="connection-card" id="connection-{r['id']}" style="--tone:var(--route-{i%4})"><div class="connection-title"><span>{i+1:02}</span><div><small>{E(r['word'])}</small><h3>{E(r['title'])}</h3></div></div><p class="connection-core">{E(r['core'])}</p><div class="connection-context"><p><b>故事位置</b>{E(r['scene'])}</p><p><b>地理位置</b>{E(r['place'])}</p><p><b>真实处境</b>{E(r['culture'])}</p></div><div class="connection-body"><div><h4>为什么这样读</h4><p>{E(r['why'])}</p></div><div class="reading-trap"><h4>防止误读</h4><p>{E(r['error'])}</p></div><div><h4>读完做什么</h4><p>{E(r['practice'])}</p></div></div><p class="connection-verse"><b>先读经文</b> {E(r['verse'])}</p><div class="connection-links">{links}<a href="#sc-{re.search(r"[0-9]+",r["sc"])[0]}">小要理{E(r['sc'])}问</a><a href="#lc-{re.search(r"[0-9]+",r["lc"])[0]}">大要理{E(r['lc'])}问</a></div><p class="connection-confession">欧陆主题对读：{E(r['continental'])}</p><div class="connection-memory"><span>30秒复述</span><strong>{E(r['memory'])}</strong><button data-recall="connection-{r['id']}" aria-pressed="false">遮住自测</button></div></article>''')
 parts.append('''<details class="source connection-source"><summary>本节来源与方法说明</summary><div><p>本节为GTstudy原创主题归纳；信条编号表示主题对应，不表示各文本措辞、篇幅与论证完全相同。圣经历史线与十六、十七世纪的认信形成线不是同一条年代线。此处不为叙事早期强加精确日期，不将教学示意视为历史测绘。</p><p>准则结构核对：<a href="https://opc.org/wcf.html">OPC告白</a>、<a href="https://opc.org/sc.html">小要理</a>、<a href="https://opc.org/lc.html">大要理</a>。欧陆对读入口：<a href="https://ccifellowship.org/books/book-of-praise/confessions/heidelberg-catechism">CCI海德堡要理</a>、<a href="https://ccifellowship.org/index.php/books/book-of-praise/confessions/the-belgic-confession">CCI比利时信条</a>、<a href="https://ccifellowship.org/books/book-of-praise/confessions/canons-of-dort">CCI多特信经</a>。本站既有经文组件提供指定版本阅读入口，正文不复制缓存外部经文。</p></div></details></section>''')
 return ''.join(parts)
