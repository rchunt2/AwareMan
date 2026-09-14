import React, {useMemo, useRef, useState} from 'react'
import {useForm, ValidationError} from '@formspree/react'

const legacyDomains = [
  {title:'Possessions and Comfort',sub:'What you actually hold onto, not what you say you hold loosely.',statements:['If I lost every possession I own tomorrow and only my family was safe, my peace would stay intact within a day.','If someone in genuine need asked me for the possession I value most, I would give it without hesitation or negotiation.','If my income were cut by a third for the next year with no end in sight, my trust in God would not shrink to match it.'],recall:'Name something you own that you would genuinely struggle to give away if someone in real need asked you for it.',action:"Give away one item you would hesitate to part with this week, without telling anyone."},
  {title:'Reputation and Approval',sub:'What you protect when no one is watching, and what you protect when they are.',statements:['When a right decision costs me the respect of people I care about, I hold the line without needing to explain myself.','When someone else is wrongly credited for my work, it does not disturb my peace.','Between a quieter, more faithful path and a more visible, more admired one, the quieter path genuinely does not cost me anything.'],recall:'Recall the last time you changed what you said or did specifically because of how it would look to someone whose opinion you value.',action:'Choose one faithful action this week that no one else will see or praise.'},
  {title:'Control and Outcomes',sub:'What happens in you when the plan is no longer yours to run.',statements:["When a plan I built carefully collapses because of someone else's failure, my first move is toward surrender, not blame or control.",'When I receive frightening or uncertain news about someone I love, my mind goes to God before it goes to fixing the problem.','When I am told to step back from something I built and hand it to someone less capable, I can do it without resentment.'],recall:'Name one area of your life you cannot tolerate someone else doing worse than you would.',action:'Entrust one meaningful task to someone else this week and resist correcting how they complete it.'},
  {title:'Time and Attention',sub:'Measured by fact more than by statement.',statements:['The first hour of my day consistently goes to God before it goes to anything else competing for my attention.',"If I ranked last month's spending by category, the pattern would clearly reflect Christ as my first priority.",'My free time this past week was spent in ways that build toward eternity, not just ways that relieve stress or pass time.'],recall:'Name what actually got your first hour today, where your money went last month ranked by amount, and what your last hour of free time went toward.',action:'Give the first fifteen minutes of three mornings this week to silent prayer before checking a screen.'},
  {title:'Response to Loss and Correction',sub:'Detachment is proven by what happens when something is taken, not by what is said in comfort.',statements:['When someone I trust tells me a hard, accurate truth about a flaw I did not see, my first ten seconds are gratitude, not defensiveness.','If I lost something I worked years to build, through no fault of my own, my honest prayer that night would be surrender, not bargaining or despair.','When someone younger surpasses me at something I take pride in, my first honest feeling is genuine joy for them, not envy.'],recall:'Name the last correction you received and actually thanked the person for, not just tolerated.',action:'Ask one trusted person for a hard truth this week, listen without defending, and thank them.'},
  {title:'Prayer as Relationship, Not Obligation',sub:'Whether prayer is where you meet God, or a box you check.',statements:['If prayer disappeared from my life for a week with no one noticing, I would still do it because I would miss the relationship, not the routine.','When I am exhausted and behind on everything, prayer is not the first thing I cut.','When prayer feels hard, boring, or dry, I stay in it rather than end it early or skip it.'],recall:'Describe your most recent prayer—not the fact that you prayed, but what was actually said or felt in it.',action:'Remain in prayer for ten minutes on one difficult day this week without measuring whether it feels productive.'},
]

const evidenceStatements = [
  ['In the last 30 days, I gave away, lent, or sold something I valued without complaint or regret.','In the last 7 days, I chose the less comfortable option when an easier one was available to me.','In the last 30 days, an unexpected expense or financial loss did not change my mood or behavior for more than a day.'],
  ["In the last 30 days, I said or did the right thing knowing it would cost me someone's approval, and I did it anyway.",'In the last 30 days, someone else got credit for something I did, and I let it go without correcting the record.','In the last 7 days, I made a choice that was less impressive or visible when a more admired option was available to me.'],
  ['In the last 30 days, a plan I built failed because of someone else, and I did not try to regain control or assign blame.','In the last 30 days, I handed responsibility for something important to someone less capable than me without hovering or redoing their work.','In the last 7 days, I faced real uncertainty about an outcome I care about and did not lose sleep or peace over it.'],
  ['This morning, God had my attention—prayer, scripture, or silence—before anything else did.','Looking honestly at last month’s spending, my top category reflects what I say matters most to me.','My actual free time this past week—not my intention for it—was spent in ways that build toward eternity.'],
  ['In the last 30 days, someone corrected me and I thanked them for it in that same conversation.','In the last 30 days, I lost something I had worked hard for, and my response was surrender rather than bargaining or despair.','In the last 30 days, someone younger or less experienced outperformed me, and my first response was genuine joy, not envy.'],
  ['This past week, I prayed on a day when nothing required it and no one would have known if I had skipped it.','This past week, when I was exhausted or behind, prayer was not the first thing I cut.','This past week, when prayer felt dry or difficult, I stayed in it rather than ending it early.'],
]

const domains = legacyDomains.map((domain,index) => ({...domain,evidence:evidenceStatements[index]}))

const scaleLabels = ['Strongly disagree','Mostly disagree','Mixed','Mostly agree','Strongly agree']

type InsightResult = {
  domains: {focus_pair:number; pattern:string; feedback:string; reflection_question:string}[]
  overall_summary: string
  strength: string
  growth_edge: string
  habits: {domain:string; pair_number:number; action:string; success_measure:string}[]
}

type ReflectionTarget = {domainIndex:number; pairNumber:number; theme:string; selfRating:number; behaviorRating:number}

const Contact: React.FC = () => {
  const [ratings,setRatings] = useState<number[][]>(() => domains.map(() => [0,0,0]))
  const [evidenceRatings,setEvidenceRatings] = useState<number[][]>(() => domains.map(() => [0,0,0]))
  const [showResults,setShowResults] = useState(false)
  const [error,setError] = useState('')
  const [copied,setCopied] = useState(false)
  const [shareResults,setShareResults] = useState(false)
  const [consent,setConsent] = useState(false)
  const [loadingInsights,setLoadingInsights] = useState(false)
  const [insights,setInsights] = useState<InsightResult | null>(null)
  const [reflectionTargets,setReflectionTargets] = useState<ReflectionTarget[]>([])
  const [reflections,setReflections] = useState<Record<string,string>>({})
  const [formState,handleFormSubmit] = useForm('mqpzdloz')
  const resultsRef = useRef<HTMLDivElement>(null)
  const reflectionsRef = useRef<HTMLDivElement>(null)
  const averages = useMemo(() => ratings.map((values) => values.reduce((sum,value) => sum + value,0) / 3),[ratings])
  const behaviorAverages = useMemo(() => evidenceRatings.map((values) => values.reduce((sum,value) => sum + value,0) / 3),[evidenceRatings])
  const complete = ratings.every((values) => values.every(Boolean)) && evidenceRatings.every((values) => values.every(Boolean))
  const scoreSummary = domains.map((domain,index) => `${domain.title}: self ${averages[index].toFixed(1)}, recent behavior ${behaviorAverages[index].toFixed(1)}`).join('; ')

  const chooseReflectionTargets = () => {
    const ranked = domains.flatMap((domain,domainIndex) => domain.statements.map((_,statementIndex) => {
      const selfRating=ratings[domainIndex][statementIndex]; const behaviorRating=evidenceRatings[domainIndex][statementIndex]
      return {domainIndex,pairNumber:statementIndex+1,theme:domain.evidence[statementIndex],selfRating,behaviorRating,priority:Math.abs(selfRating-behaviorRating)*10+(5-behaviorRating)}
    })).sort((a,b) => b.priority-a.priority)
    const first=ranked[0]; const second=ranked.find((target) => target.domainIndex !== first.domainIndex) || ranked[1]
    return [first,second].map(({priority:_,...target}) => target)
  }

  const continueToReflections = () => {
    if (!complete) return setError('Please rate every statement in both groups before continuing.')
    setError(''); setReflectionTargets(chooseReflectionTargets()); setReflections({})
    window.setTimeout(() => reflectionsRef.current?.scrollIntoView({behavior:'smooth',block:'start'}),0)
  }

  const revealResults = async () => {
    if (!complete || reflectionTargets.length !== 2) return setError('Please complete the ratings before continuing.')
    if (reflectionTargets.some((target) => (reflections[`${target.domainIndex}-${target.pairNumber}`] || '').trim().length < 10)) return setError('Please give a brief, concrete response to both reflection questions.')
    if (!consent) return setError('Please confirm that you understand your answers will be sent securely to Claude for this analysis.')
    setError(''); setLoadingInsights(true)
    try {
      const response = await fetch('/api/discernment.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({domains:domains.map((domain,index) => ({title:domain.title,selfRatings:ratings[index],behaviorRatings:evidenceRatings[index]})),reflections:reflectionTargets.map((target) => ({domainIndex:target.domainIndex,pairNumber:target.pairNumber,answer:reflections[`${target.domainIndex}-${target.pairNumber}`]}))})})
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Insight service unavailable')
      setInsights(result); setShowResults(true)
      window.setTimeout(() => resultsRef.current?.scrollIntoView({behavior:'smooth',block:'start'}),0)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'The insight service is temporarily unavailable. Please try again.')
    } finally { setLoadingInsights(false) }
  }

  const copyResults = async () => {
    if (!insights) return
    const text = ['THE DETACHMENT AND DISCERNMENT INVENTORY — RESULTS','',`Overall read: ${insights.overall_summary}`,`Strength: ${insights.strength}`,`Growth edge: ${insights.growth_edge}`,'',...domains.flatMap((domain,index) => [`Domain ${index+1}: ${domain.title}`,`Self: ${averages[index].toFixed(1)} | Recent behavior: ${behaviorAverages[index].toFixed(1)}`,insights.domains[index]?.feedback || '',`Consider: ${insights.domains[index]?.reflection_question || ''}`,'']),"THIS WEEK'S DECISIVE ACTIONS",...insights.habits.map((habit) => `[ ] (${habit.domain}) ${habit.action} Measure: ${habit.success_measure}`)].join('\n')
    await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false),2500)
  }

  return <section id="inventory" className="scroll-mt-20 bg-[#f1ece1] py-24 text-[#262320]">
    <div className="mx-auto max-w-4xl px-6">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#a6763b]">Private self-reflection</p>
      <h2 className="font-serif text-4xl font-bold text-[#14243f] md:text-6xl">The Detachment and Discernment Inventory</h2>
      <p className="mt-3 max-w-3xl font-serif text-lg italic text-[#6b655a]">A private self-reflection tool on detachment from worldly desire and a life centered on Christ.</p>
      <div className="my-10 border-l-4 border-[#a6763b] bg-[#e8e1d2] p-6 text-sm leading-relaxed">
        <p><strong className="text-[#14243f]">How this works.</strong> In each domain, rate both how you see yourself and what your recent behavior actually shows. The site will then ask two short follow-up questions about the most revealing differences.</p>
        <p className="mt-3 font-medium">After you consent, your ratings and two written responses are sent securely to Claude to generate private insights. They are not sent to BJ or Formspree unless you later choose to share the numerical summary.</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#6b655a]">{scaleLabels.map((label,index) => <span key={label}>{index+1} = {label}</span>)}</div>
      </div>
      <div className="space-y-14">{domains.map((domain,domainIndex) => <section key={domain.title} className="border-t border-[#cbc2ac] pt-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a6763b]">Domain {domainIndex+1}</p><h3 className="mt-1 font-serif text-2xl font-bold text-[#14243f]">{domain.title}</h3><p className="mt-1 text-sm italic text-[#6b655a]">{domain.sub}</p>
        <div className="mt-7 space-y-9">{(['self','behavior'] as const).map((group) => <div key={group}><p className={`mb-5 text-xs font-bold uppercase tracking-[0.18em] ${group === 'self' ? 'text-[#a6763b]' : 'text-[#1f3864]'}`}>{group === 'self' ? 'How I see myself' : 'What my recent behavior actually shows'}</p><div className="space-y-7">{(group === 'self' ? domain.statements : domain.evidence).map((statement,statementIndex) => {const values=group === 'self' ? ratings : evidenceRatings; const setter=group === 'self' ? setRatings : setEvidenceRatings; return <fieldset key={statement}><legend className="mb-3 text-sm leading-relaxed md:text-base">{statement}</legend><div className="grid grid-cols-5 gap-2">{[1,2,3,4,5].map((value) => <label key={value} title={scaleLabels[value-1]} className={`rounded-md border px-2 py-3 text-center text-sm transition-colors ${reflectionTargets.length ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'} ${values[domainIndex][statementIndex] === value ? 'border-[#1f3864] bg-[#1f3864] font-bold text-white' : 'border-[#cbc2ac] bg-white text-[#6b655a] hover:border-[#c99a5b]'}`}><input type="radio" disabled={reflectionTargets.length > 0} className="sr-only" name={`domain-${domainIndex}-${group}-${statementIndex}`} checked={values[domainIndex][statementIndex] === value} onChange={() => setter((current) => current.map((row,rowIndex) => rowIndex === domainIndex ? row.map((rating,index) => index === statementIndex ? value : rating) : row))} />{value}<span className="sr-only"> — {scaleLabels[value-1]}</span></label>)}</div></fieldset>})}</div></div>)}
        </div></section>)}</div>
      {reflectionTargets.length === 0 ? <div className="my-12 text-center"><button type="button" onClick={continueToReflections} className="rounded-md bg-[#1f3864] px-9 py-4 font-bold text-white transition-colors hover:bg-[#14243f]">Continue to Two Reflections</button>{error && <p role="alert" className="mt-4 text-sm font-medium text-red-800">{error}</p>}</div> : <div ref={reflectionsRef} className="my-12 scroll-mt-24 rounded-xl border border-[#cbc2ac] bg-white p-6 shadow-sm md:p-9"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a6763b]">Two focused reflections</p><h3 className="mt-2 font-serif text-3xl font-bold text-[#14243f]">Put the ratings into context</h3><p className="mt-2 max-w-2xl text-sm text-[#6b655a]">Briefly describe what actually happened. Specific situations produce more useful insights than polished explanations.</p></div><button type="button" onClick={() => {setReflectionTargets([]); setReflections({}); setConsent(false); setError('')}} className="text-sm font-bold text-[#1f3864] underline underline-offset-4">Edit my ratings</button></div><div className="mt-8 space-y-8">{reflectionTargets.map((target,index) => {const key=`${target.domainIndex}-${target.pairNumber}`; return <label key={key} className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#a6763b]">Reflection {index+1} · {domains[target.domainIndex].title}</span><span className="mt-2 block font-semibold leading-relaxed text-[#14243f]">Think of the most recent time this was tested: {target.theme}</span><span className="mt-1 block text-sm text-[#6b655a]">What happened, what did you do, and what made that response difficult or natural?</span><textarea value={reflections[key] || ''} onChange={(event) => setReflections((current) => ({...current,[key]:event.target.value}))} maxLength={1200} rows={4} placeholder="Describe one recent, concrete situation…" className="mt-3 w-full resize-y rounded-md border border-[#cbc2ac] bg-[#faf8f3] px-4 py-3 outline-none focus:border-[#a6763b] focus:ring-2 focus:ring-[#a6763b]/30" /></label>})}</div><div className="mt-9 border-t border-[#e8e1d2] pt-7 text-center"><label className="mx-auto mb-5 flex max-w-2xl items-start justify-center gap-3 text-left text-sm text-[#6b655a]"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1" /><span>I understand that my ratings and these two responses will be sent securely to Anthropic&rsquo;s Claude API to generate my private insights.</span></label><button type="button" disabled={loadingInsights} onClick={revealResults} className="rounded-md bg-[#1f3864] px-9 py-4 font-bold text-white transition-colors hover:bg-[#14243f] disabled:opacity-60">{loadingInsights ? 'Reading Your Answers…' : 'Generate My Insights'}</button>{error && <p role="alert" className="mt-4 text-sm font-medium text-red-800">{error}</p>}</div></div>}
      {showResults && insights && <div ref={resultsRef} className="scroll-mt-24 border-t-2 border-[#1f3864] pt-10">
        <h3 className="font-serif text-4xl font-bold text-[#14243f]">Your Results</h3>
        <div className="my-7 rounded-md bg-[#e8e1d2] p-6 leading-relaxed"><strong>Overall read:</strong> {insights.overall_summary}<div className="mt-4 grid gap-3 md:grid-cols-2"><p><strong>Grounded strength:</strong> {insights.strength}</p><p><strong>Primary growth edge:</strong> {insights.growth_edge}</p></div></div>
        <div className="space-y-6">{domains.map((domain,index) => {const selfPercentage=((averages[index]-1)/4)*100; const evidence=insights.domains[index]; const evidencePercentage=((behaviorAverages[index]-1)/4)*100; return <div key={domain.title} className="border-b border-[#cbc2ac] pb-6"><div className="flex flex-wrap items-end justify-between gap-4"><h4 className="font-serif text-lg font-bold text-[#14243f]">Domain {index+1}: {domain.title}</h4><span className="text-sm font-bold text-[#1f3864]">Self {averages[index].toFixed(1)} · Behavior {behaviorAverages[index].toFixed(1)}</span></div><p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#a6763b]">{evidence?.pattern} · Pair {evidence?.focus_pair}</p><div className="relative mt-5 h-2 rounded-full bg-[#cbc2ac]"><span className="absolute -top-2 h-6 w-6 -translate-x-1/2 rounded-full bg-[#a6763b] text-center text-xs font-bold leading-6 text-white" style={{left:`${selfPercentage}%`}} title="Self-rating">S</span><span className="absolute -top-2 h-6 w-6 -translate-x-1/2 rounded-full bg-[#1f3864] text-center text-xs font-bold leading-6 text-white" style={{left:`${evidencePercentage}%`}} title="Recent-behavior rating">B</span></div><p className="mt-5 text-sm leading-relaxed text-[#262320]">{evidence?.feedback}</p><p className="mt-3 text-sm italic text-[#6b655a]"><strong>Consider:</strong> {evidence?.reflection_question}</p></div>})}</div>
        <div className="my-9 rounded-md bg-[#1f3864] p-7 text-white"><h4 className="font-serif text-xl font-bold">This Week&rsquo;s Decisive Actions</h4><p className="mt-1 text-sm italic text-slate-300">Each action targets one specific discrepancy in your answers. Pick one to begin today.</p><div className="mt-5 space-y-4">{insights.habits.map((habit) => <label key={`${habit.domain}-${habit.action}`} className="flex items-start gap-3 border-t border-white/15 pt-4"><input type="checkbox" className="mt-1 h-5 w-5 accent-[#c99a5b]" /><span><span className="block text-xs font-bold uppercase tracking-wider text-[#c99a5b]">{habit.domain} · Pair {habit.pair_number}</span>{habit.action}<span className="mt-1 block text-xs text-slate-300">Success looks like: {habit.success_measure}</span></span></label>)}</div></div>
        <div className="text-center"><button type="button" onClick={copyResults} className="rounded-md border border-[#1f3864] px-6 py-3 text-sm font-bold text-[#1f3864] hover:bg-[#e8e1d2]">Copy results as plain text</button>{copied && <p role="status" className="mt-2 text-sm text-[#1f3864]">Copied.</p>}</div>
        <div id="contact" className="scroll-mt-24 pt-16"><form onSubmit={handleFormSubmit} className="rounded-2xl bg-white p-6 shadow-xl md:p-10">
          <h3 className="font-serif text-3xl font-bold text-[#14243f]">Request a conversation</h3><p className="mb-8 mt-2 text-[#6b655a]">You control whether your numerical self-perception and recent-behavior averages are included with this Formspree request.</p>
          <input type="hidden" name="_subject" value="New qualified inquiry from Aware Man" /><input type="hidden" name="inventoryShared" value={shareResults ? 'Yes—domain averages and Claude summary included' : 'No—inventory remained private'} /><input type="hidden" name="domainScores" disabled={!shareResults} value={scoreSummary} /><input type="hidden" name="insightSummary" disabled={!shareResults} value={insights.overall_summary} />
          {formState.succeeded ? <div role="status" className="rounded-xl border border-green-200 bg-green-50 p-6 text-green-800"><p className="font-serif text-xl font-bold">Thank you.</p><p className="mt-1">Your request has been sent to BJ.</p></div> : <><div className="grid gap-6 md:grid-cols-2">
            <label className="text-sm font-bold text-slate-700">Name<input name="name" required autoComplete="name" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" /><ValidationError field="name" errors={formState.errors} /></label><label className="text-sm font-bold text-slate-700">Organization or apostolate<input name="organization" required className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" /></label><label className="text-sm font-bold text-slate-700">Email<input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" /><ValidationError field="email" errors={formState.errors} /></label><label className="text-sm font-bold text-slate-700">Phone<input name="phone" type="tel" required autoComplete="tel" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" /></label>
            <label className="text-sm font-bold text-slate-700">How can BJ help?<select name="interest" required defaultValue="" className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal"><option value="" disabled>Select one</option><option>Speak at an event</option><option>1:1 leadership coaching</option><option>Develop leaders and teams</option><option>Rebuild or reinvigorate culture</option></select></label><label className="text-sm font-bold text-slate-700">Where is your largest gap?<select name="focusDomain" required defaultValue="" className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal"><option value="" disabled>Select one</option>{domains.map((domain) => <option key={domain.title}>{domain.title}</option>)}</select></label>
          </div><label className="mt-6 block text-sm font-bold text-slate-700">What challenge are you trying to solve?<textarea name="challenge" required rows={4} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" /></label><label className="mt-6 flex items-start gap-3 text-sm text-slate-600"><input type="checkbox" checked={shareResults} onChange={(event) => setShareResults(event.target.checked)} className="mt-1" /><span>Include my self-perception and recent-behavior domain averages.</span></label><ValidationError errors={formState.errors} /><button disabled={formState.submitting} className="mt-8 rounded-full bg-exodus px-9 py-4 font-bold text-white transition-colors hover:bg-arsenal disabled:opacity-60">{formState.submitting ? 'Sending…' : 'Request a Conversation'}</button></>}
        </form></div>
      </div>}
    </div>
  </section>
}

export default Contact
