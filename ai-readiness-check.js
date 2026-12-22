(function(){
  "use strict";

  const dimensions=[
    {title:"Purpose",why:"AI creates the most risk when teams automate activity instead of supporting a clearly defined decision.",action:"Write one prioritized decision statement, one success measure and one acceptance criterion for the next AI use case.",recommendation:"Clarify the business problem, decision logic and measurable success criteria before choosing or implementing AI.",statements:[
      "We have defined the specific business problem that AI should address.",
      "We know which decision or decisions the AI-supported process should improve.",
      "We have defined measurable criteria for a successful AI outcome.",
      "We begin with the business problem rather than the selection of a tool."
    ]},
    {title:"Semantic foundations",why:"Inconsistent definitions turn plausible AI answers into wrong business conclusions.",action:"Select one critical KPI and document its source, calculation, exceptions and approved test scenarios.",recommendation:"Create shared KPI definitions, document semantic boundaries and test measures against approved business scenarios.",statements:[
      "Our most important KPIs and business terms have clear, shared definitions.",
      "We understand the source, granularity and calculation of our key measures.",
      "Valid but different perspectives or definitions of a measure are explicitly documented.",
      "Scope boundaries, exceptions and use limitations are documented for our key measures."
    ]},
    {title:"Knowledge management",why:"If expertise remains implicit, AI cannot consistently retrieve or apply the context behind it.",action:"Identify the five business terms and exceptions employees most frequently need explained, then assign an owner to document them.",recommendation:"Make authoritative organizational knowledge accessible and assign ownership for keeping it current.",statements:[
      "Relevant organizational knowledge is accessible to authorized employees.",
      "Authoritative sources for data and business knowledge are clearly identified.",
      "Critical knowledge is not stored exclusively in the minds of individual employees.",
      "Named responsibilities exist for maintaining and updating business knowledge."
    ]},
    {title:"Governance",why:"Without ownership and boundaries, AI access, quality issues and lifecycle decisions become nobody's responsibility.",action:"Create a one-page owner and access map for one AI use case, including data sources, permitted actions and lifecycle contacts.",recommendation:"Define ownership, data lineage, access boundaries and lifecycle standards for AI capabilities.",statements:[
      "Every important data source or AI capability has a clearly assigned owner.",
      "We understand where data originates, where it is corrected and where it is used.",
      "Access to data and permitted AI actions are clearly controlled.",
      "AI capabilities follow documented standards for testing, documentation and lifecycle management."
    ]},
    {title:"Human judgment",why:"Human judgment remains essential for challenging evidence, accepting consequences and making accountable decisions.",action:"Name the verifier and decision owner for one AI-supported process, and document when a result must be challenged or rejected.",recommendation:"Create accountable verification responsibilities and a psychologically safe process for challenging AI results.",statements:[
      "Employees know when and how to verify AI-generated results.",
      "Unexpected or questionable AI results can be challenged openly.",
      "Our culture provides psychological safety for employees to ask questions and experiment with AI.",
      "Responsibility for consequential decisions remains clearly assigned to accountable people."
    ]},
    {title:"Business value",why:"A faster answer is not automatically a better decision or a durable business result.",action:"Connect one AI pilot to a baseline, a target outcome, a quality measure and a named operational owner.",recommendation:"Measure AI through meaningful outcomes, maintenance effort, quality and organizational impact.",statements:[
      "We evaluate AI through meaningful business outcomes, not only productivity gains.",
      "We consider output quality, maintenance effort and cognitive workload alongside efficiency.",
      "We regularly review whether existing AI capabilities still deliver sufficient value.",
      "AI initiatives are connected to clear goals, controllable actions and measurable impact."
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
    intro.style.removeProperty("display");
    quiz.style.display="none";
  }

  function classify(dimensionIndex){
    const start=dimensionIndex*4;
    const values=answers.slice(start,start+4);
    const score=dimensionScore(dimensionIndex);
    if(values.filter(value=>value==="Not yet established").length>=2 || score<50) return {label:"Priority for improvement",className:"priority"};
    if(values.filter(value=>value==="Not sure").length>=2 || (values.includes("Not sure") && score<70)) return {label:"Needs clarification",className:"clarify"};
    if(score<75 || values.includes("Partially established")) return {label:"Developing foundation",className:"developing"};
    return {label:"Established foundation",className:"established"};
  }
  function dimensionScore(dimensionIndex){
    const values=answers.slice(dimensionIndex*4,dimensionIndex*4+4);
    const points={Established:100,"Partially established":70,"Not yet established":25,"Not sure":45,"":0};
    return Math.round(values.reduce((total,value)=>total+points[value],0)/4);
  }
  function dimensionScalePosition(dimensionIndex){
    const classification=classify(dimensionIndex);
    if(classification.className==="priority") return 12;
    if(classification.className==="clarify") return 38;
    if(classification.className==="developing") return 62;
    return 88;
  }
  function statementCounts(dimensionIndex){
    const start=dimensionIndex*4;
    const values=answers.slice(start,start+4);
    return [
      ["Established",values.filter(value=>value==="Established").length],
      ["Partially established",values.filter(value=>value==="Partially established").length],
      ["Not yet established",values.filter(value=>value==="Not yet established").length],
      ["Need clarification",values.filter(value=>value==="Not sure").length]
    ];
  }
  function uncertainStatementList(dimensionIndex){
    const start=dimensionIndex*4;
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
    const scored=dimensions.map((dimension,index)=>({
      dimension,index,score:dimensionScore(index),classification:classify(index)
    })).sort((a,b)=>a.score-b.score);
    const totalScore=Math.round(scored.reduce((sum,item)=>sum+item.score,0)/scored.length);
    const overall=totalScore>=75
      ? {label:"Strong foundations with targeted improvements",text:"Your organization has multiple usable foundations. Focus on the weakest areas before scaling further."}
      : totalScore>=55
        ? {label:"AI potential with important foundations to strengthen",text:"AI initiatives can be tested safely, but the weakest areas should be resolved before broader adoption."}
        : {label:"Foundations should be clarified before scaling AI",text:"AI may create output quickly, but inconsistent purpose, context or ownership can turn it into organizational risk."};

    document.getElementById("readiness-overall-score").textContent=totalScore+"%";
    document.getElementById("readiness-overall-label").textContent=overall.label;
    document.getElementById("readiness-overall-text").textContent=overall.text;
    document.getElementById("readiness-priorities").innerHTML=scored.slice(0,3).map((item,rank)=>`
      <article class="np-readiness-priority-card">
        <div class="np-readiness-priority-number">0${rank+1}</div>
        <div>
          <span class="np-readiness-status ${item.classification.className}">${item.classification.label}</span>
          <h3>${item.dimension.title}</h3>
          <p>${item.dimension.why}</p>
          <p><strong>First action:</strong> ${item.dimension.action}</p>
        </div>
      </article>`).join("");

    const top=scored[0];
    document.getElementById("readiness-plan-title").textContent="Start with "+top.dimension.title;
    document.getElementById("readiness-plan-intro").textContent=top.dimension.action;

    dimensions.forEach((dimension,index)=>{
      const classification=classify(index);
      const score=dimensionScore(index);
      const uncertain=answers.slice(index*4,index*4+4).includes("Not sure");
      const card=document.createElement("article");
      card.className="np-readiness-result-card";
      const scalePosition=dimensionScalePosition(index);
      const counts=statementCounts(index);
      card.innerHTML="<h2>"+dimension.title+"</h2>"+
        "<div class='np-readiness-scale'><span class='np-readiness-scale-line'></span><span class='np-readiness-scale-marker "+classification.className+"' style='left:"+scalePosition+"%'></span></div>"+
        "<div class='np-readiness-scale-labels'><span>Priority</span><span>Developing</span><span>Established</span></div>"+
        "<div class='np-readiness-answer-counts'>"+counts.filter(count=>count[1]>0).map(count=>"<span>"+count[0]+": "+count[1]+" of 4</span>").join("")+"</div>"+
        "<p class='"+classification.className+" np-readiness-status'>"+classification.label+" · "+score+"%</p>"+
        (uncertain?uncertainStatementList(index):"")+
        "<p><strong>Why it matters:</strong> "+dimension.why+"</p>"+
        "<p><strong>Next action:</strong> "+dimension.action+"</p>";
      grid.appendChild(card);
    });
  }

  document.getElementById("readiness-copy").addEventListener("click",async()=>{
    const lines=["Data Therapy AI Readiness Review"];
    const scored=dimensions.map((dimension,index)=>({dimension,index,score:dimensionScore(index),classification:classify(index)})).sort((a,b)=>a.score-b.score);
    const totalScore=Math.round(scored.reduce((sum,item)=>sum+item.score,0)/scored.length);
    lines.push("Overall readiness: "+totalScore+"%");
    lines.push("Top priorities:");
    scored.slice(0,3).forEach((item,index)=>{
      lines.push((index+1)+". "+item.dimension.title+" — "+item.dimension.action);
    });
    lines.push("30-day plan:");
    lines.push("Days 1-7: Name the owner and clarify the business decision.");
    lines.push("Days 8-21: Document authoritative definitions, sources and exceptions.");
    lines.push("Days 22-30: Test one priority use case and measure its business value.");
    dimensions.forEach((dimension,index)=>{
      const counts=statementCounts(index).map(count=>count[0]+" "+count[1]+"/4").join(", ");
      lines.push(dimension.title+": "+classify(index).label+" ("+counts+")");
      const start=index*4;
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
