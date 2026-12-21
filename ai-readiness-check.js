(function(){
  "use strict";

  const dimensions=[
    {title:"Purpose",recommendation:"Clarify the business problem, success measure and acceptance criteria before implementation.",statements:[
      "We have defined the business problem AI should solve.",
      "We understand what a successful outcome looks like.",
      "We have established measurable acceptance criteria."
    ]},
    {title:"Semantic foundations",recommendation:"Improve KPI definitions, semantic model documentation and calculation testing.",statements:[
      "Our business definitions and KPIs are consistent and documented.",
      "Our semantic models provide reliable analytical foundations.",
      "Important calculations can be independently validated."
    ]},
    {title:"Knowledge management",recommendation:"Identify authoritative sources and assign responsibility for keeping organizational knowledge current.",statements:[
      "Relevant organizational knowledge is accessible to authorized users and AI systems.",
      "Authoritative sources of information are clearly identified.",
      "Responsibilities for maintaining and updating knowledge are defined."
    ]},
    {title:"Governance",recommendation:"Define ownership, access boundaries and lifecycle standards for AI capabilities.",statements:[
      "Our AI capabilities have clear ownership.",
      "Documentation, testing and lifecycle management standards exist.",
      "We understand which information and actions each AI system is permitted to access."
    ]},
    {title:"Human judgment",recommendation:"Define verification responsibilities and create a safe process for challenging AI results.",statements:[
      "Employees know when and how to verify AI-generated results.",
      "People are encouraged to challenge unexpected or questionable answers.",
      "Responsibility for consequential decisions remains clearly assigned."
    ]},
    {title:"Business value",recommendation:"Measure AI through meaningful outcomes, maintenance effort and organizational value.",statements:[
      "We evaluate AI based on meaningful business outcomes.",
      "We consider quality, maintenance effort and cognitive workload alongside productivity.",
      "We review whether existing AI capabilities continue to provide sufficient value."
    ]}
  ];

  const statements=[];
  dimensions.forEach((dimension,dimensionIndex)=>{
    dimension.statements.forEach(statement=>{
      statements.push({dimensionIndex,dimension:dimension.title,statement});
    });
  });
  const options=["Established","Partially established","Not yet established","Not sure"];
  const answers=statements.map(()=> "");
  let current=0;

  const intro=document.getElementById("readiness-intro");
  const quiz=document.getElementById("readiness-quiz");
  const results=document.getElementById("readiness-results");
  if(!intro||!quiz||!results) return;
  const count=document.getElementById("readiness-count");
  const dimensionLabel=document.getElementById("readiness-dimension");
  const foundation=document.getElementById("readiness-foundation");
  const progress=document.getElementById("readiness-progress-fill");
  const question=document.getElementById("readiness-question");
  const answersGrid=document.getElementById("readiness-answer-grid");
  const back=document.getElementById("readiness-back");

  document.getElementById("start-readiness").addEventListener("click",()=>{
    intro.style.display="none";
    quiz.style.display="block";
    renderStatement();
  });

  function renderStatement(){
    const item=statements[current];
    count.textContent="Statement "+(current+1)+" of "+statements.length;
    dimensionLabel.textContent=item.dimension;
    foundation.textContent=item.dimension;
    progress.style.width=((current+1)/statements.length*100)+"%";
    document.querySelector(".np-readiness-progress-bar").setAttribute("aria-valuenow",String(current+1));
    question.textContent=item.statement;
    answersGrid.innerHTML="";
    options.forEach(option=>{
      const button=document.createElement("button");
      button.type="button";
      button.className="np-readiness-answer";
      button.textContent=option;
      if(answers[current]===option) button.classList.add("selected");
      button.addEventListener("click",()=>{
        answers[current]=option;
        answersGrid.querySelectorAll("button").forEach(item=>item.classList.remove("selected"));
        button.classList.add("selected");
        window.setTimeout(()=>{
          if(answers[current]!==option) return;
          if(current<statements.length-1){
            current+=1;
            renderStatement();
          }else{
            showResults();
          }
        },200);
      });
      answersGrid.appendChild(button);
    });
    back.disabled=current===0;
  }

  back.addEventListener("click",()=>{
    if(current>0){current-=1;renderStatement();}
  });

  document.getElementById("readiness-restart-top").addEventListener("click",restart);
  document.getElementById("readiness-restart").addEventListener("click",restart);

  function restart(){
    current=0;
    for(let i=0;i<answers.length;i+=1) answers[i]="";
    results.classList.remove("active");
    intro.style.display="block";
    quiz.style.display="none";
  }

  function classify(dimensionIndex){
    const start=dimensionIndex*3;
    const values=answers.slice(start,start+3);
    if(values.includes("Not yet established")) return {label:"Priority for improvement",className:"priority"};
    if(values.includes("Not sure")) return {label:"Needs clarification",className:"clarify"};
    if(values.includes("Partially established")) return {label:"Developing foundation",className:"developing"};
    return {label:"Established foundation",className:"established"};
  }
  function dimensionScalePosition(dimensionIndex){
    const classification=classify(dimensionIndex);
    if(classification.className==="priority") return 12;
    if(classification.className==="clarify") return 38;
    if(classification.className==="developing") return 62;
    return 88;
  }
  function statementCounts(dimensionIndex){
    const start=dimensionIndex*3;
    const values=answers.slice(start,start+3);
    return [
      ["Established",values.filter(value=>value==="Established").length],
      ["Partially established",values.filter(value=>value==="Partially established").length],
      ["Not yet established",values.filter(value=>value==="Not yet established").length],
      ["Need clarification",values.filter(value=>value==="Not sure").length]
    ];
  }
  function uncertainStatementList(dimensionIndex){
    const start=dimensionIndex*3;
    const uncertainStatements=dimensions[dimensionIndex].statements.filter((statement,offset)=>{
      return answers[start+offset]==="Not sure";
    });
    if(!uncertainStatements.length) return "";
    return "<p class='np-readiness-clarify-title'>Statements to clarify:</p><ul class='np-readiness-clarify-list'>"+uncertainStatements.map(statement=>"<li>"+statement+"</li>").join("")+"</ul>";
  }

  function showResults(){
    quiz.style.display="none";
    results.classList.add("active");
    const grid=document.getElementById("readiness-result-grid");
    grid.innerHTML="";
    dimensions.forEach((dimension,index)=>{
      const classification=classify(index);
      const uncertain=answers.slice(index*3,index*3+3).includes("Not sure");
      const card=document.createElement("article");
      card.className="np-readiness-result-card";
      const scalePosition=dimensionScalePosition(index);
      const counts=statementCounts(index);
      card.innerHTML="<h2>"+dimension.title+"</h2>"+
        "<div class='np-readiness-scale'><span class='np-readiness-scale-line'></span><span class='np-readiness-scale-marker "+classification.className+"' style='left:"+scalePosition+"%'></span></div>"+
        "<div class='np-readiness-scale-labels'><span>Priority</span><span>Developing</span><span>Established</span></div>"+
        "<div class='np-readiness-answer-counts'>"+counts.filter(count=>count[1]>0).map(count=>"<span>"+count[0]+": "+count[1]+" of 3</span>").join("")+"</div>"+
        "<p class='"+classification.className+" np-readiness-status'>"+classification.label+"</p>"+
        (uncertain?uncertainStatementList(index):"")+
        "<p>"+dimension.recommendation+"</p>";
      grid.appendChild(card);
    });
  }

  document.getElementById("readiness-copy").addEventListener("click",async()=>{
    const lines=["Data Therapy AI Readiness Review"];
    dimensions.forEach((dimension,index)=>{
      const counts=statementCounts(index).map(count=>count[0]+" "+count[1]+"/3").join(", ");
      lines.push(dimension.title+": "+classify(index).label+" ("+counts+")");
      const start=index*3;
      const uncertain=dimension.statements.filter((statement,offset)=>answers[start+offset]==="Not sure");
      if(uncertain.length) lines.push("Statements to clarify: "+uncertain.join(" | "));
    });
    const text=lines.join("\n");
    try{
      await navigator.clipboard.writeText(text);
      copyFeedback("Summary copied");
    }catch(_){
      const textarea=document.createElement("textarea");
      textarea.value=text;
      textarea.style.position="fixed";
      textarea.style.opacity="0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      copyFeedback("Summary copied");
    }
  });
  function copyFeedback(message){
    const button=document.getElementById("readiness-copy");
    button.textContent=message;
    setTimeout(()=>button.textContent="Copy summary",2000);
  }
})();
