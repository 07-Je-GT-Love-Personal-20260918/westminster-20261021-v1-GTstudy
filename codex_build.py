"""Original pastoral reasoning, alongside the preserved standards study corpus."""
import json,html
from pathlib import Path
E=html.escape

def render_workshop():
 rows=json.loads((Path(__file__).parent/'debates.json').read_text(encoding='utf8'))
 parts=['<section id="workshop"><p class="eyebrow">DISTINGUISH · REASON · RESPOND</p><h2>八个必须想清楚的问题</h2><div class="codex-case-grid">']
 for i,r in enumerate(rows):
  links=''.join(f'<a href="#wcf-{n}">告白{n}章</a>' for n in r['chapters'])
  parts.append(f'<article id="case-{i+1}" class="codex-case"><span class="case-number">{i+1:02}</span><small>{E(r["distinction"])}</small><h3>{E(r["title"])}</h3><p class="case-core">{E(r["core"])}</p><h4>论证怎样成立</h4><p>{E(r["reason"])}</p><div class="case-response"><h4>把结论带回生活</h4><p>{E(r["practice"])}</p></div><p class="case-scripture">{E(r["scripture"])}</p><div class="case-links">{links}</div><p class="source">欧陆主题对读：{E(r["continental"])}</p></article>')
 parts.append('</div><details class="source"><summary>本节来源与版本</summary><div><p>本节为原创牧养性论证，不是信条逐字译文。编号用于主题对读，须在各条文上下文中核查。官长与会议的修订史见<a href="https://opc.org/preface.html">OPC标准序言</a>；欧陆救恩论与保守主题见<a href="https://canrc.org/canons-of-dort">CanRC多特信经</a>；中文原文入口仍见本站原文阅读室。不能把不同欧陆宗派关于圣约的细部论述强行合并。</p></div></details></section>')
 return ''.join(parts)
