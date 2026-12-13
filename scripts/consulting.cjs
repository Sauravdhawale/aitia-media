const questions = [
  {
    question:'Why have sales slowed down?',
    heading:'Find where deals stall.',
    steps:['Compare the number of enquiries, meetings and proposals over the same period.','Review a few lost deals with the person who handled them.','Test one change, such as a faster follow-up, and track how many prospects book a meeting.'],
    link:'sales-process-review',action:'Explore the sales review'
  },
  {
    question:'Who should we sell to first?',
    heading:'Choose a first market.',
    steps:['Group your recent customers by industry, need and order size.','Compare the effort it took to win each group with the value of those sales.','Test your offer with one group before spending on a wider launch.'],
    link:'market-research',action:'Explore market research'
  },
  {
    question:'How do we launch a new service?',
    heading:'Give buyers a reason to act.',
    steps:['Describe the problem in the words your customers use.','Choose one offer, one audience and a way for interested buyers to respond.','Run a small launch and review objections with sales before scaling up.'],
    link:'go-to-market-planning',action:'Explore launch planning'
  },
  {
    question:'Why isn’t our website bringing in leads?',
    heading:'Follow the path to enquiry.',
    steps:['Check how visitors find the site and which pages they see first.','Try requesting a quote on a phone and note any delays or confusing steps.','Test a clearer offer or a shorter form and compare qualified enquiries.'],
    link:'web-development',action:'Explore website development'
  }
];
function guide(arrow){
  return `<section class="home-block decision-guide" id="start" aria-labelledby="decision-title">
    <div><span class="field-label">Common challenges</span><h2 id="decision-title">What’s holding <em>you back?</em></h2>
      <div class="decisions">${questions.map((q,i)=>`<a href="#answer-${i}" id="prompt-${i}">${q.question}<span aria-hidden="true">${arrow}</span></a>`).join('')}</div>
    </div>
    <div class="answer-stack">${questions.map((q,i)=>`<article id="answer-${i}" class="answer">
      <span class="kicker">Action plan &nbsp; / &nbsp; 0${i+1}</span>
      <h3>${q.heading}</h3><ol>${q.steps.map(text=>`<li>${text}</li>`).join('')}</ol>
      <a class="text-link" href="${q.link}.html">${q.action} <span aria-hidden="true">→</span></a>
    </article>`).join('')}</div>
  </section>`;
}
function example(){
  return `<section class="section inset decision-guide" id="sample-plan" aria-labelledby="sample-title">
    <div><span class="kicker">Example consulting project</span><h2 id="sample-title">Should we enter a new market?</h2>
      <p class="explanation">Imagine a software company deciding between healthcare and manufacturing. Its sales team has time to pursue one industry this quarter. What would help them choose?</p>
      <p class="explanation">We would compare recent conversations in each sector, check the buying requirements and design a small test with the stronger prospect.</p>
      <a href="market-research.html" class="text-link">See what market research includes</a>
    </div>
    <div class="answer sample-plan"><span class="kicker">Illustrative action plan</span><h3>Testing a new market</h3>
      <dl>${[
        ['Decision','Which industry gets the next campaign?'],
        ['Evidence','Sales cycle, buyer need and cost to serve'],
        ['First test','Offer a demo to a small set of target accounts'],
        ['Owner','Sales lead, supported by marketing'],
        ['Review','Compare qualified meetings and objections before increasing spend']
      ].map(([key,value])=>`<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>
    </div>
  </section>`;
}
module.exports={guide,example};
