/* Field Guide — track-1/module-1.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(1);
  FG.hotspots("#journey","#hsnote",[
    {t:"Leaving your device",p:"The prompt travels to the app's vendor. Is this a company-managed account, or a personal one? If personal, the company has no visibility and no contract covering the data."},
    {t:"Inside the app, before the model",p:"The app may log the prompt, add documents to it (RAG), or route it to one of several models. Logs are often kept longer than customers expect."},
    {t:"At the model",p:"The model processes the prompt and returns an answer. The key questions: is the prompt retained? for how long? is it ever used for training? Vendors answer these very differently — and the enterprise tier often answers differently from the free one."},
    {t:"On the way back",p:"The answer comes back, and a record of the exchange stays behind: chat history, the assistant's “memory” of earlier conversations, and on enterprise accounts an admin view of who asked what. Good for oversight — and a place where data sits after the conversation is over. Module 8 shows how an attacker can plant something there that fires on every later run."}
  ]);
  FG.flipCards("#cards",[
    {n:"LLM",g:"sparkle",s:"large language model",b:"A system that has read an enormous amount of text and learned to predict what comes next — so well it can write, summarize, answer, and reason.",say:"“It's a very good next-word predictor, and at this scale that turns out to be enough to reason.”"},
    {n:"Training",g:"book",s:"when the model learns",b:"Happens once, at the vendor, on the vendor's data. Almost no customer trains a model; they use one somebody else trained.",say:"“Most teams aren't training anything — they're using a model.”"},
    {n:"Inference",g:"bolt",s:"when the model runs",b:"Every prompt, every answer, every agent action. This is when the customer's data enters the room.",say:"“The question is what goes in at the moment of use.”"},
    {n:"Hallucination",g:"cloudq",s:"confident and wrong",b:"The most plausible next words aren't always true, and the model can't check on its own. Matters most when the answer becomes an action.",say:"“It's a plausibility problem, not a lying problem — and grounding fixes most of it.”"},
    {n:"Token",g:"chip",s:"the unit a model reads in",b:"Roughly a word or part of a word. What vendors price by, and what “too long for the model” refers to.",say:"“Tokens are just how the model counts text.”"},
    {n:"Context window",g:"window",s:"what it can hold at once",b:"The prompt, any documents handed over, and the conversation so far. Everything in the window is data the model is looking at right now.",say:"“Whatever's in the window is in the room.”"}
  ]);
  FG.quiz(".quiz","Right. “Just using it” is inference — the data is in the prompt. The vendor's retention and training policy is the real question.","Not quite. Using a model is inference, and the prompt carries their data. What happens to it afterward is the question worth asking.");

});
