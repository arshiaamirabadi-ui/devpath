import {nodes,type GraphNode} from './graph';
import {skills,projects,type Track} from './content';
import {registerEnglishEntries} from './locale';
export const TREE_W=320,TREE_H=108,TREE_STEP=172;
export interface TreeGroup {id:string;title:string;x:number;y:number;height:number;track?:Track}
const parent:Record<string,string>={};
const chronological=[...skills].sort((a,b)=>Math.min(...a.weeks)-Math.min(...b.weeks));
for(let i=1;i<chronological.length;i++)parent['skill:'+chronological[i].id]='skill:'+chronological[i-1].id;
if(chronological.length&&projects[0])parent['project:'+projects[0].id]='skill:'+chronological[chronological.length-1].id;
const trackNames:Record<Track,string>={backend:'Python و Backend Engineering',ai:'مهندسی نرم‌افزار با AI',systems:'معماری و عملیات Backend',project:'StudioFlow و آمادگی شغلی'};
registerEnglishEntries([[trackNames.backend,'Python and backend engineering'],[trackNames.ai,'AI-assisted software engineering'],[trackNames.systems,'Backend architecture and operations'],[trackNames.project,'StudioFlow and job readiness'],['DevPath · درخت یادگیری','DevPath · learning tree']]);
export function buildTree(track:string){
 const selected=nodes.filter(n=>track==='all'||n.track===track);
 const groups:TreeGroup[]=[{id:'tree-root',title:track==='all'?'DevPath · درخت یادگیری':trackNames[track as Track],x:0,y:0,height:76}];
 if(track==='all')for(const t of ['backend','ai','systems','project'] as Track[])groups.push({id:'branch:'+t,title:trackNames[t],x:0,y:0,height:76,track:t});
 const ids=new Set(selected.map(n=>n.id)),children:Record<string,string[]>={},links:[string,string][]=[];
 for(const group of groups.slice(1))links.push(['tree-root',group.id]);
 for(const n of selected){const p=parent[n.id];links.push([p&&ids.has(p)?p:track==='all'?'branch:'+n.track:'tree-root',n.id])}
 for(const [from,to] of links)(children[from]??=[]).push(to);
 const widths:Record<string,number>={};
 function measure(id:string):number {const kids=children[id]??[];return widths[id]=Math.max(TREE_W,kids.reduce((sum,k)=>sum+measure(k),0)+Math.max(0,kids.length-1)*48)}
 const width=measure('tree-root')+160;
 const positions:Record<string,{x:number;y:number}>={};
 function place(id:string,left:number,depth:number){positions[id]={x:left+(widths[id]-TREE_W)/2,y:40+depth*TREE_STEP};let cursor=left;for(const kid of children[id]??[]){place(kid,cursor,depth+1);cursor+=widths[kid]+48}const kids=children[id]??[];if(kids.length)positions[id].x=(positions[kids[0]].x+positions[kids[kids.length-1]].x)/2}
 place('tree-root',80,0);
 const placed:(GraphNode&{index:number})[]=selected.map((n,i)=>({...n,...positions[n.id],index:i+1}));
 const placedGroups=groups.map(g=>({...g,...positions[g.id]}));
 const height=Math.max(...Object.values(positions).map(p=>p.y))+TREE_H+80;
 return {nodes:placed,groups:placedGroups,links,width,height,root:placedGroups[0]};
}
