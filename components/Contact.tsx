import React, { useState } from 'react'
import { useForm, ValidationError } from '@formspree/react'

const domains = [
  {
    title: 'Possessions and Comfort',
    description: 'What you actually hold onto, not what you say you hold loosely.',
    prompts: [
      'Your house burns down tonight and everything in it is gone, but your family is safe. Twenty-four hours later, what is actually running through your mind?',
      'You are asked to give away the one possession you would miss the most. What is your honest internal reaction in the first five seconds?',
      'A financial setback cuts your income by a third for the next year, with no clear end date. What changes first: your trust or your spending?',
      'Name something you own that you would genuinely struggle to give away if someone in real need asked you for it.',
    ],
    check: 'I rate my attachment to comfort as low. Name the last time you freely chose discomfort—fasting, cold, an inconvenience, or a hard conversation—when an easy way out was available.',
  },
  {
    title: 'Reputation and Approval',
    description: 'What you protect when no one is watching, and what you protect when they are.',
    prompts: [
      'You make a decision you believe is right, and it costs you the respect of people whose opinion matters to you. Do you hold the line?',
      'Someone publicly credits your work to another person by mistake. What is your first internal reaction, before you decide how to act?',
      'You could take a quieter, more faithful path or a more visible, more admired one. Both are morally fine. Which pulls at you harder?',
      'Recall the last time you changed what you said or did specifically because of how it would look to someone whose opinion you value.',
    ],
    check: 'I do not care what people think of me. Describe your honest reaction the last time you were corrected or criticized in front of others.',
  },
  {
    title: 'Control and Outcomes',
    description: 'What happens in you when the plan is no longer yours to run.',
    prompts: [
      "A plan you built carefully collapses because of someone else's failure. Is your first internal move toward blame, taking back control, or surrender?",
      'You receive news of a serious, uncertain diagnosis for someone you love. In the first hour, does your mind move toward fixing it or toward God?',
      'You are told to step back from a project you built and hand it to someone less capable. What is your honest reaction?',
      'Name one area of your life in which you cannot tolerate someone else doing worse than you would.',
    ],
    check: "I trust God's plan over my own. Name one real decision from the last month where you actually let go of the outcome, not just said you did.",
  },
  {
    title: 'Time and Attention',
    description: 'This domain is measured by fact more than by scenario. Answer plainly.',
    prompts: [
      'What got your first hour of attention this morning, before anything else competed for it?',
      'Where did your money go last month, ranked from largest to smallest category?',
      'What did your last hour of free time this week actually go toward?',
      'Compare those answers to what you would say your top priority is. Do they match?',
    ],
    check: 'Christ is the center of my life. Hold that claim next to your honest answers above without softening either one.',
  },
  {
    title: 'Response to Loss and Correction',
    description: 'Detachment is proven by what happens when something is taken, not by what is said in comfort.',
    prompts: [
      'Someone you trust tells you a hard, accurate truth about a flaw you did not see. What happens in your body and mind in the first ten seconds?',
      'You lose something you worked years to build, through no fault of your own. What is your prayer that night, if you pray at all?',
      'A younger man in your life surpasses you at something you take pride in. What is your first honest feeling?',
      'Name the last correction you received and actually thanked the person for, not just tolerated.',
    ],
    check: 'I am humble and teachable. Could you answer the item above without straining to invent an example?',
  },
  {
    title: 'Prayer as Relationship, Not Obligation',
    description: 'Whether prayer is where you meet God, or a box you check.',
    prompts: [
      'If prayer disappeared from your life for a week with zero consequence from anyone watching, would you still do it?',
      'You are exhausted and behind on everything. Prayer is the first thing to get cut. In that moment, do you feel relief or loss?',
      'Describe the last time prayer felt hard, boring, or dry. What did you do?',
      'Describe your most recent prayer—not the fact that you prayed, but what was actually said or felt in it.',
    ],
    check: "My faith is the center of my life. Compare that claim to whether this week's prayer was genuine relationship or a checkbox.",
  },
]

const Contact: React.FC = () => {
  const [formState, handleFormSubmit] = useForm('mqpzdloz')
  const [step, setStep] = useState(0)
  const [scores, setScores] = useState<number[][]>(() => domains.map(() => [0, 0, 0, 0]))
  const [gaps, setGaps] = useState<string[]>(() => domains.map(() => ''))
  const [finished, setFinished] = useState(false)
  const [shareResults, setShareResults] = useState(false)
  const currentComplete = scores[step].every(Boolean) && gaps[step].trim().length > 0
  const domainScores = scores.map((values) => values.reduce((sum, value) => sum + value, 0))

  const next = () => {
    if (!currentComplete) return
    if (step === domains.length - 1) setFinished(true)
    else setStep((value) => value + 1)
  }

  const domain = domains[step]

  return (
    <section id="contact" className="py-28 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-exodus text-sm font-bold uppercase tracking-[0.35em] mb-5">The Detachment and Discernment Inventory</p>
        <h2 className="text-4xl md:text-6xl text-arsenal font-serif font-bold mb-6">Start with an honest mirror.</h2>
        <div className="max-w-3xl text-lg text-slate-600 leading-relaxed space-y-4 mb-10">
          <p>This is not a test you pass. It is a private self-reflection tool on detachment from worldly desire and a life centered on Christ.</p>
          <p>Answer with your first honest instinct. A 1 represents the response most attached to the world; a 5 represents the response most surrendered to Christ. The real diagnostic is not the total—it is the gap between how you rate yourself and what your behavior shows.</p>
        </div>

        {!finished ? (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-10">
            <div className="flex items-center justify-between gap-4 mb-8">
              <p className="text-brandBlue text-xs font-bold uppercase tracking-[0.25em]">Domain {step + 1} of {domains.length}</p>
              <div className="w-40 h-2 rounded-full bg-slate-200" aria-label={`${step + 1} of ${domains.length} domains`}><div className="h-full rounded-full bg-exodus transition-all" style={{ width: `${((step + 1) / domains.length) * 100}%` }} /></div>
            </div>
            <h3 className="text-3xl md:text-4xl font-serif text-arsenal font-bold mb-2">{domain.title}</h3>
            <p className="text-slate-500 mb-9">{domain.description}</p>
            <div className="space-y-9">
              {domain.prompts.map((prompt, promptIndex) => (
                <fieldset key={prompt}>
                  <legend className="font-medium text-slate-800 leading-relaxed mb-4">{promptIndex === 3 ? 'Behavioral: ' : `Scenario ${promptIndex + 1}: `}{prompt}</legend>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs text-slate-500 w-full sm:w-auto sm:mr-2">Attached</span>
                    {[1, 2, 3, 4, 5].map((value) => (
                      <label key={value} className={`cursor-pointer w-12 h-12 rounded-full border flex items-center justify-center font-bold transition-colors ${scores[step][promptIndex] === value ? 'bg-exodus border-exodus text-white' : 'border-slate-300 text-slate-600 hover:border-exodus'}`}>
                        <input className="sr-only" type="radio" name={`domain-${step}-prompt-${promptIndex}`} checked={scores[step][promptIndex] === value} onChange={() => setScores((current) => current.map((row, rowIndex) => rowIndex === step ? row.map((score, index) => index === promptIndex ? value : score) : row))} />
                        {value}
                      </label>
                    ))}
                    <span className="text-xs text-slate-500">Surrendered</span>
                  </div>
                </fieldset>
              ))}
              <label className="block pt-7 border-t border-slate-200 font-medium text-slate-800">
                <span className="block text-brandBlue text-xs font-bold uppercase tracking-[0.2em] mb-2">Self-awareness check</span>
                {domain.check}
                <span className="block text-sm text-slate-500 mt-3 mb-2">Where is the gap between your self-rating and your honest behavioral answer?</span>
                <textarea value={gaps[step]} onChange={(event) => setGaps((current) => current.map((gap, index) => index === step ? event.target.value : gap))} rows={4} className="w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" />
              </label>
            </div>
            <div className="mt-10 flex flex-wrap gap-4 justify-between">
              <button type="button" disabled={step === 0} onClick={() => setStep((value) => value - 1)} className="px-6 py-3 rounded-full font-bold text-slate-600 disabled:opacity-30">Previous</button>
              <button type="button" disabled={!currentComplete} onClick={next} className="bg-exodus text-white px-8 py-3 rounded-full font-bold disabled:opacity-40">{step === domains.length - 1 ? 'Read My Results' : 'Next Domain'}</button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-arsenal text-white rounded-3xl p-6 md:p-10">
              <p className="text-brandBlue text-xs font-bold uppercase tracking-[0.25em] mb-3">Reading your results</p>
              <h3 className="text-3xl font-serif font-bold mb-5">Look for the gap, not a passing score.</h3>
              <p className="text-slate-300 leading-relaxed mb-7">Which domain showed the largest gap between how you rated yourself and what your actual behavior revealed? Which did you answer defensively or rush through? Resistance to a question is often itself an answer.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {domains.map((item, index) => <div key={item.title} className="rounded-xl bg-white/5 border border-white/10 p-4"><p className="text-sm text-slate-300">{item.title}</p><p className="text-2xl font-serif mt-1">{domainScores[index]} <span className="text-sm text-slate-400">/ 20</span></p></div>)}
              </div>
              <p className="text-slate-300 leading-relaxed mt-7">Bring what you find into prayer. Ask what one small, concrete act of detachment would look like this week in the domain with the largest gap. Start there—not everywhere at once.</p>
              <p className="text-xs text-slate-400 mt-6">Rooted in the evangelical counsels of poverty, chastity, and obedience, and in the Ignatian practice of the examen.</p>
            </div>

            <form onSubmit={handleFormSubmit} className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-10">
              <h3 className="text-3xl font-serif text-arsenal font-bold mb-3">Request a conversation</h3>
              <p className="text-slate-600 mb-8">Your written reflections stay in this browser and are never submitted. You control whether the six domain scores are shared.</p>
              <input type="hidden" name="_subject" value="New qualified inquiry from Aware Man" />
              <input type="hidden" name="inventoryShared" value={shareResults ? 'Yes—domain scores included' : 'No—inventory remained private'} />
              <input type="hidden" name="domainScores" disabled={!shareResults} value={domains.map((item, index) => `${item.title}: ${domainScores[index]} of 20`).join('; ')} />
              {formState.succeeded ? (
                <div role="status" className="rounded-2xl bg-green-50 border border-green-200 p-6 text-green-800">
                  <p className="text-xl font-serif font-bold mb-2">Thank you.</p>
                  <p>Your request has been sent to BJ. He now has the context needed to consider a useful next step.</p>
                </div>
              ) : <>
              <div className="grid md:grid-cols-2 gap-6">
                <label className="text-sm font-bold text-slate-700">Name<input name="name" required autoComplete="name" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" /><ValidationError field="name" errors={formState.errors} /></label>
                <label className="text-sm font-bold text-slate-700">Organization or apostolate<input name="organization" required className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" /></label>
                <label className="text-sm font-bold text-slate-700">Email<input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" /><ValidationError field="email" errors={formState.errors} /></label>
                <label className="text-sm font-bold text-slate-700">Phone<input name="phone" type="tel" required autoComplete="tel" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" /></label>
                <label className="text-sm font-bold text-slate-700">How can BJ help?<select name="interest" required defaultValue="" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal bg-white"><option value="" disabled>Select one</option><option>Speak at an event</option><option>1:1 leadership coaching</option><option>Develop leaders and teams</option><option>Rebuild or reinvigorate culture</option></select></label>
                <label className="text-sm font-bold text-slate-700">Where is your largest gap?<select name="focusDomain" required defaultValue="" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal bg-white"><option value="" disabled>Select one</option>{domains.map((item) => <option key={item.title}>{item.title}</option>)}</select></label>
              </div>
              <label className="block mt-6 text-sm font-bold text-slate-700">What challenge are you trying to solve?<textarea name="challenge" required rows={4} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" /></label>
              <label className="flex items-start gap-3 mt-6 text-sm text-slate-600"><input type="checkbox" checked={shareResults} onChange={(event) => setShareResults(event.target.checked)} className="mt-1" /><span>Include my six domain scores with this request. My written reflections will remain private.</span></label>
              <ValidationError errors={formState.errors} />
              <button disabled={formState.submitting} className="mt-8 bg-exodus hover:bg-arsenal disabled:opacity-60 text-white px-9 py-4 rounded-full font-bold transition-colors">{formState.submitting ? 'Sending…' : 'Request a Conversation'}</button>
              </>}
            </form>
          </div>
        )}
      </div>
    </section>
  )
}

export default Contact
