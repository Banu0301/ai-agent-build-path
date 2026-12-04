(function(){
  var rungs=[
    {n:"Single-shot",w:46,t:"Base",use:"The task fits one prompt and one answer: classify, summarize, extract.",no:"Skip it if the result needs outside data or an action."},
    {n:"Chaining",w:55,t:"Steps",use:"The task splits into fixed steps, each feeding the next: draft → check → format.",no:"Skip it if the path changes with the input."},
    {n:"Routing",w:64,t:"Branch",use:"Inputs fall into clear types that need different prompts or models.",no:"Skip it if you can’t name the categories yet."},
    {n:"Tools",w:73,t:"Acts",use:"It must read or change real systems: DB, API, search. Give every tool a strict JSON schema.",no:"Skip it if the answer lives in the prompt."},
    {n:"Evaluator loop",w:82,t:"Quality",use:"Quality matters and you can score an output, so one call reviews and the other revises.",no:"Skip it without a clear pass/fail rule."},
    {n:"Orchestrator / parallel",w:91,t:"Multi-agent",use:"Subtasks are independent or unpredictable: one agent plans and delegates, or workers run side by side.",no:"Skip it while one agent still handles the job."},
    {n:"Autonomous",w:100,t:"Last",use:"Open-ended work, after tools, evals and safety limits are already proven.",no:"Never first. Needs scopes, allowlists and human escalation."}
  ];
  var ul=document.getElementById("ladder"),d=document.getElementById("detail"),btns=[];
  function show(i){
    btns.forEach(function(b,j){b.setAttribute("aria-expanded",j===i?"true":"false")});
    var r=rungs[i];
    d.innerHTML="";
    var p1=document.createElement("p"),p2=document.createElement("p");
    p1.innerHTML="<strong>Use when:</strong> ";p1.appendChild(document.createTextNode(r.use));
    p2.className="no";p2.textContent=r.no;
    d.appendChild(p1);d.appendChild(p2);
  }
  rungs.forEach(function(r,i){
    var li=document.createElement("li"),b=document.createElement("button");
    b.type="button";b.style.setProperty("--w",r.w+"%");
    b.setAttribute("aria-expanded","false");
    b.innerHTML="<span class='tag'></span>";
    b.querySelector(".tag").textContent=r.t;
    b.appendChild(document.createTextNode(r.n));
    b.addEventListener("click",function(){show(i)});
    li.appendChild(b);ul.appendChild(li);btns.push(b);
  });
  show(0);

  var lv=[
    {n:"Span",d:"One operation.",q:["Was the SQL query correct?","Did retrieval return relevant chunks?","Were tool arguments valid?"]},
    {n:"Trace",d:"One complete agent run.",q:["Did it pick the correct vendor?","Did it follow the approval policy?","Is the final answer grounded in evidence?"]},
    {n:"Session",d:"Several interactions with one user.",q:["Did it keep relevant context?","Did it repeat needless tool calls?","Was total session cost reasonable?"]}
  ],sg=document.getElementById("lvl"),sd=document.getElementById("lvlDetail"),sb=[];
  function pick(i){
    sb.forEach(function(b,j){b.setAttribute("aria-pressed",j===i?"true":"false")});
    sd.innerHTML="";
    var p=document.createElement("p");p.style.margin="0 0 6px";
    p.innerHTML="<strong></strong> ";p.firstChild.textContent=lv[i].n+"-level:";
    p.appendChild(document.createTextNode(lv[i].d));
    var u=document.createElement("ul");
    lv[i].q.forEach(function(t){var l=document.createElement("li");l.textContent=t;u.appendChild(l)});
    sd.appendChild(p);sd.appendChild(u);
  }
  lv.forEach(function(x,i){
    var b=document.createElement("button");b.type="button";b.textContent=x.n;
    b.setAttribute("aria-pressed","false");
    b.addEventListener("click",function(){pick(i)});
    sg.appendChild(b);sb.push(b);
  });
  pick(0);
})();
