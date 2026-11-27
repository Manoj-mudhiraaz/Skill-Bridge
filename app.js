const questions = [
  {q:"Tell me about yourself.", sample:"My name is ____. I recently completed my studies in ____. I have learned skills such as communication, teamwork and basic computer applications. I am a quick learner and I am looking for an opportunity to begin my career and contribute to the team."},
  {q:"What is one strength you would bring to this role?", sample:"One of my strengths is that I am a quick learner. When I receive a new task, I first understand the requirement, break it into smaller steps and ask questions when needed. I also try to complete my work accurately and on time."},
  {q:"Imagine you made a mistake in a task at work. What would you do?", sample:"First, I would stay calm and understand what went wrong. I would inform my team lead if the mistake affects the work, correct it as soon as possible, and check the result. I would also note what I learned so I can avoid the same mistake in the future."}
];
let current=0, scores=[], recognition=null, listening=false, lastFeedback="";
const $=id=>document.getElementById(id);
const setup=$("setupPanel"), practice=$("practicePanel"), feedback=$("feedbackPanel"), complete=$("completePanel");
function show(el){[setup,practice,feedback,complete].forEach(x=>x.classList.add("hidden"));el.classList.remove("hidden");}
function lang(){return $("language").value}
function speak(text){if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang();u.rate=.92;window.speechSynthesis.speak(u)}
function loadQuestion(){const item=questions[current];$("questionLabel").textContent=`QUESTION ${current+1} OF ${questions.length}`;$("progressText").textContent=`${current+1} / ${questions.length}`;$("progressBar").style.width=`${((current+1)/questions.length)*100}%`;$("questionText").textContent=item.q;$("transcript").value="";$("micStatus").textContent="Tap the microphone and speak";$("micHelp").textContent="Your spoken answer will appear below.";$("nextBtn").textContent=current===questions.length-1?"See my results →":"Next question →";}
function start(){current=0;scores=[];loadQuestion();show(practice);setTimeout(()=>speak(questions[0].q),350)}
$("startBtn").addEventListener("click",start);
$("repeatBtn").addEventListener("click",()=>speak(questions[current].q));
$("clearBtn").addEventListener("click",()=>{$("transcript").value="";});
function stopListening(){if(recognition&&listening){recognition.stop();}listening=false;$("micBtn").classList.remove("listening");$("micStatus").textContent="Tap the microphone and speak";$("micHelp").textContent="You can add or edit your answer below.";}
$("micBtn").addEventListener("click",()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){$("micStatus").textContent="Voice recognition is not supported in this browser";$("micHelp").textContent="Please open the project in Chrome or Edge. You can type your answer as a fallback.";return;}
  if(listening){stopListening();return;}
  recognition=new SR();recognition.lang=lang();recognition.interimResults=true;recognition.continuous=true;
  recognition.onstart=()=>{listening=true;$("micBtn").classList.add("listening");$("micStatus").textContent="Listening… speak naturally";$("micHelp").textContent="Tap the microphone again when you finish.";};
  recognition.onresult=e=>{let finalText="",interim="";for(let i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)finalText+=e.results[i][0].transcript+" ";else interim+=e.results[i][0].transcript;}if(finalText)$("transcript").value=($("transcript").value+" "+finalText).trim();$("micHelp").textContent=interim?"Hearing: "+interim:"Your answer is being captured.";};
  recognition.onerror=e=>{$("micStatus").textContent=e.error==="not-allowed"?"Microphone permission was blocked":"Voice capture stopped";$("micHelp").textContent="Check microphone permission or type your answer.";stopListening();};
  recognition.onend=()=>{listening=false;$("micBtn").classList.remove("listening");$("micStatus").textContent="Answer captured";$("micHelp").textContent="You can edit your answer before getting feedback.";};
  try{recognition.start();}catch(err){$("micStatus").textContent="Please try the microphone again.";}
});
function evaluateAnswer(text,index){
  const words=text.trim().split(/\s+/).filter(Boolean),lower=text.toLowerCase();
  const detailWords=["because","example","learn","team","work","skill","experience","first","then","improve","responsible","communication","study","completed","understand"];
  const hits=detailWords.filter(w=>lower.includes(w)).length;
  let score=0;
  if(words.length>=8)score+=3;else if(words.length>=4)score+=2;else if(words.length>0)score+=1;
  if(hits>=3)score+=3;else if(hits>=1)score+=2;
  if(/[.!?]/.test(text))score+=1;
  if(words.length>=25)score+=2;else if(words.length>=15)score+=1;
  if(index===0&&/(name|study|degree|completed|college|student)/i.test(text))score+=1;
  if(index===1&&/(strength|learn|team|communication|patient|organis)/i.test(text))score+=1;
  if(index===2&&/(mistake|inform|correct|check|learn|team lead)/i.test(text))score+=1;
  score=Math.min(10,score);
  const strength=words.length>=12?"You shared enough detail to give the interviewer a starting point.": "You made an attempt. Speaking clearly and adding more detail will make your answer stronger.";
  const improve=words.length<12?"Try speaking for 20–40 seconds and include one specific example.":"Organise your answer into a clear point, a short example, and what you learned.";
  return {score,strength,improve,sample:questions[index].sample};
}
$("evaluateBtn").addEventListener("click",()=>{
  if(listening)stopListening();
  const answer=$("transcript").value.trim();
  if(answer.length<2){$("micStatus").textContent="Please speak or type an answer first.";return;}
  const f=evaluateAnswer(answer,current);scores[current]=f.score;lastFeedback=`You scored ${f.score} out of 10. ${f.strength} ${f.improve} A stronger answer could be: ${f.sample}`;
  $("score").textContent=f.score;$("feedbackSummary").textContent=`You scored ${f.score} out of 10 for this practice answer.`;$("feedbackTitle").textContent=f.score>=7?"Good answer!":"A good start — keep practising."; $("strengthText").textContent=f.strength;$("improveText").textContent=f.improve;$("sampleText").textContent=f.sample;show(feedback);
});
$("speakFeedbackBtn").addEventListener("click",()=>speak(lastFeedback));
$("nextBtn").addEventListener("click",()=>{
  if(current<questions.length-1){current++;loadQuestion();show(practice);setTimeout(()=>speak(questions[current].q),250);}
  else{const total=scores.reduce((a,b)=>a+(b||0),0);$("finalScore").textContent=total;$("completionMessage").textContent=total>=22?"Great practice! Keep building on this confidence.": "You completed all three questions. Repeat the session to see your progress.";show(complete);}
});
$("restartBtn").addEventListener("click",start);
