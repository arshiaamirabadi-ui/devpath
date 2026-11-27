import uiSource from '../../../scripts/i18n-source/ui.json';
import ui from './ui.json';
import {accountEntries} from './account';
const pair=(source:string[],target:string[]):[string,string][]=>{
 if(source.length!==target.length)throw new Error('Incomplete English catalogue');
 return source.map((text,index)=>[text,target[index]]);
};
export const entries=[...pair(uiSource,ui),...accountEntries];
