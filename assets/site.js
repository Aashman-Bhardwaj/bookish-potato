document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
 if(toggle&&nav)toggle.addEventListener('click',()=>nav.classList.toggle('open'));
 const plotBtn=document.getElementById('plot-button');
 if(plotBtn){
  const xInput=document.getElementById('x-value'),yInput=document.getElementById('y-value'),point=document.getElementById('plotted-point'),label=document.getElementById('point-label'),message=document.getElementById('plot-message');
  function plot(x,y){
   if(!Number.isInteger(x)||!Number.isInteger(y)||x< -5||x>5||y< -5||y>5){message.textContent='Please enter whole numbers from −5 to 5.';return;}
   xInput.value=x;yInput.value=y;const px=220+x*36,py=220-y*36;
   point.setAttribute('cx',px);point.setAttribute('cy',py);label.setAttribute('x',Math.min(px+12,365));label.setAttribute('y',Math.max(py-11,51));label.textContent='('+x+', '+y+')';
   let area;if(x===0&&y===0)area='the Origin';else if(x===0)area='the y-axis';else if(y===0)area='the x-axis';else if(x>0&&y>0)area='Quadrant I';else if(x<0&&y>0)area='Quadrant II';else if(x<0&&y<0)area='Quadrant III';else area='Quadrant IV';
   message.textContent='The point ('+x+', '+y+') is in '+area+'.';
  }
  plotBtn.addEventListener('click',()=>plot(Number(xInput.value),Number(yInput.value)));
  document.querySelectorAll('.preset').forEach(b=>b.addEventListener('click',()=>plot(Number(b.dataset.x),Number(b.dataset.y))));
 }
 const quiz=document.getElementById('quiz-form');
 if(quiz)quiz.addEventListener('submit',e=>{e.preventDefault();const answers={q1:'b',q2:'c',q3:'b',q4:'a',q5:'c'};let score=0,unanswered=0;for(const [q,a] of Object.entries(answers)){const chosen=quiz.querySelector('input[name="'+q+'"]:checked');if(!chosen)unanswered++;else if(chosen.value===a)score++;}const result=document.getElementById('quiz-result');if(unanswered){result.textContent='Please answer all five questions before checking your score.';return;}result.textContent='You scored '+score+' out of 5. '+(score===5?'Excellent work!':score>=3?'Good effort. Review the questions and try again.':'Keep practising — you can do it!');});
 const reset=document.getElementById('reset-quiz');if(reset)reset.addEventListener('click',()=>{const r=document.getElementById('quiz-result');if(r)r.textContent='';});
});