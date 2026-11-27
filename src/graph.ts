import {skills,projects,type Track} from './content';
export interface GraphNode{id:string;title:string;track:Track;kind:'skill'|'project';sourceId:string;weeks:number[];x:number;y:number}
const lanes:Record<Track,number>={backend:760,ai:520,systems:280,project:40};
const first=(weeks:number[])=>Math.min(...weeks);
export const nodes:GraphNode[]=[...skills.map(s=>({id:'skill:'+s.id,title:s.title,track:s.track,kind:'skill' as const,sourceId:s.id,weeks:s.weeks,x:lanes[s.track],y:90+first(s.weeks)*110})),...projects.map(p=>({id:'project:'+p.id,title:p.title,track:'project' as const,kind:'project' as const,sourceId:p.id,weeks:p.weeks,x:40,y:90+first(p.weeks)*110}))];
const s=(id:string)=>'skill:'+id,p=(id:string)=>'project:'+id;
const ordered=[...skills].sort((a,b)=>first(a.weeks)-first(b.weeks));
export const edges:[string,string][]=[];
for(let i=1;i<ordered.length;i++)edges.push([s(ordered[i-1].id),s(ordered[i].id)]);
for(const skill of skills)if(skill.weeks.some(w=>projects.some(project=>project.weeks.includes(w))))edges.push([s(skill.id),p(projects[0].id)]);
export function connections(id:string){return {parents:edges.filter(e=>e[1]===id).map(e=>e[0]),children:edges.filter(e=>e[0]===id).map(e=>e[1])}}
