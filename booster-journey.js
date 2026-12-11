/* Local journey unlocks and successful-use accounting; no inventory or IO. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.BoosterJourney=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const schedule={reverse:3,organize:5,capacity:7,magic:9};
 const lessons={reverse:{name:'反转',text:'交换瓶内上下沙层，打开新的排沙顺序。点击反转，再选亮起的混色瓶。'},organize:{name:'整理',text:'把同色沙粒归到一起，不减少沙量。点击整理，再选亮起的瓶子。'},capacity:{name:'扩容',text:'增加传送带容量，每次增加初始容量的 10%，本关最多五次。'},magic:{name:'魔法罐',text:'增加一个临时单色储沙罐，最多三个。自动接沙；按住魔法罐送回传送带，排空后可换颜色。'}};
 function enter(state,stage){
  if(!state.freeSelection&&stage.number>state.completed.length+1)throw Error('Stage unavailable');
  const b=state.boosterJourney||(state.boosterJourney={highestEntered:0,tutorialsShown:[],freeTrialsUsed:[]});
  b.highestEntered=Math.max(b.highestEntered,stage.number);
  state.draft.availableBoosters=unlocked(state);state.draft.tutorialsShown=[];state.draft.boosterUses=[];state.draft.boosterCounts={};state.draft.freeTrialsUsed=[];
  const tool=Object.keys(schedule).find(t=>schedule[t]===stage.number&&!b.tutorialsShown.includes(t));
  if(tool){b.tutorialsShown.push(tool);state.draft.tutorialsShown.push(tool);}
  return tool||null;
 }
 function unlocked(state){return Object.keys(schedule).filter(t=>schedule[t]<=(state.boosterJourney?.highestEntered||0));}
 function used(state,event){
  if(!state.draft||!unlocked(state).includes(event.tool))return false;
  const b=state.boosterJourney,freeTrial=!b.freeTrialsUsed.includes(event.tool);
  if(freeTrial){b.freeTrialsUsed.push(event.tool);state.draft.freeTrialsUsed.push(event.tool);}
  state.draft.boosterCounts[event.tool]=(state.draft.boosterCounts[event.tool]||0)+1;state.draft.boostersUsed=true;state.draft.boosterUses.push({...event,freeTrial,charge:'demo-free'});return true;
 }
 return {schedule,lessons,enter,unlocked,used};
});
