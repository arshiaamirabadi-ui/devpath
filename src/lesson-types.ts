export interface ToolStarterGuide {
 title:string;
 setup:string;
 commands:string;
 expected:string;
 explanation:string;
 practice:string;
 files:readonly (readonly [name:string,body:string])[];
}
export interface LessonGuide {
 intro:string[];
 objectives?:string[];
 topics?:string[];
 backendApplication?:string;
 studioFlowApplication?:string;
 alternatives?:string;
 connections?:string;
 deliverable?:string;
 steps:{title:string;body:string}[];
 resourceSections:{title:string;url:string;focus:string;read:string;action:string}[];
 exercise:{task:string;input:string;expected:string;hint:string};
 checks:string[];
 pitfalls:string[];
 toolStarter?:ToolStarterGuide;
 example?:{language:string;code:string;explanation:string};
}
export interface ChecklistGuide {
 why:string;steps:string[];verify:string;lessonIds:string[];
 stageTitle?:string;displayTitle?:string;objective?:string;prerequisites?:string[];startWeek?:number;targetWeek?:number;
 completionCriteria?:string;evidence?:string[];
}
