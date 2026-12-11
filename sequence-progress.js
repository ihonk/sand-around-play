/* Local sequence progress; no engine, IO or network capability. */
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SequenceProgress=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 function create(pack,now,id){return {format:'sand-sequence-progress-v1',packId:pack.id,revision:pack.revision,stageCount:pack.stages.length,freeSelection:pack.freeSelection===true,sessionId:id,startedAt:now,currentIndex:0,completed:[],records:[],draft:null,feedback:{pace:'',notes:''}};}
 function canOpen(state,index){return Number.isInteger(index)&&index>=0&&index<(state.stageCount||10)&&(state.freeSelection||index<=state.completed.length);}
 function finish(state,result,now,seconds,reason){
  if(!state.draft)return null;
  if(!['won','failed','abandoned','interrupted'].includes(result))throw Error('Invalid attempt result');
  const record={...state.draft,result,endedAt:now,activeSeconds:Math.round(seconds*10)/10,endReason:reason};state.records.push(record);state.draft=null;
  if(result==='won'&&!state.completed.includes(record.stageId))state.completed.push(record.stageId);
  if(state.completed.length===(state.stageCount||10)&&!state.completedAt)state.completedAt=now;
  return record;
 }
 function migrate(value,pack,now){
  if(value.packId!==pack.id||!pack.compatibleProgressRevisions?.includes(value.revision))throw Error('Unsupported progress migration');
  const previous=value.revision,copy=JSON.parse(JSON.stringify(value));
  restore(copy,{...pack,revision:previous},now);
  copy.revision=pack.revision;copy.migrations=[...(copy.migrations||[]),{from:previous,to:pack.revision,at:now,reason:pack.progressMigrationReason||'input-and-partial-row-fix; same ordered levels'}];
  return copy;
 }
 function restore(value,pack,now){
  if(value.stageCount!==undefined&&value.stageCount!==pack.stages.length)throw Error('Progress stage count mismatch');
  value.stageCount=pack.stages.length;value.freeSelection=pack.freeSelection===true;
  if(value.format!=='sand-sequence-progress-v1'||value.packId!==pack.id||value.revision!==pack.revision||!Array.isArray(value.records)||!Array.isArray(value.completed)||!canOpen(value,value.currentIndex))throw Error('Progress does not match this journey');
  const ids=pack.stages.map(s=>s.id);
  if(new Set(value.completed).size!==value.completed.length||value.completed.some((id,i)=>!ids.includes(id)||(!value.freeSelection&&id!==ids[i])))throw Error('Invalid completed stages');
  if(value.draft)finish(value,'interrupted',now,value.draft.activeSeconds,'page-reloaded');
  return value;
 }
 function start(state,stage,now,id,engineBuild,device){
  if(state.draft||!canOpen(state,stage.number-1))throw Error('Stage unavailable');
  state.currentIndex=stage.number-1;
  state.draft={id,stageId:stage.id,stageNumber:stage.number,levelId:stage.level.id,...(stage.level.locks?.length?{colorLocks:stage.level.locks.map(lock=>({...lock}))}:{}),sourceSlot:stage.sourceSlot,attemptIndex:state.records.filter(r=>r.stageId===stage.id).length+1,startedAt:now,engineBuild,device,selectionMode:state.freeSelection?'free':'sequential',activeSeconds:0,...(stage.targetDifficulty?{targetDifficulty:stage.targetDifficulty,chapter:stage.chapter,recovery:!!stage.recovery}:{}),...(stage.targetPressureCurve?{targetPressureCurve:stage.targetPressureCurve}:{}),boostersUsed:false,guidanceShown:true,extraHintsUsed:false};
  return state.draft;
 }
 function checkpoint(state,seconds){if(state.draft)state.draft.activeSeconds=Math.round(seconds*10)/10;}
 function exportData(state,pack,now){return {format:'sand-sequence-results-v1',pack:pack.id,packRevision:pack.revision,selectionMode:state.freeSelection?'free':'sequential',sessionId:state.sessionId,startedAt:state.startedAt,exportedAt:now,currentStage:state.currentIndex+1,completedStages:state.completed.slice(),records:state.records.slice(),inProgress:state.draft,migrations:state.migrations||[],...(state.boosterJourney?{boosterJourney:JSON.parse(JSON.stringify(state.boosterJourney))}:{}),feedback:{...state.feedback},stageResults:pack.stages.map(s=>{
  const records=state.records.filter(r=>r.stageId===s.id),win=records.find(r=>r.result==='won');
  return {stageId:s.id,levelId:s.level.id,sourceSlot:s.sourceSlot,firstResult:records[0]?.result??null,attemptsToFirstWin:win?.attemptIndex??null,finishedAttempts:records.length,...(s.level.locks?.length?{currentColorLockWon:records.some(r=>r.levelId===s.level.id&&r.result==='won'),currentColorLockAttempts:records.filter(r=>r.levelId===s.level.id).length}:{} )};
 }),method:'Foreground wall time, polled terminal status; local stage progress only, unfinished board restarts after leaving; no performance or human-input replay claim'};}
 return {create,canOpen,restore,migrate,start,checkpoint,finish,exportData};
});
