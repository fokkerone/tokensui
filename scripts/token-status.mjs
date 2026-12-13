// Per-component v2 metrics for STATUS-TOKENS-V2.md (JSON on stdout)
import fs from 'fs'
const PROPS='height|width|min-width|max-width|min-height|max-height|size|px|py|pt|pb|ps|pe|mx|my|mt|mb|gap|radius|border-width|border|bg|fg|muted-fg|ring|shadow|text|weight|leading|tracking|icon-size|opacity|duration'
const G=new RegExp(`^(?:[a-z0-9]+-)*?(?:${PROPS})(?:-(?:hover|active|focus|disabled|selected|open|invalid|checked))?(?:-(?:2xs|xs|sm|md|lg|xl|2xl))?$`)
const SEM='primary|secondary|muted|accent|destructive|foreground|background|card|popover|border|input|ring|success|warning|info|sidebar'
const HARD=new RegExp(`(?<![\\w-])(?:bg|text|border(?:-[trblxyse])?|ring|outline|fill|stroke|divide|placeholder|caret|from|via|to|shadow)-(?:${SEM})(?:-foreground|-accent|-primary|-border|-ring)?(?:-foreground)?(?![\\w-])`,'g')
const RADIX=['dropdown-menu','form','kanban','sortable','accordion-menu','code','date-picker','data-grid']
const rows=[]
for(const n of fs.readdirSync('registry/default/ui').sort()){
  const dir='registry/default/ui/'+n; if(!fs.statSync(dir).isDirectory()) continue
  const src=fs.readdirSync(dir).filter(f=>/\.tsx?$/.test(f)&&!f.includes('stories')).map(f=>fs.readFileSync(dir+'/'+f,'utf8')).join('\n')
  const jf='tokens/components/'+n+'.json'; let tok=0,off=0,parts=''
  if(fs.existsSync(jf)){const j=JSON.parse(fs.readFileSync(jf))[n]??{};parts=(j.$parts??[]).flatMap(p=>typeof p==='string'?[p]:Object.keys(p)).join(',');const w=(o,p)=>{for(const[k,v]of Object.entries(o)){if(k.startsWith('$')||!v||typeof v!=='object')continue;if('$value'in v){tok++;if(!G.test([...p,k].join('-')))off++}else w(v,[...p,k])}};w(j,[])}
  const mod=fs.existsSync(`${dir}/${n}.module.css`)
  const hard=(src.match(HARD)||[]).length
  rows.push({n,json:fs.existsSync(jf),tok,off,parts,mod,hard,radix:RADIX.includes(n)})
}
console.log(JSON.stringify(rows))
