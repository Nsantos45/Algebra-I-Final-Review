const T={
slope:["Slope formula","m = (y₂ − y₁) / (x₂ − x₁)","Two points or a table, and you need steepness or rate of change."],
si:["Slope-intercept form","y = mx + b","You know the slope (m) and where it crosses the y-axis (b)."],
ps:["Point-slope form","y − y₁ = m(x − x₁)","You know the slope and ONE point. Then simplify to y = mx + b."],
std:["Standard form","Ax + By = C","Parallel lines keep the same A and B. Plug in the new point to get C."],
solve:["Solve a linear equation","Distribute → combine like terms → get the variable alone","One variable with parentheses."],
sys:["Substitution","Replace x (or y) in one equation with the other equation","Two equations, two unknowns."],
ineq:["Inequality test","Plug in the point. Dashed for < or >, solid for ≤ or ≥","Checking solutions or matching a shaded graph."],
dr:["Domain and range","Domain = x-values. Range = y-values. Closed dot ≤, open dot <","Describing what inputs and outputs are allowed."],
vtx:["Vertex form","f(x) = a(x − h)² + k, vertex (h, k), axis x = h","Parabolas: shifts, flips, stretches."],
dir:["Direct variation","y = kx, so k = y ÷ x","y is proportional to x."],
ev:["Function evaluation","Replace x with the number, then follow order of operations","They give f(x) and a number."],
int:["Intercepts","x-intercept: set y = 0. y-intercept: set x = 0","Crossing points and what they mean."],
fit:["Trend line","Same direction as the data, and check the numbers: slope ≈ rise ÷ run","Scatterplots and best-fit lines."],
cau:["Correlation vs causation","Causation means one thing directly makes the other change","Reading real-world situations."]};
const Z=["⛰️ Slope Summit","🔨 Equation Forge","🌗 Shade Zone","🎢 Parabola Park","🏰 Domain Dungeon","🕵️ Data Detective"];
const Q=[
[0,"si","A line crosses the y-axis at 4 and also passes through (3, 2). Which function is it?",["g(x) = 6x + 4","g(x) = 4x − 2/3","g(x) = −3/2 x + 6","g(x) = −2/3 x + 4"],3,"b = 4. Slope = (2 − 4)/(3 − 0) = −2/3. So y = −2/3 x + 4."],
[0,"slope","Table of a linear relationship: x = −8.5, −6.5, −2.5, −1 and y = −92, −72, −32, −17. What is the rate of change of y with respect to x?",["10","17","−10","−17"],0,"Use any two columns: (−72 − (−92)) / (−6.5 − (−8.5)) = 20 / 2 = 10. Watch your negatives!"],
[2,"ineq","Which ordered pair is in the solution set of 8x + 16y > 32?",["(0, 2)","(−3, 5)","(−1, 1)","(4, 0)"],1,"Divide by 8: x + 2y > 4. (−3,5): −3 + 10 = 7 > 4 ✓. (0,2) gives exactly 4, and 4 > 4 is false."],
[0,"ps","What is the slope-intercept equation of the line through (−26, −11) and (39, 34)?",["y = −9/13 x + 7","y = −9/13 x − 7","y = 9/13 x + 7","y = 9/13 x − 7"],2,"m = (34 + 11)/(39 + 26) = 45/65 = 9/13. Then y − 34 = 9/13(x − 39) gives y − 34 = 9/13 x − 27, so b = 7."],
[3,"vtx","A quadratic p has axis of symmetry x = −3 and exactly one zero. Where is its vertex?",["(−3, 0)","(0, −3)","(−3, −3)","(3, 0)"],0,"The axis x = −3 gives the vertex x-value. Exactly one zero means the vertex touches the x-axis, so y = 0."],
[5,"cau","Which situation best shows causation?",["The length of a rectangle affects the width of the rectangle","The time a cell phone is used affects the charge of its battery","Ice-cream bars sold affects milkshakes sold","Soccerballs a team owns affects games the team wins"],1,"Using the phone directly drains the battery. Ice cream and milkshakes both go up in summer, but one does not cause the other."],
[1,"solve","What is the solution to 4(y − 3) + 19 = 8(2y + 3) + 7?",["−1/2","1/2","−2","2"],2,"Distribute: 4y − 12 + 19 = 16y + 24 + 7, so 4y + 7 = 16y + 31. Subtract 4y and 31: −24 = 12y, so y = −2."],
[0,"slope","Line g passes through (−7, −4) and (7, 6). What are its slope and y-intercept?",["slope 5/7, y-int −1","slope 5/7, y-int 1","slope 7/5, y-int −1","slope 7/5, y-int 1"],1,"m = (6 + 4)/(7 + 7) = 10/14 = 5/7. Then 6 = 5/7(7) + b gives b = 1."],
[4,"dr","A ball’s height from the ground is 0 at time 0 and rises to 7.66 m at its highest. What is the range?",["All reals ≤ 7.66","All reals ≤ 1.25","All reals ≥ 0 and ≤ 7.66","All reals ≥ 0 and ≤ 1.25"],2,"Range = the y-values (distance from ground). Lowest 0, highest 7.66. (1.25 is a time, so that’s the domain.)"],
[0,"slope","Table: x = −7, −2, 3, 8 and y = 9, 1, −7, −15. What is the slope?",["−8/5","−5/8","8/5","5/8"],0,"Rise over run: (1 − 9)/(−2 − (−7)) = −8/5. Rise (y) on top, run (x) on the bottom."],
[2,"ineq","Which point is a solution of the system x + y < 1 and x − y ≤ 2?",["(3, 0)","(0, 0)","(−1, 4)","(2, −3)"],1,"Test both. (0,0): 0 < 1 ✓ and 0 ≤ 2 ✓. (2,−3) passes the first but 5 ≤ 2 fails. On the graph: x + y < 1 is DASHED, x − y ≤ 2 is SOLID."],
[1,"ev","Given p(x) = −4(x − 15)² + 2, what is p(7)?",["−254","254","1026","−30"],0,"7 − 15 = −8. (−8)² = 64. −4 · 64 = −256. −256 + 2 = −254. Do the exponent BEFORE multiplying by −4."],
[1,"sys","$6.00 buys 68 copies. Black-and-white (b) cost $0.08 and color (c) cost $0.15. Which system works?",["b + c = 6; 0.08b + 0.15c = 68","b + c = 68; 0.15b + 0.08c = 6","b + c = 6; 0.15b + 0.08c = 68","b + c = 68; 0.08b + 0.15c = 6"],3,"Equation 1 counts copies (68). Equation 2 counts money ($6) with each price matched to its own letter."],
[4,"dr","Part of a line has closed dots at (−7, 5) and (6, −4). Which inequalities describe it?",["−7 ≤ x ≤ 6 and −4 ≤ g(x) ≤ 5","−7 < x < 6 and −4 < g(x) < 5","−4 ≤ x ≤ 5 and −7 ≤ g(x) ≤ 6","−4 < x < 5 and −7 < g(x) < 6"],0,"Domain = x from −7 to 6. Range = y from −4 to 5. Closed dots mean ≤ (include the endpoints)."],
[1,"std","What is the standard form of the line through (6, −1) parallel to 8x + 3y = 157?",["8x + 3y = −45","8x − 3y = −51","8x + 3y = 45","8x − 3y = 51"],2,"Parallel means same A and B: 8x + 3y = C. Plug in (6, −1): 48 − 3 = 45."],
[0,"slope","Line h passes through (−5, −4), the origin and (10, 8). Given f(x) = x and h(x) = a·f(x), what is a?",["4/5","5/4","−4/5","1"],0,"h(x) = a·x, so a is the slope: 8/10 = 4/5 (or 0.8). Check: 4/5 · (−5) = −4 ✓."],
[0,"slope","A line passes through (−2, 4) and (2, 1). What is its rate of change?",["7/9","−7/9","3/4","−3/4"],3,"(1 − 4)/(2 − (−2)) = −3/4. Down as you go right means NEGATIVE."],
[2,"int","A dashed line passes through (4, 0) and (0, 7), and the shaded side includes the origin. Which inequality fits?",["4x + 7y ≤ 49","4x + 7y < 49","7x + 4y ≤ 28","7x + 4y < 28"],3,"Line: 7x + 4y = 28 (check both intercepts). Dashed means < not ≤. Origin: 0 < 28 ✓, so shade toward the origin."],
[3,"vtx","f(x) = x² is reflected over the x-axis and stretched horizontally (wider). Which could be g?",["g(x) = −4x²","g(x) = −¼x²","g(x) = ¼x²","g(x) = 4x²"],1,"Reflect over x-axis = negative a (opens down). Wider parabola = |a| less than 1. So −¼x²."],
[1,"sys","Line f has points (2,7), (4,10.5), (7,15.75). Line g has (−3,4), (−2,0), (1,−12). Which pair of equations?",["y = 1.75x + 3.5 and y = −4x − 8","y = 3.5x + 1.75 and y = −4x − 8","y = 1.75x + 3.5 and y = −4x − 2","y = 3.5x + 1.75 and y = −4x − 2"],0,"f: slope = 3.5/2 = 1.75, b = 7 − 3.5 = 3.5. g: slope = −4/1 = −4, then 0 = −4(−2) + b gives b = −8."],
[1,"dir","y is directly proportional to x. When x = 3.5, y = 14. What is y when x = 28?",["56","98","112","7"],2,"k = 14 ÷ 3.5 = 4, so y = 4x. y = 4 · 28 = 112."],
[4,"dr","Which graph shows a function with a domain of all real numbers LESS THAN or EQUAL to 6?",["Closed dot at x = 6, arrow pointing left","Closed dot at x = 6, arrow pointing right","Open dot at x = 6, arrow pointing left","Arrows on both ends"],0,"Domain is about x. “≤ 6” means the line stops at 6 (closed dot) and keeps going toward smaller x, which is left."],
[3,"vtx","A rocket’s height h(t) passes through (0,0), (1.5,144), (6,144) and (7.5,0). What is the maximum height?",["144","225","7.5","3.75"],1,"Symmetry: the vertex is halfway between the zeros, t = 3.75. h(t) = a·t(t − 7.5); 144 = a(1.5)(−6) gives a = −16. h(3.75) = −16(3.75)(−3.75) = 225."],
[0,"slope","Contractor earnings: 0 hrs = $20.00, 5 hrs = $63.75, 15 hrs = $151.25. What is the rate of change per hour?",["$8.75","$9.25","$10.00","$20.00"],0,"(63.75 − 20)/(5 − 0) = 8.75. The $20 is the fixed amount (the y-intercept), not the rate."],
[1,"int","A line is horizontal and passes through y = 2.5. Which statement is true?",["x = 2.5, parallel to the x-axis","x = 2.5, perpendicular to the x-axis","y = 2.5, parallel to the x-axis","y = 2.5, perpendicular to the x-axis"],2,"Horizontal lines are y = number and run parallel to the x-axis. Vertical lines are x = number."],
[3,"dr","An upward-opening parabola has vertex (−3, 5). What are its domain and range?",["Domain x ≥ −3; Range y ≥ 5","Domain all real numbers; Range y ≥ 5","Domain x ≥ −3; Range all real numbers","Domain y ≥ 5; Range x ≥ −3"],1,"A parabola goes left and right forever, so the domain is all reals. Opening up from y = 5 means the range is y ≥ 5."],
[1,"int","Linear function t has x-intercept −1 and y-intercept 5. Which equation is it?",["y = 5x + 5","y = −5x + 5","y = x + 5","y = x/5 + 5"],0,"Points (−1,0) and (0,5): slope = 5/1 = 5, b = 5. Steep and rising."],
[1,"ps","Table of linear f: f(−3) = −130, f(2) = 0, f(5) = 78, f(11) = 234. Which is f?",["f(x) = 26(x − 2)","f(x) = −26(2x − 1)","f(x) = 13(x − 2)","f(x) = −2(26x − 1)"],0,"Slope = 78/3 = 26 and f(2) = 0 so x − 2 is a factor. Check x = −3: 26(−5) = −130 ✓."],
[2,"ineq","Which describes the graph of y ≤ ¾x − 4?",["Solid line, shaded below, crosses y at −4","Dashed line, shaded below, crosses y at −4","Solid line, shaded above, crosses y at 4","Dashed line, shaded above, crosses y at 4"],0,"≤ means solid. y ≤ means shade BELOW. The −4 is where it crosses the y-axis."],
[1,"solve","What is the solution to −4(2m − 7) = 3(52 − 4m)?",["32","46","−6.4","−40.75"],0,"−8m + 28 = 156 − 12m. Add 12m: 4m + 28 = 156. So 4m = 128 and m = 32."],
[5,"fit","Pastry prices 2.25 to 3.75 have profits 145, 154, 168, 172, 160, 137, 126 (it goes up, then drops). Which line best fits?",["y = −14.14x + 194.14","y = 14.14x − 194.14","y = 36x + 64","y = −36x − 64"],0,"Overall the profit trend goes DOWN, so slope is negative. The line must also hit about 152 near x = 3: −14.14(3) + 194.14 ≈ 151.7 ✓."],
[4,"dr","An exponential function has an OPEN circle at (−2, 1) and the curve rises to the right. What is the domain of the part shown?",["x > 1","y > 1","x > −2","y > −2"],2,"Domain uses x. The open circle at x = −2 means it starts after −2, so x > −2. (y > 1 would be the range.)"],
[1,"sys","In the system 6y + x = −59 and x = −2y + 9, what is y?",["8.5","−17","43","−12.5"],1,"Substitute x: 6y + (−2y + 9) = −59, so 4y = −68 and y = −17."],
[4,"int","A loan line goes through (10, 22500) and (35, 11250) and loses $450 per payment. What does the x-intercept (60) mean?",["60 is the starting balance","27,000 is the starting balance","60 monthly payments needed to repay the loan","27,000 monthly payments are needed"],2,"x = number of payments, y = balance. The x-intercept is where balance = 0, so the loan is paid off at 60 payments. The y-intercept (27,000) is the starting balance."],
[3,"vtx","The graph of f(x) = x² is translated 4.5 units to the LEFT. Which function is g?",["g(x) = (x − 4.5)²","g(x) = (x + 4.5)²","g(x) = x² − 4.5","g(x) = x² + 4.5"],1,"Left/right shifts live INSIDE the parentheses and work backward: left = +. Up/down shifts are outside."]
];
const $=s=>document.querySelector(s),app=$('#app');
let S={xp:0,best:0,missed:[],badges:{},hist:{}};try{S=Object.assign(S,JSON.parse(localStorage.getItem('aq')||'{}'))}catch(e){}
let run=null,streak=0;
const save=()=>{try{localStorage.setItem('aq',JSON.stringify(S))}catch(e){}};
const lvl=()=>Math.floor(S.xp/100)+1;
function hud(){$('#lv').textContent='Lv '+lvl();$('#xp').textContent=S.xp+' XP';$('#st').textContent='🔥'+streak;$('#xb').style.width=(S.xp%100)+'%'}
function pop(m){const d=document.createElement('div');d.className='pop';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2300)}
function badge(k,n){if(!S.badges[k]){S.badges[k]=1;pop('🏅 New badge: '+n);save()}}
const BD={first:'First Win',s3:'3 in a row',s5:'5 in a row',tool:'Tool Master (5 formulas)',zone:'Zone Cleared',rescue:'Rescue Hero'};
let toolHits=0;
function home(){
 hud();
 const cnt=z=>Q.filter(q=>q[0]==z).length;
 app.innerHTML=`<div class="card"><h1>Algebra Quest</h1><p>Coach Fox says: every question is a puzzle. First <b>pick the right tool</b>, then solve. Wrong answers are not losses. They go to the <b>Rescue Room</b> where you get another try with an easy explanation.</p>
 <div class="row"><button class="btn" id="all">Start full quest (35)</button><button class="btn alt" id="tb">Open toolbox</button><button class="btn ghost" id="rr">Rescue Room (${S.missed.length})</button><button class="btn" id="sb" style="background:var(--y);color:#2a1a5e">📊 Scoreboard</button></div></div>
 <h2 style="margin-top:20px">Choose a zone</h2><div class="zones">${Z.map((z,i)=>`<button class="z" data-z="${i}"><b>${z}</b><small>${cnt(i)} questions</small></button>`).join('')}</div>
 <div class="card"><h3>Badges</h3><div class="badges">${Object.keys(BD).map(k=>`<span class="${S.badges[k]?'':'off'}">${BD[k]}</span>`).join('')}</div></div>`;
 $('#all').onclick=()=>start(Q.map((q,i)=>i));
 $('#tb').onclick=toolbox;$('#sb').onclick=board;$('#rr').onclick=()=>S.missed.length?start(S.missed.slice(),true):pop('Nothing to rescue yet!');
 document.querySelectorAll('.z').forEach(b=>b.onclick=()=>start(Q.map((q,i)=>i).filter(i=>Q[i][0]==b.dataset.z),false,+b.dataset.z));
}
function board(){
 hud();
 const H=S.hist,ids=Q.map((q,i)=>i),mast=i=>H[i]&&H[i].l==1,tried=i=>!!H[i];
 const zs=Z.map((z,zi)=>{const L=ids.filter(i=>Q[i][0]==zi),m=L.filter(mast).length;return{z,zi,n:L.length,m,t:L.filter(tried).length,p:Math.round(100*m/L.length)}});
 const M=ids.filter(mast).length,T0=ids.filter(tried).length,pct=Math.round(100*M/Q.length);
 const weak=zs.slice().sort((a,b)=>a.p-b.p)[0];
 const ready=pct>=85&&zs.every(z=>z.p>=70);
 const msg=ready?'🏆 <b>You’re test ready!</b> Every zone is strong. Do one more full quest tomorrow to lock it in.':T0<Q.length?`🦊 You’ve tried ${T0} of ${Q.length} questions. Finish the full quest to see your true readiness.`:`🦊 Not quite yet. Goal: <b>85% mastered</b> overall and <b>70%+ in every zone</b>. Next focus: <b>${weak.z}</b>.`;
 const rights=ids.reduce((a,i)=>a+(H[i]?H[i].r:0),0),wrongs=ids.reduce((a,i)=>a+(H[i]?H[i].w:0),0);
 app.innerHTML=`<div class="card"><h2>📊 Scoreboard</h2><div class="big">${pct}% ready</div><div class="bar meter"><i style="width:${pct}%"></i></div><div class="say">${msg}</div>
 <p class="tag">Mastered = your latest try was correct. ${M} of ${Q.length} mastered · ${rights} right and ${wrongs} wrong answers all-time · best streak 🔥${S.best} · level ${lvl()}</p></div>
 <div class="card"><h3>Skill zones</h3>${zs.map(z=>`<div class="zr"><b>${z.z}</b> <span class="tag">${z.m}/${z.n} mastered ${z.p>=70?'✅':z.t?'⚠️ keep going':'🆕 not tried'}</span><div class="bar"><i style="width:${z.p}%"></i></div></div>`).join('')}</div>
 <div class="card"><h3>Every question</h3><p class="tag">Green = got it. Red = missed. Gold = tried but not yet mastered. Gray = not tried. Tap one to practice it (numbers match the test).</p><div class="dots">${ids.map(i=>`<button class="dot ${mast(i)?'g':tried(i)?(H[i].w&&!H[i].l?'r':'y'):''}" data-i="${i}" aria-label="Question ${i+1}">${i+1}</button>`).join('')}</div>
 <div class="row"><button class="btn" id="wk">Practice ${weak.z}</button><button class="btn ghost" id="bk">Back</button></div></div>`;
 document.querySelectorAll('.dot').forEach(b=>b.onclick=()=>start([+b.dataset.i]));
 $('#wk').onclick=()=>start(ids.filter(i=>Q[i][0]==weak.zi),false,weak.zi);$('#bk').onclick=home;
}
function toolbox(){
 app.innerHTML=`<div class="card"><h2>Formula toolbox</h2><dl>${Object.values(T).map(t=>`<dt>${t[0]}</dt><dd><span class="f1">${t[1]}</span><br>Use it when: ${t[2]}</dd>`).join('')}</dl><div class="row"><button class="btn" id="bk">Back</button></div></div>`;$('#bk').onclick=home;
}
function start(ids,rescue,zone){
 ids=ids.sort(()=>Math.random()-.5);
 run={ids,n:0,right:0,rescue:!!rescue,zone,newMiss:[]};show();
}
function show(){
 hud();
 if(run.n>=run.ids.length)return end();
 const id=run.ids[run.n],q=Q[id];
 app.innerHTML=`<div class="card"><div class="tag">${Z[q[0]]} · question ${run.n+1} of ${run.ids.length}${run.rescue?' · Rescue Room':''}</div>
 <p class="q">${q[2]}</p><div id="stage"></div></div>`;
 const keys=Object.keys(T),opts=[q[1]];
 while(opts.length<4){const k=keys[Math.floor(Math.random()*keys.length)];if(!opts.includes(k))opts.push(k)}
 opts.sort(()=>Math.random()-.5);
 $('#stage').innerHTML=`<div class="say">🦊 <b>Step 1:</b> Which tool fits this puzzle? (+5 XP)</div><div class="chips" style="margin-top:10px">${opts.map(k=>`<button class="chip" data-k="${k}">${T[k][0]}</button>`).join('')}<button class="chip" id="sk" style="border-style:dashed">Skip</button></div><div id="tf"></div>`;
 document.querySelectorAll('.chip[data-k]').forEach(b=>b.onclick=()=>{
  const ok=b.dataset.k==q[1];
  document.querySelectorAll('.chip').forEach(c=>{c.disabled=true;if(c.dataset.k==q[1])c.classList.add('ok')});
  if(!ok)b.classList.add('no');
  $('#tf').innerHTML=`<div class="say">${ok?'✅ Nice pick! ':'Close, but here’s the best tool: '}<b>${T[q[1]][0]}</b><br><span class="f1">${T[q[1]][1]}</span><br>${T[q[1]][2]}</div><div class="row"><button class="btn alt" id="go">Now solve it</button></div>`;
  if(ok){S.xp+=5;toolHits++;hud();if(toolHits>=5)badge('tool',BD.tool)}
  $('#go').onclick=()=>solve(id);
 });
 $('#sk').onclick=()=>solve(id);
}
function solve(id){
 const q=Q[id],tried={};let hinted=false;
 $('#stage').innerHTML=`<div class="say">🦊 <b>Step 2:</b> Solve it, then choose.</div>${q[3].map((o,i)=>`<button class="opt" data-i="${i}"><b>${'ABCD'[i]}.</b> ${o}</button>`).join('')}<div class="row"><button class="btn ghost" id="hn">Hint (−3 XP)</button></div><div id="fb"></div>`;
 $('#hn').onclick=()=>{if(hinted)return;hinted=true;S.xp=Math.max(0,S.xp-3);hud();$('#fb').innerHTML=`<div class="say">💡 Tool reminder: <span class="f1">${T[q[1]][1]}</span></div>`};
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.i,ok=i==q[4];const h=S.hist[id]||(S.hist[id]={r:0,w:0,l:0});ok?h.r++:h.w++;h.l=ok?1:0;
  document.querySelectorAll('.opt').forEach(o=>{o.disabled=true;if(+o.dataset.i==q[4])o.classList.add('ok')});
  if(ok){streak++;S.best=Math.max(S.best,streak);run.right++;const g=10+(hinted?0:5)+Math.min(streak,5);S.xp+=g;
   S.missed=S.missed.filter(x=>x!=id);badge('first',BD.first);if(streak>=3)badge('s3',BD.s3);if(streak>=5)badge('s5',BD.s5);
   pop('+'+g+' XP '+(streak>1?'🔥'+streak:'⭐'))}
  else{b.classList.add('no');streak=0;if(!S.missed.includes(id))S.missed.push(id);run.newMiss.push(id)}
  save();hud();
  $('#fb').innerHTML=`<div class="say">${ok?'🎉 <b>Yes!</b> ':'🦊 <b>Not yet, and that’s how we learn.</b> '}${q[5]}</div><div class="row"><button class="btn" id="nx">${run.n+1<run.ids.length?'Next question':'See results'}</button></div>`;
  $('#nx').onclick=()=>{run.n++;show()};
 });
}
function end(){
 const pct=Math.round(100*run.right/run.ids.length);
 if(run.rescue&&!S.missed.length)badge('rescue',BD.rescue);
 if(run.zone!==undefined&&pct>=80)badge('zone',BD.zone);
 S.xp+=run.right>=run.ids.length?20:0;save();hud();
 app.innerHTML=`<div class="card"><h2>${pct>=80?'🏆 Amazing run!':pct>=50?'💪 Solid run!':'🌱 Great practice!'}</h2><p>You got <b>${run.right}</b> of <b>${run.ids.length}</b> (${pct}%). Best streak: 🔥${S.best}.${run.right==run.ids.length?' Perfect score bonus: +20 XP!':''}</p>
 <p>${S.missed.length?`The Rescue Room has <b>${S.missed.length}</b> to retry. Each one fixed is a real skill unlocked.`:'No missed questions left. Fox is proud!'}</p>
 <div class="row">${S.missed.length?'<button class="btn" id="rs">Rescue Room</button>':''}<button class="btn ghost" id="sc">📊 Scoreboard</button><button class="btn alt" id="hm">Back to zones</button></div></div>`;
 hud();if($('#rs'))$('#rs').onclick=()=>start(S.missed.slice(),true);$('#hm').onclick=home;$('#sc').onclick=board;
}
home();
