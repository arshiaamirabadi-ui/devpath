import {it,expect} from 'vitest';
import {nodes,edges} from './graph';
import {skills,projects} from './content';
it('maps every skill and project to unique clickable nodes',()=>{expect(nodes).toHaveLength(skills.length+projects.length);expect(new Set(nodes.map(n=>n.id)).size).toBe(nodes.length);for(const n of nodes)expect(n.weeks.length).toBeGreaterThan(0)});
it('uses valid dependencies without circular prerequisite chains',()=>{for(const [from,to] of edges){expect(nodes.some(n=>n.id===from)).toBe(true);expect(nodes.some(n=>n.id===to)).toBe(true);expect(from).not.toBe(to)}const visit=(id:string,path:string[])=>{expect(path).not.toContain(id);for(const [,to] of edges.filter(e=>e[0]===id))visit(to,[...path,id])};for(const n of nodes)visit(n.id,[])});
it('connects course skills to the evolving StudioFlow project',()=>{expect(nodes.some(n=>n.kind==='project'&&n.sourceId==='python-studioflow-v1')).toBe(true);expect(edges.some(([from,to])=>from.startsWith('skill:')&&to==='project:python-studioflow-v1')).toBe(true)});
