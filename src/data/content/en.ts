import type { ContentDict } from './types'

export const en: ContentDict = {
  chatgpt: {
    tagline: 'The generalist most people start with',
    description:
      'OpenAI\'s assistant handles writing, analysis, images and code in one thread. Paid tiers add deeper reasoning models, file uploads and a sandbox that runs Python over your own data.',
    strengths: [
      'Turning messy notes into a clean draft',
      'Running Python on an uploaded spreadsheet',
      'Trading reasoning depth against speed on demand',
    ],
    tips: [
      'Say who the reader is before you say what to write. Audience changes the output more than adjectives do.',
      'When the answer is close but wrong, quote the exact sentence you dislike instead of asking for a full rewrite.',
    ],
    prompt: {
      title: 'Rewrite a draft for one specific reader',
      role: 'You are an editor who has spent ten years cutting corporate writing down to what people actually read.',
      context:
        'Here is a draft written for [reader, for example a busy hiring manager]. It has to survive a 30 second skim. Keep every fact. Drop anything that only flatters the writer.\n\nDraft: [paste]',
      format: 'Return the revised draft first, then a short list of what you cut and why. No preamble.',
    },
  },
  claude: {
    tagline: 'Long documents and careful reasoning',
    description:
      'Anthropic\'s assistant reads very long inputs without losing the thread, which suits contracts, research papers and large codebases. Artifacts render code and documents in a side panel you keep iterating on.',
    strengths: [
      'Holding a 200 page document in one conversation',
      'Following multi step instructions without drifting',
      'Writing that reads like a person rather than a template',
    ],
    tips: [
      'Put the long document first and your question last. Instructions placed after the material get followed more closely.',
      'Separate sections with tags like <rules> and <draft>. It responds well to explicit structure.',
    ],
    prompt: {
      title: 'Audit a long document against your own checklist',
      role: 'You are a reviewer who reports what the document says, never what it probably meant.',
      context:
        '<rules>[paste your checklist]</rules>\n<document>[paste the document]</document>\n\nCheck the document against every rule. Where the document is silent, say it is silent rather than guessing.',
      format:
        'A table with three columns: rule, verdict as pass, fail or not covered, and the exact quoted line that decides it.',
    },
  },
  gemini: {
    tagline: 'Wired into Google Search and Workspace',
    description:
      'Google\'s assistant answers with live search results attached and reaches into Gmail, Docs and Drive once connected. A very large context window suits video, long PDFs and whole folders.',
    strengths: [
      'Answering with fresh search results attached',
      'Reading a video or a long PDF and pulling out what matters',
      'Drafting inside Docs and Gmail without switching tabs',
    ],
    tips: [
      'Ask it to name its sources and their dates. Freshness is the reason to use it, so make it prove the date.',
      'For Workspace tasks, name the file exactly as it appears in Drive. Vague references fetch the wrong document.',
    ],
    prompt: {
      title: 'Fact check a claim with dated sources',
      role: 'You are a research assistant who separates what is documented from what is merely repeated.',
      context:
        'Claim to check: [claim]. Search for primary sources published in the last 12 months. If sources disagree, show the disagreement instead of averaging it away.',
      format:
        'Verdict in one line, then a numbered list of sources with publisher, publication date and the single sentence that decides it.',
    },
  },
  deepseek: {
    tagline: 'Strong reasoning at a low price',
    description:
      'DeepSeek publishes open weight models that hold their own on maths and code while costing far less to run through the API. Reasoning mode shows its working before it commits to an answer.',
    strengths: [
      'Problems with a right answer that need visible steps',
      'High volume API work on a tight budget',
      'Running the open weights on your own hardware',
    ],
    tips: [
      'Turn reasoning mode on for anything with a correct answer, and off for open ended writing where it only slows you down.',
      'Read the chain of thought when the answer is wrong. The mistake is usually one identifiable step, not the whole approach.',
    ],
    prompt: {
      title: 'Solve it and show the working',
      role: 'You are a teaching assistant graded on the clarity of the steps, not the speed of the answer.',
      context:
        'Problem: [problem]. Solve it step by step. After the solution, try to break your own answer by testing one edge case.',
      format:
        'Steps as a numbered list, final answer on its own line prefixed with ANSWER, then the edge case test and what it showed.',
    },
  },
  llama: {
    tagline: 'Open weights you can host yourself',
    description:
      'Meta releases Llama weights under a licence that allows commercial use, so the model can run inside your own network. That matters when the data is not allowed to leave the building.',
    strengths: [
      'Keeping sensitive data on your own servers',
      'Fine tuning on one narrow domain',
      'Predictable cost once the hardware is paid for',
    ],
    tips: [
      'Match quantisation to your GPU memory before blaming the model for poor quality. A badly quantised model looks exactly like a badly trained one.',
      'Always send a system prompt. Open weight models drift much further without one.',
    ],
    prompt: {
      title: 'Extract structured records from free text',
      role: 'You are a parser. You output data, never commentary.',
      context:
        'Extract every [entity type, for example invoice] from the text below. If a field is missing use null. Never invent a value.\n\nText: [paste]',
      format: 'A JSON array only. No markdown fences, no explanation, no trailing text.',
    },
  },
  mistral: {
    tagline: 'Small models that answer fast',
    description:
      'Mistral ships compact open weight models alongside a hosted API, tuned for speed and low latency. European data residency is a selling point for teams that need it.',
    strengths: [
      'Low latency responses in production',
      'Function calling for tool driven applications',
      'Running usefully on modest hardware',
    ],
    tips: [
      'Pick the smallest model that passes your evaluation set. Reaching for the biggest wastes money on tasks that never needed it.',
      'Define function schemas tightly. Loose parameter descriptions are the usual cause of bad tool calls.',
    ],
    prompt: {
      title: 'Classify tickets into a fixed set of buckets',
      role: 'You are a triage system. You choose from a fixed list and never invent a new category.',
      context:
        'Categories: [list them]. Ticket: [paste]. If the ticket fits none of them return other. If it fits two, pick the one the customer would pick.',
      format: 'One JSON object with keys category, confidence between 0 and 1, and reason limited to 15 words.',
    },
  },

  midjourney: {
    tagline: 'The strongest default aesthetic',
    description:
      'Midjourney produces images that look composed rather than assembled, which is why art directors keep it around. Style references let you lock one look across an entire set.',
    strengths: [
      'Concept art and mood boards',
      'Holding one visual style across many images',
      'Lighting and composition without being asked',
    ],
    tips: [
      'Describe the shot like a photographer would: lens, distance, light source. Stacked adjectives return generic results.',
      'Lock the look with a style reference, then change only the subject. Rewriting the whole prompt loses the style.',
    ],
    prompt: {
      title: 'Art direct a product shot',
      role: 'studio product photograph of [product], shot by a still life photographer working for a skincare brand',
      context:
        'on brushed concrete, single soft window light from the left, shallow depth of field, muted sage and bone palette, nothing in frame competing with the product',
      format: '--ar 4:5 --style raw --stylize 250',
    },
  },
  dalle: {
    tagline: 'Readable text inside the image',
    description:
      'DALL-E 3 renders words inside images more reliably than most, and rewrites your prompt before generating. It lives inside ChatGPT, so you revise by conversation instead of editing prompt strings.',
    strengths: [
      'Signs, labels and short headlines inside an image',
      'Revising through conversation',
      'Following long descriptive sentences literally',
    ],
    tips: [
      'It expands your prompt behind the scenes. When a result drifts, ask to see the expanded prompt and correct that instead.',
      'Put the exact text you want rendered in quotation marks. Unquoted words get treated as description.',
    ],
    prompt: {
      title: 'Poster with a legible headline',
      role: 'flat vector poster in the style of mid century transit advertising',
      context:
        'subject is [subject], two colour palette of deep teal and warm cream, generous margins, the headline reads exactly "[your text]" set in a bold condensed sans',
      format: 'square, no watermark, no text beyond the quoted headline',
    },
  },
  flux: {
    tagline: 'Photoreal output with open weights',
    description:
      'Flux handles skin, hands and typography better than earlier open models, and the weights are downloadable for local use. It has become the default base for a lot of custom pipelines.',
    strengths: [
      'Photoreal portraits with believable hands',
      'Running locally with no per image cost',
      'Serving as a base model for LoRA training',
    ],
    tips: [
      'Write full sentences rather than comma separated tags. It was trained on natural captions.',
      'Keep guidance low for realism. High values push it toward that plastic illustrated look.',
    ],
    prompt: {
      title: 'Photoreal portrait brief',
      role: 'a documentary photograph of [subject], shot on 35mm film',
      context:
        'natural window light, slight grain, subject looking just off camera, cluttered workshop background thrown out of focus, colours slightly desaturated',
      format: '3:2 landscape, guidance 2.5, 28 steps',
    },
  },
  ideogram: {
    tagline: 'Typography that actually spells correctly',
    description:
      'Ideogram was built around rendering text inside images, so logos, posters and packaging come out legible. Its magic prompt option fills in the visual detail you left unspecified.',
    strengths: [
      'Logos and wordmarks',
      'Posters and packaging carrying real copy',
      'Short slogans rendered without spelling errors',
    ],
    tips: [
      'Keep rendered text under about five words. Longer strings start losing letters no matter which model you use.',
      'Describe the typeface character you want, such as a geometric sans or a slab serif. Naming a real font is less reliable than describing one.',
    ],
    prompt: {
      title: 'Wordmark exploration',
      role: 'a minimal wordmark logo for a [industry] company',
      context:
        'the text reads exactly "[name]", set in a geometric sans with tight letter spacing, single ink colour on off white, no icon, no gradient, no shadow',
      format: '1:1, flat vector, centred with generous whitespace',
    },
  },
  'stable-diffusion': {
    tagline: 'The pipeline you can take apart',
    description:
      'Stable Diffusion runs locally and accepts LoRAs, ControlNet and custom checkpoints, which makes it the choice when you need repeatable control rather than a good first guess. The setup cost is real.',
    strengths: [
      'Locking pose and composition with ControlNet',
      'Training a LoRA on your own subject',
      'Batch generation with no usage limits',
    ],
    tips: [
      'Fix the seed before changing anything else. Without a fixed seed you cannot tell whether your prompt edit did anything at all.',
      'Use the negative prompt for things that keep appearing, not as a generic quality spell.',
    ],
    prompt: {
      title: 'Controlled character sheet',
      role: 'character concept sheet of [character], painted illustration',
      context:
        'three quarter view, neutral standing pose, flat studio lighting, plain grey backdrop, costume detail consistent across the sheet',
      format:
        'Negative prompt: extra limbs, watermark, text, blurry. Fixed seed, 30 steps, CFG 6, ControlNet openpose.',
    },
  },

  sora: {
    tagline: 'Text to video with storyboard control',
    description:
      'OpenAI\'s video model generates coherent shots from a written description and lets you lay several beats on a storyboard timeline. Physical consistency across a shot is its main advantage.',
    strengths: [
      'Single shots with believable motion',
      'Storyboarding several beats in sequence',
      'Remixing an existing clip from a new description',
    ],
    tips: [
      'Describe one shot per generation. Asking for a scene change inside a single clip is where these models fall apart.',
      'Name the camera move explicitly: locked off, slow push in, handheld. Left unsaid, it invents one.',
    ],
    prompt: {
      title: 'A single cinematic shot',
      role: 'a single continuous shot from a documentary about [subject]',
      context:
        '[subject] does [one simple action] in [place]. Late afternoon light, dust in the air, slow push in on a 50mm lens, no cuts, no camera shake',
      format: '5 seconds, 16:9, natural colour grade, no on screen text',
    },
  },
  runway: {
    tagline: 'A video model inside an editing suite',
    description:
      'Runway pairs generation with the tools around it: motion brush, camera controls, background removal and frame interpolation. It fits an existing post production workflow better than a pure generator.',
    strengths: [
      'Directing motion on one specific part of the frame',
      'Extending or cleaning up footage you already shot',
      'Precise camera moves set as parameters rather than prose',
    ],
    tips: [
      'Start from an image rather than from text. You get far more control over composition and it costs fewer credits to iterate.',
      'Brush motion onto the one element that should move and leave the rest still. Full frame motion reads as noise.',
    ],
    prompt: {
      title: 'Image to video with directed motion',
      role: 'bring this still frame to life as one continuous shot',
      context:
        'Only [element] moves, everything else holds still. Motion is slow and physically plausible. Keep the existing colour grade and framing',
      format: 'Camera: slow orbit left, 10 degrees. Duration 5 seconds. No new objects, no scene change.',
    },
  },
  pika: {
    tagline: 'Fast clips and playful effects',
    description:
      'Pika turns around short clips quickly and ships effect presets that each do one visual trick well, which suits social content. Less about cinematic realism, more about a fast idea to post loop.',
    strengths: [
      'Short form social clips',
      'One shot visual effects applied to an existing image',
      'Quick iteration at low cost',
    ],
    tips: [
      'Lean on the effect presets instead of describing the effect in words. The presets are tuned and prose is not.',
      'Keep the subject centred and large. Small subjects lose their detail once the clip is compressed for social.',
    ],
    prompt: {
      title: 'Short social clip from a still',
      role: 'a punchy 3 second clip for a vertical feed',
      context:
        'Subject is [subject], centred and filling most of the frame. One clear motion beat and nothing else moves. Bright even lighting, saturated colours',
      format: '9:16, 3 seconds, loops cleanly at the end',
    },
  },
  kling: {
    tagline: 'Longer clips with steady motion',
    description:
      'Kling produces longer takes than most competitors while keeping motion coherent, and it handles human movement and lip sync well. Access has widened outside its home market over time.',
    strengths: [
      'Clips that run longer without falling apart',
      'Human motion and facial performance',
      'Lip sync against an audio track',
    ],
    tips: [
      'Give it a start frame and an end frame when the outcome matters. Text alone leaves the ending to chance.',
      'Describe motion as a physical action, not as a feeling. It renders verbs, not adjectives.',
    ],
    prompt: {
      title: 'Character action shot',
      role: 'a medium shot of [character] performing one continuous action',
      context:
        '[character] [specific physical action, for example turns from the window and walks toward the camera]. Interior, practical lamp light, camera locked off at chest height',
      format: '16:9, 10 seconds, single take, no cuts',
    },
  },
  luma: {
    tagline: 'Camera moves as a first class control',
    description:
      'Dream Machine generates quickly and exposes camera motion as explicit keywords, plus keyframes that pin the first and last frame. A good fit for previsualisation passes.',
    strengths: [
      'Specifying a camera move by name',
      'Pinning start and end frames',
      'Fast previsualisation passes',
    ],
    tips: [
      'Use the camera motion keywords instead of describing the move in a sentence. Keywords are parsed, sentences are guessed at.',
      'Keyframe both ends for anything that has to land on a specific image.',
    ],
    prompt: {
      title: 'Previsualise a camera move',
      role: 'previsualisation shot for [scene]',
      context:
        'The frame starts on [first frame description] and ends on [last frame description]. Nothing in the scene moves except the camera',
      format: 'camera: dolly in, then pan right. 16:9, 5 seconds.',
    },
  },

  elevenlabs: {
    tagline: 'Voices that hold up over a full hour',
    description:
      'ElevenLabs generates speech that stays natural across long recordings and clones a voice from a short sample. Its dubbing keeps the original delivery while switching language.',
    strengths: [
      'Long form narration for audiobooks and courses',
      'Cloning a voice from a few minutes of audio',
      'Dubbing into another language with the same delivery',
    ],
    tips: [
      'Punctuation controls pacing more than any slider does. Commas and full stops are your timing controls.',
      'Lower stability for emotional delivery, raise it for consistent narration. It trades expressiveness against repeatability.',
    ],
    prompt: {
      title: 'Prepare a script for narration',
      role: 'You are preparing a script to be read aloud by a single narrator.',
      context:
        'Rewrite the text below for the ear rather than the eye. Break long sentences. Replace numerals and abbreviations with the words a person would actually say.\n\nText: [paste]',
      format: 'Plain prose, no headings. Mark intended pauses with a line break. Keep it under [n] words.',
    },
  },
  suno: {
    tagline: 'A finished song from a description',
    description:
      'Suno writes music and vocals together from a short style description plus your lyrics. Structure tags let you say where the verse ends and the chorus begins.',
    strengths: [
      'A complete track with vocals in one pass',
      'Matching a genre from a short description',
      'Turning lyrics you wrote into a song',
    ],
    tips: [
      'Describe production, not vibe. Instruments, tempo and recording era give you a specific sound. Moods give you the average of everything.',
      'Use structure tags such as [Verse] and [Chorus] inside the lyrics so the arrangement lands where you expect.',
    ],
    prompt: {
      title: 'Song with a specified arrangement',
      role: 'Style: [genre], [tempo] bpm, [decade] production',
      context:
        'Instrumentation: [list]. Vocal: [range and delivery]. Let the arrangement carry the mood rather than the lyrics',
      format: '[Intro]\n[Verse]\n[your lyrics]\n[Chorus]\n[your lyrics]\n[Outro]',
    },
  },
  udio: {
    tagline: 'Editing control over what it generated',
    description:
      'Udio focuses on vocal quality and on editing the result: extend a section, regenerate one part, or build a track outward from the 30 seconds that worked. Closer to a production tool than a one shot generator.',
    strengths: [
      'Vocal clarity and delivery',
      'Extending a section worth keeping',
      'Building a full arrangement out from a good hook',
    ],
    tips: [
      'Generate a short section first, then extend the one you like. Starting from a full length track wastes attempts.',
      'Put genre and era in the style field and keep the lyric field to lyrics only. Mixing the two confuses both.',
    ],
    prompt: {
      title: 'Build outward from a hook',
      role: 'Style: [genre] with [era] production, [instrument] leading',
      context:
        'Generate a 30 second section that is only the hook. Once a version works, extend it forward into a verse and backward into an intro',
      format: 'Lyrics field holds lyrics only. Style field holds genre, era, instrumentation and vocal type.',
    },
  },

  'github-copilot': {
    tagline: 'Autocomplete that lives in your editor',
    description:
      'Copilot suggests the next lines as you type across most editors, and its chat and review features work on pull requests inside GitHub. Strongest on boilerplate and repetitive patterns.',
    strengths: [
      'Finishing repetitive code you have already started',
      'Writing tests that follow an existing pattern',
      'Summarising and reviewing a pull request',
    ],
    tips: [
      'Write the function name and a one line comment first. Copilot predicts from what sits above the cursor, so give it something to predict from.',
      'Keep a related file open. It reads open tabs for context, and the wrong tabs pull suggestions off course.',
    ],
    prompt: {
      title: 'Generate tests from existing conventions',
      role: 'You are writing tests that match this repository\'s existing conventions.',
      context:
        'Look at the neighbouring test files for naming, setup and assertion style. Write tests for [file or function]. Cover the happy path, the boundary values and the failure the code already handles',
      format: 'One test file. No new dependencies. Same framework and helpers the neighbouring tests already use.',
    },
  },
  cursor: {
    tagline: 'An editor that understands the whole repo',
    description:
      'Cursor is a VS Code fork with codebase wide retrieval, so it answers questions and makes edits across many files at once. Agent mode plans a change and applies it as a diff you review.',
    strengths: [
      'Refactors that span many files',
      'Answering how does this codebase do X',
      'Reviewing changes as a diff before they land',
    ],
    tips: [
      'Reference files explicitly with @ instead of describing them. Retrieval is good, but pointing is better.',
      'Ask for the plan before the diff on anything non trivial. Reviewing a wrong plan is much cheaper than reviewing a wrong diff.',
    ],
    prompt: {
      title: 'Plan first, then edit',
      role: 'You are a senior engineer on this codebase. You propose before you change.',
      context:
        'Goal: [change]. Read @[file] and @[file]. Do not write code yet. Tell me which files need to change, in what order, and what could break',
      format:
        'A numbered plan. Each step names the file, the change in one sentence, and the risk. Wait for my approval before editing.',
    },
  },
  windsurf: {
    tagline: 'Agent flow with a light touch',
    description:
      'Windsurf combines inline completion with an agent that keeps track of what you have been doing across files. The free tier is unusually generous for individual developers.',
    strengths: [
      'Multi file edits where the agent follows your intent',
      'Fast inline completion',
      'A genuinely usable free tier for solo work',
    ],
    tips: [
      'Let it read the failing test output rather than describing the failure yourself. Paste the actual stack trace.',
      'Split large tasks into commit sized changes. An agent that touches 20 files at once produces a diff nobody reviews properly.',
    ],
    prompt: {
      title: 'Fix from real evidence',
      role: 'You are debugging from evidence, not from guesses.',
      context:
        'This test fails. Here is the exact output: [paste]. Find the root cause before proposing a fix. If the test itself is wrong, say so',
      format: 'Root cause in two sentences, then the minimal diff. Do not touch unrelated files.',
    },
  },
  v0: {
    tagline: 'Prompt to a React component',
    description:
      'v0 turns a description or a screenshot into React and Tailwind components you can paste into a project. Best used for the first version of a screen rather than the final one.',
    strengths: [
      'First pass UI from a description or a screenshot',
      'Output that drops into a Next.js project',
      'Trying several layouts quickly',
    ],
    tips: [
      'Give it your design tokens up front: colours, radius, spacing, font. Otherwise you get the same default look everyone else gets.',
      'Ask for one component at a time. Whole page requests come back as one file you have to break apart anyway.',
    ],
    prompt: {
      title: 'Component built on your own tokens',
      role: 'Build one React component with Tailwind. No component libraries.',
      context:
        'Component: [what it does]. Tokens: background [hex], text [hex], accent [hex], radius [px], font [name]. States needed: default, hover, focus visible, disabled, loading, empty',
      format:
        'One file, TypeScript, props typed and documented. No inline hex values, use the tokens. Include the empty state.',
    },
  },
  'claude-code': {
    tagline: 'An agent that works in your terminal',
    description:
      'Claude Code runs in the terminal and works directly on your repository: reading files, running tests and committing. Built for tasks that need several rounds of edit and verify.',
    strengths: [
      'Multi step tasks that need the test suite to pass',
      'Working across an unfamiliar repository',
      'Writing the commit as part of the task',
    ],
    tips: [
      'Keep a project instructions file at the repo root. Conventions written once beat conventions repeated every session.',
      'Ask it to run the tests itself rather than telling it the code is broken. Evidence it gathered gets used better than evidence you reported.',
    ],
    prompt: {
      title: 'A task with a verification loop',
      role: 'You are working in this repository and you verify your own work.',
      context:
        'Task: [task]. Before you start, read [file] and the test setup. After each change run the test suite. If a test fails, fix the cause rather than the test',
      format: 'Work in small commits, one concern each. Follow the existing code style. Show me the diff before committing.',
    },
  },

  perplexity: {
    tagline: 'Search that answers with its sources',
    description:
      'Perplexity answers from live web results and shows the source under each claim. It replaces the search, then read, then summarise loop for factual questions.',
    strengths: [
      'Current information with the source attached',
      'Comparing what several sources actually say',
      'Following up without restating the whole question',
    ],
    tips: [
      'Set a time window and a source type inside the question, such as published in the last six months, primary sources only.',
      'Click through at least one source before you use the answer. The summary is a starting point, not a citation.',
    ],
    prompt: {
      title: 'Comparison with sources attached',
      role: 'You are a researcher who reports disagreement instead of smoothing it over.',
      context:
        'Compare [A] and [B] on [criteria]. Use sources published in the last [n] months. Where sources disagree, show both positions and say which is better supported',
      format: 'A comparison table, then a short paragraph on where the sources conflict. Cite every row.',
    },
  },
  'notion-ai': {
    tagline: 'Answers drawn from your own workspace',
    description:
      'Notion AI writes and summarises inside your pages, and its search reaches across the workspace and connected apps. The value depends on whether your workspace was already well organised.',
    strengths: [
      'Turning meeting notes into decisions and owners',
      'Finding a page whose name you cannot remember',
      'Filling database properties from page content',
    ],
    tips: [
      'Point it at a specific page or database rather than the whole workspace. Narrow scope gives noticeably better answers.',
      'Ask for decisions and owners, not a summary. Meeting summaries tend to preserve everything and decide nothing.',
    ],
    prompt: {
      title: 'Meeting notes into a decision log',
      role: 'You are the person who has to act on these notes next week.',
      context:
        'From the notes on this page, pull out only what was decided and what someone committed to. Anything discussed but not decided goes into a separate open questions list',
      format:
        'Table with decision, owner and due date. Then a bulleted list of open questions. Flag anything with no owner.',
    },
  },
  make: {
    tagline: 'Automations you can see on a canvas',
    description:
      'Make builds workflows as a visual scenario with branching, error handlers and per step data inspection. The visual model makes long multi step automations easier to debug than list based tools.',
    strengths: [
      'Multi step flows with branching logic',
      'Inspecting the data at every step',
      'Reshaping data between two apps that disagree on format',
    ],
    tips: [
      'Build it against three test records before you switch on the real trigger. Fixing a scenario that already ran on live data is much slower.',
      'Add an error handler to every step that calls an external service. Silent failures in automations get noticed weeks late.',
    ],
    prompt: {
      title: 'Specify a scenario before building it',
      role: 'You are a systems analyst writing a spec someone else will build.',
      context:
        'I want to automate: [describe in plain words]. Available apps: [list]. Ask me about anything ambiguous before writing the spec',
      format:
        'Trigger, then numbered steps with app, action and the fields mapped. End with the failure cases and what should happen in each.',
    },
  },
  zapier: {
    tagline: 'The widest set of app connections',
    description:
      'Zapier connects more services than anything else, which usually decides the choice when your stack includes something niche. Simple triggers are quick to set up and harder logic gets expensive.',
    strengths: [
      'Connecting an app nothing else supports',
      'Simple when this then that automations',
      'Getting something working the same day',
    ],
    tips: [
      'Count the tasks a zap will consume per month before you build it. Per task pricing punishes chatty triggers.',
      'Filter early. A filter placed after three steps has already spent those tasks.',
    ],
    prompt: {
      title: 'Design a zap that will not run away',
      role: 'You are optimising for the fewest tasks consumed, not the fewest steps.',
      context:
        'Goal: [what should happen]. Trigger app: [app]. Action apps: [apps]. Expected volume: [n] per week. Tell me where to filter so we do not pay for records we discard',
      format:
        'Trigger, filter conditions, then actions in order. Include an estimated monthly task count and one cheaper alternative.',
    },
  },
  n8n: {
    tagline: 'Workflow automation you can self host',
    description:
      'n8n runs on your own infrastructure under a fair code licence, and any step can drop into JavaScript when the visual nodes run out. Suits developers who want automation without sending data to a vendor.',
    strengths: [
      'Running the whole workflow inside your own network',
      'Dropping into code for the one step no node covers',
      'No per task pricing once self hosted',
    ],
    tips: [
      'Keep credentials in the credential store rather than in code nodes. Workflow JSON gets exported and shared more often than you expect.',
      'Version your workflows as exported JSON in git. The built in history is not a substitute for review.',
    ],
    prompt: {
      title: 'Write the code node, not the whole workflow',
      role: 'You are writing one function node for an n8n workflow.',
      context:
        'Input items look like: [paste one sample item]. Output items need to look like: [paste target shape]. Handle a missing [field] by [behaviour] rather than throwing',
      format:
        'JavaScript for a Code node running once for all items. Return the n8n item array shape. Comment anything non obvious.',
    },
  },
  grok: {
    tagline: 'Fast reactions to what just happened',
    description: 'xAI ties Grok directly to the live feed on X, so it answers about events that are hours old rather than months. Its reasoning mode is competitive and the tone is looser than most assistants.',
    strengths: ['Reading a story that is still developing', 'Summarising what a community is saying right now', 'Blunt answers without heavy hedging'],
    tips: ['Anchor the question to a time window. Without one it will happily mix a 2023 post with this morning.', 'Ask it to separate what was posted from what was verified. The live feed is a source of claims, not of facts.'],
    prompt: { title: 'Summarise a developing story', role: 'You are a wire editor separating confirmed reporting from unverified chatter.', context: 'Topic: [topic]. Cover the last [n] hours only. Split what established outlets have reported from what is circulating without confirmation.', format: 'Two sections: Confirmed and Unconfirmed. Each bullet names its source and time. Note anything both sides agree on.' },
  },
  qwen: {
    tagline: 'A wide open weight family from Alibaba',
    description: 'Qwen ships a large range of open weight sizes plus a hosted chat, and it holds up unusually well across languages other than English. The smaller sizes are popular for local deployment.',
    strengths: ['Working in Chinese, Korean and Japanese as well as English', 'Choosing a size that fits the hardware you have', 'Coding and structured output for its weight class'],
    tips: ['Write the prompt in the language you want back. Cross language prompting costs you quality here more than on the biggest western models.', 'Start with the mid size model and only move up if your evaluation set actually fails.'],
    prompt: { title: 'Translate while preserving register', role: 'You are a translator who keeps the register of the original, not just its meaning.', context: 'Translate the text below from [source] into [target]. Keep the formality level, the sentence rhythm and any technical terms that the audience already uses in the target language.\n\nText: [paste]', format: 'Translation first. Then a short list of terms you chose to leave untranslated and why.' },
  },
  kimi: {
    tagline: 'Long inputs and agent style tool use',
    description: 'Moonshot built Kimi around very long context and agentic tool calling, with open weights available for the larger releases. It handles a stack of documents in one go.',
    strengths: ['Reading a folder of documents in one conversation', 'Chaining tool calls without losing the goal', 'Long form research writing'],
    tips: ['Give it a table of contents for what you pasted. Long context works better when the model knows the shape of the material.', 'Ask for citations by document name and page. Long inputs make it easy to lose track of which source said what.'],
    prompt: { title: 'Synthesise across several documents', role: 'You are a research analyst who never blends two sources into one claim.', context: 'Documents follow, each marked with a name. Answer this question using them: [question]. If two documents disagree, say so instead of merging them.\n\n[paste documents with names]', format: 'Answer in prose. Every factual sentence ends with the document name in brackets. List unanswered parts of the question at the end.' },
  },
  'microsoft-copilot': {
    tagline: 'AI sitting inside Office',
    description: 'Copilot works inside Word, Excel, Outlook and Teams with access to the files and messages your account can already see. The value is proximity to your work, not raw model quality.',
    strengths: ['Drafting from documents already in your tenant', 'Building and explaining Excel formulas in place', 'Catching up on a Teams thread you missed'],
    tips: ['Reference files by their exact name and location. Vague references pull the wrong document out of a large tenant.', 'In Excel, describe the shape of your data before the calculation. It cannot see your intent for a merged header row.'],
    prompt: { title: 'Turn a spreadsheet into a decision', role: 'You are an analyst writing for someone who will not open the file.', context: 'Using the data in [file], find the three changes that matter most between [period A] and [period B]. Ignore anything that moved less than [threshold].', format: 'Three bullets, each with the number, the direction and one sentence on the likely cause. Then one line on what you would check next.' },
  },
  cohere: {
    tagline: 'Built for retrieval, not for chat',
    description: 'Cohere focuses on enterprise retrieval augmented generation, with rerank and embedding models alongside the generative one. Deployment inside a private cloud is a first class option.',
    strengths: ['Grounded answers with citations back to your documents', 'Reranking search results before they reach the model', 'Running inside a private or on premise environment'],
    tips: ['Use rerank between your vector search and the model. It fixes more retrieval quality problems than swapping the generation model does.', 'Pass documents through the documents parameter rather than pasting them into the prompt. Citation support depends on it.'],
    prompt: { title: 'Grounded answer with refusal allowed', role: 'You answer only from the provided documents. You are allowed to say the documents do not cover it.', context: 'Question: [question]. Use only the attached documents. Do not fill gaps from general knowledge, and do not soften a gap into a vague answer.', format: 'Answer with a citation after every claim. If coverage is partial, state which part of the question is unanswered before giving the rest.' },
  },
  nova: {
    tagline: 'The house models inside AWS Bedrock',
    description: 'Amazon Nova spans lightweight to multimodal tiers and is priced to sit under most competitors on Bedrock. It is the pragmatic default when your data and billing already live in AWS.',
    strengths: ['Staying inside an existing AWS account and VPC', 'Cheap high volume inference on the smaller tiers', 'Document and image understanding through one API'],
    tips: ['Match the tier to the task rather than defaulting to the largest. The price gap between tiers is wide enough to matter at volume.', 'Use Bedrock guardrails rather than writing your own filter prompts. Prompt level filtering is easy to talk around.'],
    prompt: { title: 'Extract fields from a scanned document', role: 'You are a document processor. Missing is a valid answer, invented is not.', context: 'Read the attached document and extract: [list the fields]. If a field is illegible, return the string unreadable. If it is absent, return null.', format: 'One JSON object. Add a confidence field between 0 and 1 for each extracted value. No prose.' },
  },
  glm: {
    tagline: 'Open weights tuned for agent work',
    description: 'Zhipu releases GLM with open weights and a strong focus on tool calling and coding, which has made it a common backend for self hosted agents. Pricing on the hosted API is aggressive.',
    strengths: ['Tool calling in a self hosted agent loop', 'Coding tasks at a low cost per token', 'Running the weights on your own GPUs'],
    tips: ['Keep tool definitions short and unambiguous. It follows tight schemas well and improvises badly on loose ones.', 'Cap the agent loop with an explicit step budget in the prompt. Open weight agents rarely stop on their own.'],
    prompt: { title: 'Bounded agent loop', role: 'You are an agent with a hard budget of [n] tool calls.', context: 'Goal: [goal]. Available tools: [list]. Plan first, then execute. If you reach the budget without finishing, stop and report what is left rather than continuing.', format: 'Plan as a numbered list, then the calls, then a final answer. End with a Remaining section, empty if you finished.' },
  },
  hyperclova: {
    tagline: 'A Korean first model with local grounding',
    description: 'Naver trained HyperCLOVA X on a Korean heavy corpus, so it handles honorifics, local context and domestic services better than models that treat Korean as a secondary language.',
    strengths: ['Korean honorifics and register that read naturally', 'Local context that global models miss', 'Deployment options for Korean data residency requirements'],
    tips: ['Specify the honorific level you want, such as 해요체 or 합니다체. Left unsaid it drifts between them within one document.', 'Give a local example of the format you want. Describing a Korean business document in English gets you an English shaped document in Korean words.'],
    prompt: { title: 'Business writing at a fixed register', role: 'You write Korean business documents and hold one register from the first line to the last.', context: 'Purpose: [purpose]. Reader: [reader and their seniority]. Register: [합니다체 or 해요체]. Keep it under [n] characters and never switch register mid document.', format: 'Subject line, then body, then a one line close. No emoji, no exclamation marks.' },
  },
  exaone: {
    tagline: 'Korean open weights from a research lab',
    description: 'LG AI Research publishes EXAONE weights for research and a growing set of commercial terms, with strong Korean and technical domain coverage. Useful when you need a Korean capable model you can host.',
    strengths: ['Korean language work on your own hardware', 'Technical and scientific domain text', 'A base for fine tuning on Korean data'],
    tips: ['Check the licence terms for your specific release before shipping. They differ across versions in ways that matter commercially.', 'Fine tune rather than prompt for narrow Korean domains. This is where a hostable Korean model pays for itself.'],
    prompt: { title: 'Domain glossary from raw documents', role: 'You are building a glossary. You define terms as this organisation uses them, not as a dictionary would.', context: 'From the documents below, extract every domain specific term and define it from how it is used in context. Mark any term used inconsistently across documents.\n\n[paste]', format: 'Table: term, definition, source document, consistent or inconsistent. Sort by first appearance.' },
  },
  poe: {
    tagline: 'Many models behind one subscription',
    description: 'Poe puts most major models behind a single account and lets you build simple bots on top of them. It is the cheapest way to compare answers from several models side by side.',
    strengths: ['Comparing the same prompt across models', 'One subscription instead of several', 'Saving a prompt as a reusable bot'],
    tips: ['Run your prompt through three models before you commit to one for a recurring task. The winner is rarely the one you expected.', 'Build a bot once your prompt stops changing. Retyping a stable prompt is where most of the waste sits.'],
    prompt: { title: 'Bench a prompt across models', role: 'You are evaluating output, not producing it.', context: 'I am running this prompt on several models: [paste prompt]. Here are their outputs: [paste outputs, labelled]. Judge them against these criteria: [criteria].', format: 'Score each output per criterion out of 5 in a table. Then one paragraph naming the winner and the single reason it won.' },
  },
  openrouter: {
    tagline: 'One API key for every model',
    description: 'OpenRouter routes an OpenAI compatible request to hundreds of models across providers, with automatic fallback when one is down. It removes provider lock in from application code.',
    strengths: ['Switching models without touching your code', 'Automatic fallback when a provider fails', 'Comparing price and latency across providers in one place'],
    tips: ['Set an explicit fallback list rather than relying on auto routing. You want to know which model answered your users.', 'Log the model name that actually served each request. Without it you cannot debug a quality regression.'],
    prompt: { title: 'Model agnostic system prompt', role: 'You follow the output contract exactly, regardless of which model is executing this.', context: 'Task: [task]. Do not rely on any provider specific feature. If you cannot satisfy the contract, return the error shape instead of a partial answer.', format: 'JSON matching this schema: [schema]. On failure return {"error": "reason"}. Never return prose outside the JSON.' },
  },
  gemma: {
    tagline: 'Small Google models for local use',
    description: 'Gemma is Google\'s open weight family, sized so the smaller variants run on a laptop or a phone. The trade is capability for privacy and zero marginal cost.',
    strengths: ['Running fully offline on modest hardware', 'Classification and extraction at high volume', 'A base for a narrow fine tune'],
    tips: ['Do not ask a small model to reason and format at once. Split it into two calls and both get better.', 'Give two or three worked examples in the prompt. Few shot examples buy small models more than longer instructions do.'],
    prompt: { title: 'Few shot classification', role: 'You label text. You copy the pattern of the examples exactly.', context: 'Labels: [list]. Examples:\nInput: [example] -> Label: [label]\nInput: [example] -> Label: [label]\n\nNow label this input: [input]', format: 'The label only. One word. No punctuation, no explanation.' },
  },
  imagen: {
    tagline: 'Google\'s photoreal generator',
    description: 'Imagen leans toward photographic realism and renders short text in images reliably. It is reachable through the Gemini apps and through Vertex AI for production use.',
    strengths: ['Photographic realism and natural lighting', 'Short text rendered inside the image', 'Production access through Vertex AI'],
    tips: ['Describe the light before the subject. Imagen responds to lighting language more strongly than to adjectives about mood.', 'Keep aspect ratio and subject placement in the prompt. Cropping afterward loses resolution you paid for.'],
    prompt: { title: 'Editorial photograph', role: 'an editorial photograph of [subject] for a magazine feature', context: 'shot on a 85mm lens at eye level, soft overcast daylight from the left, subject slightly off centre with negative space on the right for a headline, muted natural colours', format: '3:2 landscape, photographic, no text, no logo' },
  },
  'adobe-firefly': {
    tagline: 'Generation you can put in client work',
    description: 'Firefly is trained on licensed and public domain material and comes with an indemnity offer for enterprise customers, which is why agencies use it. It also drives generative fill inside Photoshop.',
    strengths: ['Commercial work where provenance matters', 'Generative fill and expand inside Photoshop', 'Matching an existing brand palette with style presets'],
    tips: ['Use it inside Photoshop rather than as a standalone generator. Fill and expand on a real layer is where it beats the competition.', 'Save a brand style preset once and reuse it. Rewriting the style in prose every time gives you drift across a campaign.'],
    prompt: { title: 'Generative fill brief', role: 'extend this image to the left while keeping the existing scene believable', context: 'Continue the [surface] and the [background element] at the same scale and perspective. Match the existing grain and colour temperature. Add nothing new that draws the eye', format: 'Seamless extension only. No new subjects, no change to the existing pixels.' },
  },
  leonardo: {
    tagline: 'Game and product art with reusable models',
    description: 'Leonardo pairs generation with a canvas editor and lets you train a small model on your own reference set, which suits teams that need many assets in one style.',
    strengths: ['Producing many assets in one consistent style', 'Training a custom model on your own references', 'Game assets, icons and item sets'],
    tips: ['Train a model on 20 to 40 clean references before you generate a large set. Prompting alone will not hold a style across 200 assets.', 'Generate on a transparent background when the asset will be composited. Cutting out afterward costs more time than it saves.'],
    prompt: { title: 'Item set in one style', role: 'game item icon of [item], painted in a consistent hand drawn style', context: 'centred on a transparent background, three quarter top down view, warm rim light from upper left, saturated but not neon, matching the reference set exactly in stroke weight and shading', format: '1:1, transparent background, no shadow baked in, no text' },
  },
  recraft: {
    tagline: 'The one that outputs real vectors',
    description: 'Recraft generates true SVG output rather than a raster image you have to trace, and it can lock a brand style across a set. That makes it the practical choice for icons and logos.',
    strengths: ['Editable SVG output straight from a prompt', 'Icon sets that stay visually consistent', 'Locking a brand style across many images'],
    tips: ['Ask for vector output explicitly and keep the shape count low. Complex prompts produce SVGs with hundreds of unusable paths.', 'Define a style once from a few reference images and reuse it. This is what keeps an icon set from drifting.'],
    prompt: { title: 'Icon set in one visual language', role: 'a set of line icons for [product area]', context: 'Icons needed: [list them]. Uniform 2px stroke, rounded caps, no fill, drawn on a 24px grid with 2px padding, geometric and unambiguous at 16px', format: 'SVG, one icon per output, 24x24 viewBox, single colour using currentColor' },
  },
  krea: {
    tagline: 'Generation with the feedback loop closed',
    description: 'Krea renders as you drag, so you steer composition by sketching rather than by rewriting prompts. It also bundles upscaling and enhancement into the same canvas.',
    strengths: ['Steering composition by sketch instead of by text', 'Upscaling and enhancing in the same place', 'Fast exploration when you do not know what you want yet'],
    tips: ['Sketch the layout roughly and let the prompt handle style. Trying to describe composition in words is the slow path here.', 'Use enhance on a low resolution draft rather than regenerating. You keep the composition you already liked.'],
    prompt: { title: 'Sketch guided scene', role: 'a [style] illustration matching the layout of my sketch', context: 'The rough shapes are: [describe what each blob represents]. Keep their positions and relative sizes. Apply [style description] to the rendering only, not to the arrangement', format: 'Follow the sketch layout exactly. 16:9. No added subjects.' },
  },
  comfyui: {
    tagline: 'Image generation as a wiring diagram',
    description: 'ComfyUI exposes the diffusion pipeline as a node graph you build yourself, which is the only way to get exactly repeatable multi step image workflows. The learning curve is steep and worth it once.',
    strengths: ['Repeatable multi step pipelines you can share as a file', 'Combining ControlNet, LoRA, upscaling and inpainting in one pass', 'Running entirely offline'],
    tips: ['Build the graph once and save it. The point of ComfyUI is that a workflow becomes a file you can hand to someone else.', 'Add a preview node after each stage while building. Debugging a ten node graph from the final image alone is guesswork.'],
    prompt: { title: 'Describe the graph before you build it', role: 'You are describing a ComfyUI workflow to someone who will wire it.', context: 'Goal: [what the pipeline should produce]. Available: [checkpoints, LoRAs, ControlNet models you have]. Constraint: [VRAM budget].', format: 'Nodes in execution order, each with its key parameters and what it receives from the previous node. Flag any node that is optional.' },
  },
  'canva-magic': {
    tagline: 'Design help for people who are not designers',
    description: 'Canva bundles generation, background removal, writing and slide creation into the template editor most teams already use. It optimises for finishing rather than for craft.',
    strengths: ['Turning a rough outline into a presentable deck', 'Resizing one design across every social format', 'Keeping a team on brand without a designer in the loop'],
    tips: ['Set up brand kit colours and fonts first. Every generated asset inherits them, which is most of the value.', 'Generate the structure, then replace the stock imagery. The layouts are good and the default images are recognisable.'],
    prompt: { title: 'Deck outline before design', role: 'You are structuring a deck, not decorating one.', context: 'Topic: [topic]. Audience: [audience]. Time: [n] minutes. One idea per slide. Cut anything the audience already knows.', format: 'Per slide: a headline under 8 words, three supporting bullets, and a note on what visual belongs there. Number the slides.' },
  },
  photoroom: {
    tagline: 'Product photos without a studio',
    description: 'PhotoRoom cuts a product out of a phone photo and drops it into a generated scene with matched lighting and shadow. It is aimed squarely at ecommerce listings.',
    strengths: ['Clean cutouts including hair and transparent edges', 'Generated backgrounds with believable shadows', 'Batch processing a whole catalogue at once'],
    tips: ['Shoot on a plain surface with even light. A better input photo beats every retouching option in the app.', 'Keep one background template across a catalogue. Mixed backgrounds make a shop look assembled from three different stores.'],
    prompt: { title: 'Catalogue background brief', role: 'a product listing photograph of [product]', context: 'placed on [surface] against a plain [colour] backdrop, soft diffused light from above and slightly left, a short contact shadow directly under the product, nothing else in frame', format: '1:1, product centred with 15 percent margin on all sides, no props, no text' },
  },
  magnific: {
    tagline: 'Upscaling that invents plausible detail',
    description: 'Magnific enlarges an image and hallucinates detail that was never captured, which produces striking results and occasional nonsense. Creativity is a slider you have to learn to respect.',
    strengths: ['Rescuing a low resolution image for print', 'Adding texture and micro detail to AI generated art', 'Relighting an existing image'],
    tips: ['Keep creativity low for anything real, such as a face or a product. High creativity is for illustration, not for documentation.', 'Give it a prompt describing the material. Told the surface is brushed steel, it invents the right detail instead of a generic one.'],
    prompt: { title: 'Guided upscale', role: 'upscale this image while respecting what the materials actually are', context: 'Subject is [subject]. The surfaces are [material list]. Preserve the existing composition, colour grade and facial features exactly. Add detail only where the original is soft', format: 'Creativity low, resemblance high. Do not change the subject, the framing or the lighting direction.' },
  },
  seedream: {
    tagline: 'Strong editing and non Latin text',
    description: 'ByteDance\'s Seedream renders Chinese and other non Latin scripts inside images better than most, and its editing mode makes targeted changes without redrawing the whole frame.',
    strengths: ['Chinese and other non Latin text inside images', 'Editing one element while leaving the rest intact', 'Consistent characters across a set of images'],
    tips: ['For edits, name what should not change as explicitly as what should. Unstated regions are the ones that drift.', 'Give the exact string for any text and state its script. Describing it invites a plausible looking but wrong glyph.'],
    prompt: { title: 'Targeted edit', role: 'edit this image with a single change', context: 'Change only [element] to [new state]. Leave the subject, the background, the lighting and the colour grade exactly as they are. Match the existing perspective and grain', format: 'One change only. No global restyling, no crop, no resolution change.' },
  },
  playground: {
    tagline: 'Graphics for slides and social posts',
    description: 'Playground is tuned toward graphic design output rather than fine art, so it handles posters, thumbnails and social cards with layout that already looks composed.',
    strengths: ['Social cards and thumbnails with usable layout', 'Batch generating variations of one design', 'Filters that keep a set visually coherent'],
    tips: ['Describe the layout as regions: what is top, what is centre, what is bottom. Layout language works better than style language here.', 'Generate four variations and pick, rather than refining one. It is faster to select than to steer.'],
    prompt: { title: 'Social card layout', role: 'a social media card for [topic]', context: 'Top third is empty for a headline. Centre holds [subject] as a simple flat illustration. Bottom left has room for a small logo. Two colour palette of [colour] and [colour], generous whitespace', format: '16:9, flat vector, no text rendered in the image, no gradient' },
  },
  veo: {
    tagline: 'Video that arrives with its own audio',
    description: 'Veo generates dialogue, ambience and effects along with the picture, which removes the usual step of scoring a silent clip. Prompt adherence on camera language is strong.',
    strengths: ['Clips that come out with matched sound', 'Following explicit cinematography terms', 'Consistent physics across a longer shot'],
    tips: ['Write the sound design into the prompt as its own sentence. Left unsaid you get generic ambience.', 'Use real cinematography vocabulary. Dolly, rack focus and Dutch angle are understood, whereas cinematic and epic are not.'],
    prompt: { title: 'Shot with sound design', role: 'a single take from a short film about [subject]', context: 'Picture: [subject] [action] in [location], handheld at shoulder height, rack focus from foreground to subject at the halfway point. Sound: [ambience], [one specific diegetic sound], no music', format: '8 seconds, 16:9, natural colour grade, no dialogue, no on screen text' },
  },
  hailuo: {
    tagline: 'Character motion at a low price',
    description: 'MiniMax\'s Hailuo produces convincing human and creature movement for noticeably less than the premium models, which makes it viable for iterating on a shot many times.',
    strengths: ['Believable body and facial motion', 'Cheap enough to iterate a dozen times', 'Image to video that respects the source composition'],
    tips: ['Start from an image whenever the subject matters. Text to video costs you control over who is in the shot.', 'Write one verb per clip. Two actions in one prompt gives you a subject that does neither properly.'],
    prompt: { title: 'One action, one clip', role: 'animate this image into a single continuous shot', context: 'The subject performs exactly one action: [action]. The camera holds still. The background stays exactly as it is in the source image', format: '6 seconds, no cuts, no camera movement, no new elements entering frame' },
  },
  wan: {
    tagline: 'Open weight video you can run yourself',
    description: 'Alibaba released Wan with open weights, so the whole pipeline runs on your own GPUs with no per clip cost. Quality trails the hosted leaders but the control is total.',
    strengths: ['Generating video entirely offline', 'No cost per clip once the hardware exists', 'Fine tuning on your own footage'],
    tips: ['Budget your VRAM before your resolution. Running out mid generation wastes more time than a lower resolution costs you.', 'Keep clips short and stitch them. Long single generations are where open weight video models lose coherence.'],
    prompt: { title: 'Local pipeline shot', role: 'a short clip of [subject] performing [action]', context: 'Static camera, even lighting, plain background with nothing moving behind the subject. Keep the motion small and repetitive so it survives a short generation', format: '4 seconds, 480p for the draft pass, single take, no camera movement' },
  },
  seedance: {
    tagline: 'Multiple shots that hold together',
    description: 'Seedance generates several cuts within one instruction while keeping the subject recognisable across them, which is unusual. It suits a short narrative sequence rather than a single hero shot.',
    strengths: ['Several cuts with a consistent subject', 'Following a described camera language', 'Short narrative sequences in one generation'],
    tips: ['Number the shots in your prompt. Unnumbered descriptions get merged into one confused take.', 'Describe the subject the same way in every shot. Any variation in wording reads as a different character.'],
    prompt: { title: 'Three shot sequence', role: 'a three shot sequence following [subject described in one fixed phrase]', context: 'Shot 1, wide: [what happens]. Shot 2, medium: [what happens]. Shot 3, close: [what happens]. Same location, same time of day, same lighting throughout', format: '16:9, roughly 4 seconds per shot, hard cuts between shots, no text' },
  },
  vidu: {
    tagline: 'Keeping a character across many clips',
    description: 'Vidu takes reference images of a subject and holds that identity across generations, which solves the hardest problem in AI video: the character changing between shots.',
    strengths: ['Holding one character across a whole sequence', 'Anime and stylised animation', 'Combining several references into one scene'],
    tips: ['Give three references of the same subject from different angles. One image gives you one angle and guesswork for the rest.', 'Keep references clean and uncluttered. Anything in the background can be absorbed into the character.'],
    prompt: { title: 'Reference driven scene', role: 'a scene using the attached references', context: 'Reference 1 is the character. Reference 2 is the setting. Place the character in the setting and have them [action]. Preserve the character\'s costume, hair and proportions exactly as in the reference', format: '5 seconds, 16:9, single take, character stays fully in frame throughout' },
  },
  hedra: {
    tagline: 'A face that actually matches the audio',
    description: 'Hedra drives a character\'s expression and lip movement from an audio track, so a single portrait becomes a performance. The result is far more alive than standard avatar tools.',
    strengths: ['Lip sync that tracks real speech closely', 'Expression that follows the tone of the audio', 'Turning one portrait into a talking character'],
    tips: ['Record clean audio first. The performance is driven by the audio, so noise becomes strange facial movement.', 'Use a front facing portrait with the mouth closed and neutral. Smiling source images fight the generated expression.'],
    prompt: { title: 'Prepare the audio, not the video', role: 'You are writing a script that will drive a facial performance.', context: 'Message: [what needs saying]. Speaker: [who they are]. Write it as speech with natural pauses, and mark where emphasis falls so the delivery has shape.', format: 'Plain text. Line break at each intended pause. Emphasised words in caps. Under [n] seconds when read aloud at a normal pace.' },
  },
  heygen: {
    tagline: 'Presenter videos and translated versions of them',
    description: 'HeyGen turns a script into a presenter video and translates existing footage into other languages with the speaker\'s own voice and matched lip movement.',
    strengths: ['Turning a script into a presenter video quickly', 'Translating existing video while keeping the speaker\'s voice', 'Producing many localised versions of one recording'],
    tips: ['Write for the ear and keep sentences short. Avatar delivery exposes long written sentences immediately.', 'Check the translated version with a native speaker before publishing. Lip sync being right does not mean the wording is.'],
    prompt: { title: 'Script for an avatar presenter', role: 'You write scripts to be delivered by a single presenter to camera.', context: 'Topic: [topic]. Audience: [audience]. Length: [n] seconds. No jokes that depend on timing, no sentence longer than 15 words, no bracketed asides.', format: 'Plain script with one sentence per line. Open with the point, not with a greeting. End with one specific action.' },
  },
  synthesia: {
    tagline: 'Training video at company scale',
    description: 'Synthesia is built for internal training and compliance video: stock avatars, brand templates, and updating a video by editing the script rather than reshooting.',
    strengths: ['Updating a video by editing text', 'Producing the same course in many languages', 'Meeting brand and accessibility requirements out of the box'],
    tips: ['Write the script in short paragraphs mapped to slides. The tool splits on structure, so structure the script.', 'Keep the sentence that will need updating on its own line. Regenerating one line is cheap and regenerating a scene is not.'],
    prompt: { title: 'Training module script', role: 'You write compliance training that people can pass a quiz on afterwards.', context: 'Topic: [topic]. Learners: [role]. Duration: [n] minutes. Every claim must be actionable. Cut anything that only exists to fill time.', format: 'Numbered scenes. Each scene: on screen text under 10 words, spoken script under 60 words, and one quiz question with the answer.' },
  },
  descript: {
    tagline: 'Edit video by editing the transcript',
    description: 'Descript transcribes your recording and lets you cut the video by deleting words. Filler word removal, studio sound and voice cloning for corrections are built in.',
    strengths: ['Cutting a talking head recording quickly', 'Removing filler words across a whole recording at once', 'Fixing a misspoken line without re recording'],
    tips: ['Record a clean take of your name and any proper nouns first. It gives the transcript something to anchor on.', 'Do the filler removal pass before the content edit. Cutting content around filler you will delete anyway is wasted work.'],
    prompt: { title: 'Turn a transcript into an edit list', role: 'You are an editor marking cuts, not rewriting the speaker.', context: 'Here is a transcript with timestamps: [paste]. Mark every section that repeats a point, wanders off topic, or restarts a sentence. Do not change the speaker\'s wording.', format: 'Table: start, end, reason, keep or cut. Then the estimated runtime after cuts.' },
  },
  captions: {
    tagline: 'Short form video finished on a phone',
    description: 'Captions handles the mechanics of vertical video: burned in subtitles, eye contact correction, background removal and framing, without a desktop editor.',
    strengths: ['Styled subtitles that people actually read', 'Correcting eye line when you read from a script', 'Producing a finished vertical clip on a phone'],
    tips: ['Pick one subtitle style and keep it. Recognisable subtitles do more for a channel than any single video.', 'Write the first line of your script to work with the subtitle on screen. Most viewers read before they listen.'],
    prompt: { title: 'Hook first script', role: 'You write vertical video scripts where the first three seconds decide everything.', context: 'Topic: [topic]. Length: [n] seconds. Open with the most surprising specific fact, not with context. No introduction, no asking people to subscribe.', format: 'Line per line, each under 12 words so it fits one subtitle card. Mark the first line as HOOK.' },
  },
  'opus-clip': {
    tagline: 'Long video cut into shorts automatically',
    description: 'OpusClip scans a long recording, picks the segments most likely to work standalone, and reframes them vertically with subtitles. It scores each clip so you can triage.',
    strengths: ['Finding usable moments in a long recording', 'Reframing to vertical while keeping the speaker centred', 'Producing a batch of candidates to choose from'],
    tips: ['Ignore the score and watch the first two seconds of each clip. The score measures structure, not whether the opening lands.', 'Feed it recordings with clear topic changes. Meandering conversation produces clips that start mid thought.'],
    prompt: { title: 'Pick the moments before you cut', role: 'You are a producer scanning a transcript for standalone moments.', context: 'Transcript with timestamps: [paste]. Find segments between 20 and 60 seconds that make sense with no setup and end on a complete thought.', format: 'Ranked list: timestamps, the opening line verbatim, and one sentence on why it stands alone. Ten candidates maximum.' },
  },
  'stable-audio': {
    tagline: 'Loops and effects rather than songs',
    description: 'Stable Audio generates instrumental beds, loops and sound effects with licence terms aimed at commercial use. It is a library replacement more than a songwriting tool.',
    strengths: ['Background beds for video at a specified length', 'Sound effects described in plain words', 'Loopable sections for games and interfaces'],
    tips: ['State the exact duration and whether it must loop. Trimming a generated track usually breaks the musical phrase.', 'Describe instruments and tempo rather than genre. Genre labels pull in vocal and structure conventions you did not ask for.'],
    prompt: { title: 'Background bed to length', role: 'Instrumental bed for [type of video]', context: 'Instruments: [list]. Tempo: [n] bpm. No vocals, no dramatic build, no ending flourish. Energy stays flat so dialogue can sit on top', format: 'Exactly [n] seconds, seamless loop, mixed with headroom for voice over' },
  },
  whisper: {
    tagline: 'The transcription baseline everyone builds on',
    description: 'Whisper is OpenAI\'s open weight speech to text model, accurate across many languages and free to run locally. Most transcription products are Whisper with a interface on top.',
    strengths: ['Multilingual transcription with no per minute cost', 'Running offline on sensitive recordings', 'Generating subtitle files with timestamps'],
    tips: ['Pass an initial prompt containing your proper nouns and jargon. It is the cheapest accuracy gain available.', 'Split long audio on silence rather than on fixed intervals. Cutting mid word costs you the word on both sides.'],
    prompt: { title: 'Clean up a raw transcript', role: 'You are correcting a machine transcript, not rewriting the speaker.', context: 'Raw transcript: [paste]. Fix punctuation, sentence boundaries and obvious mishearings of these terms: [your jargon list]. Keep every word the speaker actually said.', format: 'Corrected transcript with speaker labels. Then a list of every change you made that was not punctuation.' },
  },
  assemblyai: {
    tagline: 'Speech to text with the analysis attached',
    description: 'AssemblyAI wraps transcription in an API that also does speaker separation, topic detection and summarisation, so you get structured output rather than a wall of text.',
    strengths: ['Separating who said what in a multi speaker recording', 'Summaries and topics returned with the transcript', 'Production API with predictable latency'],
    tips: ['Turn on speaker diarisation for anything with more than one voice. Adding it afterward means transcribing twice.', 'Send a custom vocabulary list with every request. Domain terms are where generic models lose accuracy.'],
    prompt: { title: 'Structure a diarised transcript', role: 'You turn a diarised transcript into something someone can act on.', context: 'Transcript with speaker labels: [paste]. Identify what each speaker committed to and any decision that was reached. Ignore small talk entirely.', format: 'Table: speaker, commitment, deadline if stated. Then a decisions list. Then anything raised but left open.' },
  },
  cartesia: {
    tagline: 'Speech fast enough for conversation',
    description: 'Cartesia targets very low latency text to speech, which is what makes a voice agent feel like a conversation rather than a phone menu. Voice cloning works from a short sample.',
    strengths: ['Latency low enough for real time voice agents', 'Streaming speech as the text arrives', 'Cloning a voice from a short sample'],
    tips: ['Stream the model output into the speech API sentence by sentence. Waiting for the full response is where perceived latency comes from.', 'Write agent responses short. In voice, a long paragraph is a wall the user cannot skim past.'],
    prompt: { title: 'Voice agent response style', role: 'You are speaking, not writing. The listener cannot re read you.', context: 'Answer questions about [domain]. Keep every response under three sentences. If the answer needs more, give the headline and ask whether they want the detail.', format: 'Plain spoken sentences. No lists, no markdown, no numbers over four digits read as digits. Spell out abbreviations the first time.' },
  },
  murf: {
    tagline: 'Voice over for corporate video',
    description: 'Murf offers a large library of studio voices with per word timing, pitch and emphasis controls, aimed at teams producing narration for training and marketing.',
    strengths: ['Adjusting emphasis and pace word by word', 'Syncing narration to an existing video timeline', 'A consistent house voice across many videos'],
    tips: ['Fix pacing with the timing controls rather than by rewriting the script. The script is usually fine and the default pace is not.', 'Audition three voices on your actual first paragraph, not on the demo text. Demo text is chosen to flatter.'],
    prompt: { title: 'Narration script with timing marks', role: 'You write narration that has to fit a fixed video length.', context: 'Video length: [n] seconds. Sections and their durations: [list]. Write narration that fits each section when read at a measured pace, with a beat of silence at each transition.', format: 'Section heading, target seconds, then the script. Mark pauses with a slash. Keep sentences under 14 words.' },
  },
  'play-ht': {
    tagline: 'Voice cloning behind an API',
    description: 'PlayAI provides text to speech and voice cloning through an API aimed at product teams, with voice agent tooling layered on top.',
    strengths: ['Cloning a brand voice for use in a product', 'Streaming speech from an API', 'Consistent delivery across thousands of generations'],
    tips: ['Get written consent before cloning anyone\'s voice, and keep the record. This is the part that becomes a problem later, not the technology.', 'Normalise numbers, dates and units in text before sending. Every TTS system reads 1/2 differently than you expect.'],
    prompt: { title: 'Normalise text for speech', role: 'You prepare text so a speech engine reads it the way a person would.', context: 'Rewrite the text below so every number, date, currency amount, abbreviation and URL is spelled out as spoken words. Change nothing else.\n\nText: [paste]', format: 'The rewritten text only. No commentary, no explanation of what you changed.' },
  },
  typecast: {
    tagline: 'Emotional Korean voices with character',
    description: 'Typecast focuses on expressive character voices with fine emotional control, and its Korean coverage is deeper than most international tools.',
    strengths: ['Korean narration that carries emotion', 'Distinct character voices for content series', 'Adjusting emotion and intensity per line'],
    tips: ['Set emotion per line rather than per project. One emotional setting across a whole script flattens the delivery.', 'Write Korean punctuation deliberately. The engine uses commas and endings to decide where the sentence rises and falls.'],
    prompt: { title: 'Line by line delivery direction', role: 'You are directing a voice performance line by line.', context: 'Script: [paste]. For each line, decide the emotion and the intensity from 1 to 5, based on what the line is doing in the scene rather than on its words alone.', format: 'Table: line number, text, emotion, intensity, and one note on where the emphasis falls.' },
  },
  'adobe-podcast': {
    tagline: 'Making a bad recording usable',
    description: 'Adobe Podcast\'s enhance feature removes room echo and background noise and pushes speech toward a studio sound, which rescues recordings made on the wrong equipment.',
    strengths: ['Removing room reverb from an untreated space', 'Making phone and laptop mic audio listenable', 'Levelling volume across multiple speakers'],
    tips: ['Run it once at full strength and compare against the original. Over processing turns speech into something metallic.', 'Fix the room before the software. A blanket behind the microphone beats any enhancement pass.'],
    prompt: { title: 'Decide what to fix before processing', role: 'You are diagnosing an audio problem before reaching for a tool.', context: 'Recording conditions: [describe room, mic, distance]. Problems heard: [describe]. Tell me which of these are fixable in post and which need a re record.', format: 'Two lists: fixable in post with the order to fix them, and needs re recording with what to change. Be blunt about the second list.' },
  },
  moises: {
    tagline: 'Pulling a track apart into its instruments',
    description: 'Moises separates a mixed recording into vocals, drums, bass and other stems, and adds tempo and key detection plus pitch shifting. Musicians use it to practise and to remix.',
    strengths: ['Isolating vocals or a single instrument from a mix', 'Changing key or tempo without wrecking the audio', 'Producing a backing track by removing one part'],
    tips: ['Separate before you change tempo. Doing it the other way round bakes stretching artefacts into every stem.', 'Expect artefacts on dense mixes. Separation works best on recordings with space in them.'],
    prompt: { title: 'Plan a practice session around stems', role: 'You are a practice coach working from a specific recording.', context: 'Song: [song]. Instrument I play: [instrument]. Level: [level]. The stems available are vocals, drums, bass and other. Build a practice plan using them.', format: 'Session plan in numbered steps, each with which stems to mute, the tempo to use, and how long to spend before moving on.' },
  },
  codex: {
    tagline: 'A coding agent that runs in the cloud',
    description: 'OpenAI\'s Codex works on tasks in a sandboxed environment with your repository attached, so several tasks can run in parallel while you do something else. A CLI and IDE extension share the same agent.',
    strengths: ['Running several independent tasks at once', 'Working through a task without holding your terminal', 'Producing a reviewable pull request rather than a patch'],
    tips: ['Give each parallel task a genuinely independent scope. Two agents editing the same file produces two conflicting branches.', 'Put setup commands in the environment configuration. An agent that cannot install dependencies cannot run your tests.'],
    prompt: { title: 'Scoped task for an async agent', role: 'You are completing one scoped task without asking follow up questions.', context: 'Task: [task]. Files in scope: [list]. Out of scope: everything else. Setup: [commands to install and test]. If the task turns out to require changes outside the scope, stop and explain instead of expanding.', format: 'A branch with small commits, the test output pasted in the summary, and a list of anything you deliberately did not touch.' },
  },
  'gemini-cli': {
    tagline: 'An open source agent in your terminal',
    description: 'Gemini CLI is Google\'s open source terminal agent with a generous free tier, built on the same large context window as Gemini. It reads files, runs commands and edits in place.',
    strengths: ['A capable free tier for individual developers', 'Large context for reading an unfamiliar repository', 'Extending behaviour through MCP servers'],
    tips: ['Add a project context file at the repo root. It is read on every session and saves you repeating conventions.', 'Approve commands individually the first few times. Auto approving early is how an agent deletes something you needed.'],
    prompt: { title: 'Orient in an unfamiliar repository', role: 'You are reading this codebase before changing anything.', context: 'I need to make this change: [change]. First map how the relevant part works today: entry points, where the logic lives, what tests cover it. Do not edit anything yet.', format: 'A short map with file paths, then the change in three or fewer steps, then what you are unsure about.' },
  },
  cline: {
    tagline: 'An open agent inside VS Code',
    description: 'Cline is an open source VS Code agent that brings your own model key, showing every file read and command run before it happens. Transparency is the point.',
    strengths: ['Seeing exactly what the agent is about to do', 'Using whichever model you already pay for', 'Extending through MCP servers'],
    tips: ['Use plan mode first and act mode second. The split exists because approving a plan is cheaper than reverting a change.', 'Watch the context cost in the status bar. Large repositories get expensive quietly.'],
    prompt: { title: 'Plan mode brief', role: 'You are in planning mode. You read and propose, you do not edit.', context: 'Goal: [goal]. Read what you need, then propose the change. Tell me the blast radius: what else touches these files and what could break.', format: 'Files to change with a one line reason each, ordered by dependency. Then a risks section. Wait for approval.' },
  },
  aider: {
    tagline: 'Pair programming that commits as it goes',
    description: 'Aider runs in the terminal, edits files directly and makes a git commit for every change, so undoing a bad step is one revert. It is model agnostic and open source.',
    strengths: ['A clean git history you can bisect through', 'Working with whichever model you prefer', 'Small focused edits rather than sweeping rewrites'],
    tips: ['Add only the files relevant to the task. Aider sends what you add, so a wide file list is a wide bill.', 'Use the repository map for orientation and explicit file adds for the edit. The map is for finding, not for changing.'],
    prompt: { title: 'One commit sized change', role: 'You make one change that fits in one commit.', context: 'Change: [change]. Files added to the session are the only ones in scope. If the change needs another file, ask for it rather than working around it.', format: 'The edit, then a commit message in Conventional Commits format. No refactoring that was not asked for.' },
  },
  continue: {
    tagline: 'Bring your own model to your IDE',
    description: 'Continue is an open source IDE extension that connects to any model, including one running locally, and lets you define custom commands. It is the configurable option.',
    strengths: ['Running entirely against a local model', 'Defining reusable custom commands for your team', 'Working the same way in VS Code and JetBrains'],
    tips: ['Write your team conventions as custom commands rather than pasting them each time. That is the whole point of the tool.', 'Point a local model at completion and a hosted model at chat. Latency matters for one and reasoning matters for the other.'],
    prompt: { title: 'A reusable review command', role: 'You review a diff against this team\'s written conventions.', context: 'Conventions: [paste your rules]. Diff: {{{ diff }}}. Only report violations of the written conventions. Do not comment on style preferences that are not written down.', format: 'One line per violation: file, line, which rule, and the minimal fix. If there are none, reply with the single word clean.' },
  },
  bolt: {
    tagline: 'A full stack app that runs in the browser',
    description: 'Bolt builds and runs a complete project inside the browser, including installing packages and starting a dev server, then deploys it. There is no local setup at all.',
    strengths: ['Going from prompt to a running app with no setup', 'Iterating on a live preview', 'Deploying straight from the same window'],
    tips: ['Name your stack in the first message. Changing framework later means it rebuilds everything and you pay for it twice.', 'Ask for one feature per turn. Large multi feature requests are where it starts breaking what already worked.'],
    prompt: { title: 'First message that sets the stack', role: 'Build a working app. Do not scaffold anything I did not ask for.', context: 'App: [what it does]. Stack: [framework, styling, data layer]. Pages needed: [list]. No authentication, no analytics, no landing page unless I ask.', format: 'A running app with the pages listed. Show me the file tree before you start writing.' },
  },
  lovable: {
    tagline: 'From idea to deployed app with a database',
    description: 'Lovable generates a full application with Supabase wired in for data and authentication, and deploys it. It is aimed at people shipping a product rather than a prototype.',
    strengths: ['Authentication and database connected without setup', 'A deployed URL from the first session', 'Editing through conversation rather than code'],
    tips: ['Design your data model in the first prompt. Changing table structure after twenty screens exist is the expensive path.', 'Read the generated database policies before you launch. Row level security defaults are where these projects leak.'],
    prompt: { title: 'Data model first', role: 'You are designing the data before the screens.', context: 'App: [what it does]. Users: [types of user]. Before building any UI, propose the tables, their columns, the relationships and the row level security policy for each.', format: 'Tables with columns and types, then relationships, then one security policy per table in plain words. Wait for approval before building.' },
  },
  'replit-agent': {
    tagline: 'Build, run and host in one place',
    description: 'Replit Agent builds an application inside Replit\'s cloud environment, where it can run the code, read the errors and host the result. Everything happens in the browser.',
    strengths: ['Immediate hosting with a shareable URL', 'The agent seeing real runtime errors', 'A database and secrets store already attached'],
    tips: ['Let it run the app and read the error itself. Pasting a screenshot of an error is strictly worse than letting it look.', 'Use the checkpoints. Rolling back to a working state is faster than debugging a change that went wrong.'],
    prompt: { title: 'Build then verify', role: 'You build it, run it and confirm it works before telling me it is done.', context: 'Feature: [feature]. After building, start the app, exercise the feature, and paste what you saw. If it errors, fix it and run again before reporting.', format: 'What you built, the output of the run, and anything still broken. Do not report success without a run.' },
  },
  devin: {
    tagline: 'An autonomous engineer for repetitive work',
    description: 'Devin runs long multi step engineering tasks with its own environment and browser, and is priced for teams handing off migrations and backlog work rather than for individual sessions.',
    strengths: ['Large mechanical migrations across many files', 'Running many tasks in parallel', 'Working through a backlog of small well defined tickets'],
    tips: ['Give it work that is repetitive and verifiable. Ambiguous design decisions are where autonomous agents burn hours.', 'Provide a runnable test suite. Without one there is nothing telling the agent when it is finished.'],
    prompt: { title: 'A migration with an acceptance test', role: 'You are performing a mechanical migration. You do not redesign anything.', context: 'Migrate [from] to [to] across the repository. The pattern is: [describe the transformation with one before and after example]. Acceptance: [test command] passes and no behaviour changes.', format: 'One pull request per module, each passing the test command. List any file where the pattern did not apply and explain why.' },
  },
  'jetbrains-ai': {
    tagline: 'AI that understands the IDE\'s own model of your code',
    description: 'JetBrains AI Assistant works on top of the IDE\'s existing static analysis, so its refactoring suggestions are grounded in a real symbol index rather than in text similarity.',
    strengths: ['Refactoring that respects actual references', 'Explaining unfamiliar code with the type information attached', 'Generating tests that match the project structure'],
    tips: ['Use the built in refactorings for anything mechanical and the AI for anything that needs judgement. Mixing the two loses you the safety of the first.', 'Select the exact scope before asking. It reasons about your selection, so a vague selection gives a vague answer.'],
    prompt: { title: 'Refactor with the references in view', role: 'You refactor using the actual call sites, not assumptions about them.', context: 'Refactor [class or method] to [goal]. Check every reference the IDE reports before proposing. Flag any call site where the change alters behaviour rather than just shape.', format: 'The proposed signature, then the list of call sites and what changes at each, then the risky ones separately.' },
  },
  'amazon-q': {
    tagline: 'A developer assistant that knows your AWS account',
    description: 'Amazon Q Developer answers with awareness of your AWS resources, scans for security issues, and runs large framework upgrades as a managed transformation.',
    strengths: ['Answering questions about your own AWS resources', 'Automated Java and .NET version upgrades', 'Security scanning integrated into the IDE'],
    tips: ['Use the transformation feature for framework upgrades rather than asking chat to do it file by file. It is a different and better code path.', 'Ask it to cite the specific AWS service limit or policy it is relying on. Cloud answers age quickly.'],
    prompt: { title: 'Review infrastructure against a requirement', role: 'You review infrastructure against stated requirements, citing the specific setting each time.', context: 'Requirement: [requirement, for example encryption at rest everywhere]. Check the relevant resources in this account and report the actual configured value, not the default.', format: 'Table: resource, current setting, meets requirement or not, and the exact change needed. Order by risk.' },
  },
  tabnine: {
    tagline: 'Completion that can run behind your firewall',
    description: 'Tabnine offers on premise and air gapped deployment with models that can be trained on your own codebase, which is why it survives in regulated environments.',
    strengths: ['Running fully on premise with no external calls', 'Learning your codebase\'s own patterns', 'Provenance guarantees on training data'],
    tips: ['Train on your own repositories if the plan allows it. Generic completion in a house specific codebase is the worst of both worlds.', 'Set the context scope to the current project only in a monorepo. Cross project suggestions are usually wrong here.'],
    prompt: { title: 'Follow the house pattern', role: 'You write code that matches this codebase\'s existing patterns, even where they differ from common practice.', context: 'Here is how we do [pattern, for example error handling] today: [paste two examples]. Write [what you need] following exactly this pattern. Do not modernise it.', format: 'Code only, matching the examples in naming, structure and error handling. Note separately if you think the pattern is wrong.' },
  },
  qodo: {
    tagline: 'Tests and reviews as the main event',
    description: 'Qodo focuses on test generation and pull request review rather than on writing features, analysing behaviour and coverage gaps to suggest the tests that are actually missing.',
    strengths: ['Finding the untested branch rather than adding another happy path test', 'Structured pull request review with suggested changes', 'Raising coverage on legacy code'],
    tips: ['Point it at the coverage report, not at the file. Coverage tells it where the gaps are and the file alone does not.', 'Reject generated tests that only assert the implementation. A test that mirrors the code catches nothing.'],
    prompt: { title: 'Tests for what is not covered', role: 'You write tests for behaviour, never for implementation detail.', context: 'File: [file]. Coverage report shows these lines uncovered: [paste]. Write tests that exercise the uncovered behaviour. If a line is unreachable, say so instead of contriving a test.', format: 'Tests in the existing framework, one behaviour per test, names describing the behaviour. List anything you judged unreachable.' },
  },
  coderabbit: {
    tagline: 'A reviewer that reads every pull request',
    description: 'CodeRabbit comments on pull requests automatically with line level feedback and a summary, catching the mechanical issues before a human reviewer opens the diff.',
    strengths: ['Consistent first pass review on every pull request', 'Line level comments with suggested edits', 'Learning which comments your team dismisses'],
    tips: ['Configure the rules to your team\'s conventions early. An unconfigured reviewer generates noise and gets muted.', 'Treat it as the first pass, not the only one. It catches mechanical issues and misses design ones.'],
    prompt: { title: 'What the bot should not comment on', role: 'You are writing a review configuration, not a review.', context: 'Our team already enforces [linter, formatter] in CI. Our conventions are: [list]. Write the review scope: what the automated reviewer should flag and what it must stay silent about.', format: 'Two lists, flag and ignore, each item one line. Then three example comments that would be useful and three that would be noise.' },
  },
  warp: {
    tagline: 'A terminal that can do the work itself',
    description: 'Warp rebuilds the terminal with structured command blocks and an agent that can run multi step operations, read the output and correct itself.',
    strengths: ['Recalling and sharing a command you ran last month', 'Multi step operations with the agent reading each result', 'Explaining an error message in place'],
    tips: ['Let the agent read the failure output rather than describing it. The terminal is the one place where evidence is already right there.', 'Require confirmation for anything destructive. An agent with an unconfirmed rm is a bad afternoon.'],
    prompt: { title: 'Diagnose before you change', role: 'You diagnose before you change anything, and you never run a destructive command without asking.', context: 'Symptom: [what is wrong]. Investigate with read only commands first. Tell me what you found before proposing a fix.', format: 'Commands you ran and what each showed, then the diagnosis, then the proposed fix as a command I have to approve.' },
  },
  'agent-qa': {
    tagline: 'Natural language regression tests with reviewable evidence',
    description: 'Agent QA runs web, mobile and desktop application tests from natural language through its CLI or MCP server. The FSL-1.1-ALv2 source-available package has no software fee for permitted use and converts to Apache-2.0 after two years; configured model, browser or device providers may charge separately.',
    strengths: ['Repeating application journeys without hand-written test scripts', 'Retaining execution memory when the interface changes', 'Capturing steps, screenshots, logs and results for review'],
    tips: ['State the starting URL, user role and expected outcome. A concrete journey is easier to verify than a broad instruction to test everything.', 'Use dedicated test credentials and data. Do not place production secrets in a test task or committed configuration.'],
    prompt: { title: 'Run a regression journey with evidence', role: 'Act as a QA engineer testing the application through the user interface.', context: 'Start at [URL or app]. As [test user role], complete this journey: [steps]. The expected outcome is [observable result]. Use only the supplied test account and stop before any destructive or irreversible action.', format: 'Report each check as pass or fail, include the observed result, and retain screenshots and logs for any failed step.' },
  },
  manus: {
    tagline: 'An agent that hands back a finished artefact',
    description: 'Manus runs long autonomous sessions in its own virtual machine, browsing, writing code and producing a deliverable such as a report, a spreadsheet or a small site.',
    strengths: ['Multi hour research that ends in a document', 'Browsing and gathering data without supervision', 'Producing a working artefact rather than instructions'],
    tips: ['Describe the deliverable in detail, including its format and length. Vague goals produce long sessions with disappointing endings.', 'Give it a stopping condition. Autonomous agents optimise for continuing.'],
    prompt: { title: 'Deliverable defined up front', role: 'You are producing one specific artefact. The research exists to serve it.', context: 'Deliverable: [exact format, for example a 6 page PDF with 3 charts]. Question it answers: [question]. Sources to prefer: [types]. Stop when the deliverable is complete, not when the topic is exhausted.', format: 'The artefact itself, plus a source list with dates. Flag anything you could not verify rather than omitting it.' },
  },
  genspark: {
    tagline: 'One agent, many output formats',
    description: 'Genspark bundles search, slide generation, spreadsheets and even automated phone calls into one agent, so a research question can end as a deck without a handoff.',
    strengths: ['Research that ends as a deck or a sheet', 'Comparing options with sources attached', 'Switching output format without starting again'],
    tips: ['Say what the output should be before the research starts. Reformatting afterward loses the structure it built.', 'Check the citations on comparison tables. Aggregated comparisons are where errors hide most comfortably.'],
    prompt: { title: 'Research straight into a deck', role: 'You are producing a decision deck, not a research summary.', context: 'Decision: [decision to be made]. Options: [list]. Criteria: [list]. Audience: [who decides]. Every slide must move the decision forward.', format: '[n] slides. One claim per slide as the headline, evidence below, source cited. Final slide is a recommendation with its main risk.' },
  },
  dify: {
    tagline: 'Building LLM apps without a framework',
    description: 'Dify gives you a visual builder for retrieval augmented apps and agent workflows, with prompt versioning, evaluation and logs. It self hosts, which matters for private data.',
    strengths: ['Building a retrieval app without writing glue code', 'Versioning prompts and comparing outputs', 'Self hosting alongside your own data'],
    tips: ['Get retrieval quality right before touching the prompt. Most bad answers in these apps are retrieval failures wearing a prompt costume.', 'Use the logs to build your evaluation set. Real user questions beat questions you invented.'],
    prompt: { title: 'A grounded answer node', role: 'You answer only from the retrieved context below.', context: 'Retrieved context:\n{{context}}\n\nUser question: {{query}}\n\nIf the context does not contain the answer, say so and suggest what to search for instead. Never answer from general knowledge.', format: 'Two or three sentences, then the source titles used. If nothing was relevant, return only the not found message.' },
  },
  flowise: {
    tagline: 'Chains and agents on a canvas',
    description: 'Flowise is an open source node editor for building chains, agents and retrieval pipelines, deployable as an API or an embeddable chat widget.',
    strengths: ['Prototyping a retrieval pipeline visually', 'Deploying a flow as an API endpoint', 'Running the whole thing on your own server'],
    tips: ['Test each node in isolation before connecting them. A broken chain gives you one unhelpful error at the end.', 'Export the flow as JSON into git. The canvas is for editing and the file is for reviewing.'],
    prompt: { title: 'Specify the chain before wiring it', role: 'You are specifying a chain for someone to wire on a canvas.', context: 'Goal: [what the flow should do]. Inputs: [what arrives]. Data sources: [list]. Constraints: [latency or cost limits].', format: 'Nodes in order, each with its type, key settings and what it passes on. Mark where you would add a fallback and why.' },
  },
  gumloop: {
    tagline: 'Automation with a model in the middle',
    description: 'Gumloop builds workflows where the interesting step is an AI judgement rather than a rule, and runs them across hundreds of rows at once.',
    strengths: ['Running a judgement step across a large list', 'Scraping and enriching data in the same flow', 'Automations where the rule cannot be written as a condition'],
    tips: ['Test the AI step on ten rows before running a thousand. A prompt that is 90 percent right is 100 wrong rows.', 'Constrain the AI step to a fixed set of outputs. Free text in the middle of an automation breaks whatever comes next.'],
    prompt: { title: 'A judgement step that cannot go off script', role: 'You classify. You only ever return one of the allowed values.', context: 'Allowed values: [list]. Input: {{input}}. Decide based on [the criterion]. If the input is empty or unreadable, return the value unknown.', format: 'One allowed value. Nothing else. No punctuation, no explanation, no quotation marks.' },
  },
  gamma: {
    tagline: 'Decks that do not look like a template',
    description: 'Gamma turns an outline into a presentation, document or webpage with layouts that adapt to the content, and it exports to the formats other people expect.',
    strengths: ['An outline becoming a formatted deck in one step', 'Layouts that adapt instead of forcing content into boxes', 'The same content as a deck, a doc or a page'],
    tips: ['Give it a real outline with your own headlines. Give it a topic and you get a generic deck about that topic.', 'One idea per card. The generator follows your structure, so a card with three ideas stays a card with three ideas.'],
    prompt: { title: 'Outline written for a generator', role: 'You are writing the outline a deck generator will build from.', context: 'Topic: [topic]. Audience: [audience]. Length: [n] cards. Write the headline for each card as a complete claim, not as a label. Under each, list the two or three supporting points and note what visual belongs there.', format: 'Numbered cards. Headline as a full sentence. Bullets under 12 words. Visual note in brackets.' },
  },
  napkin: {
    tagline: 'Text turned into a diagram you can edit',
    description: 'Napkin reads a paragraph and proposes diagrams that fit its logic, returning editable vector graphics rather than images. It removes the drawing step from explaining.',
    strengths: ['Turning an explanation into a diagram automatically', 'Editable vector output for slides and documents', 'Offering several visual framings of the same text'],
    tips: ['Write the paragraph so the relationships are explicit. It visualises the logic you wrote, not the logic you meant.', 'Pick the diagram that matches your argument, not the one that looks best. A pretty wrong diagram is worse than plain text.'],
    prompt: { title: 'Write text that visualises well', role: 'You are writing a paragraph that will be turned into a diagram.', context: 'Explain [concept] in one paragraph. Make every relationship explicit: what causes what, what contains what, what comes before what. Avoid metaphor.', format: 'One paragraph under 90 words. Each sentence states one relationship. Name the entities consistently throughout.' },
  },
  elicit: {
    tagline: 'Literature review with the data extracted',
    description: 'Elicit searches academic papers and pulls specified fields out of each one into a table, which turns a systematic review from weeks of reading into a structured pass.',
    strengths: ['Extracting the same fields across many papers', 'Screening a large set of papers quickly', 'Building a comparison table from the literature'],
    tips: ['Define your extraction columns before you search. Deciding what matters after you have 200 papers is how reviews stall.', 'Spot check the extraction against the original paper. Extraction errors are quiet and they compound.'],
    prompt: { title: 'Define the extraction before the search', role: 'You are designing a systematic extraction, not summarising a field.', context: 'Research question: [question]. Inclusion criteria: [criteria]. Exclusion criteria: [criteria]. Propose the columns to extract from each paper so the resulting table answers the question directly.', format: 'Columns with a one line definition each and what to record when the paper does not report it. Then the search terms you would use.' },
  },
  consensus: {
    tagline: 'What the body of evidence actually says',
    description: 'Consensus searches peer reviewed papers and shows how they distribute across yes, no and unclear on a specific question, which surfaces the shape of the evidence rather than one study.',
    strengths: ['Seeing whether findings agree or conflict', 'Finding the meta analyses on a question', 'Checking a claim against peer reviewed work quickly'],
    tips: ['Ask a yes or no question. The tool is built around that shape and open questions return a weaker result.', 'Look at sample sizes and study design before the consensus meter. Ten small studies are not a settled question.'],
    prompt: { title: 'Frame the question for evidence search', role: 'You turn a vague question into one the literature can answer.', context: 'I want to know: [vague question]. Rewrite it as three specific yes or no questions with the population, intervention and outcome named. Then say which one is closest to my original intent.', format: 'Three questions, each in one line. Then one paragraph on which to search first and what a weak answer would look like.' },
  },
  otter: {
    tagline: 'Meeting notes that arrive on their own',
    description: 'Otter joins meetings from your calendar, transcribes with speaker labels, and produces a summary with action items. It works across the common conferencing platforms.',
    strengths: ['Automatic attendance and transcription of scheduled calls', 'Action items extracted with owners', 'Searchable archive of every meeting'],
    tips: ['Tell participants it is recording. This is a legal requirement in many places and a trust requirement everywhere.', 'Correct the speaker names once early. Every later summary inherits the labels from the transcript.'],
    prompt: { title: 'Rewrite a summary into commitments', role: 'You are extracting commitments, not summarising conversation.', context: 'Meeting transcript: [paste]. Pull out only what someone said they would do, who said it, and when they said it would happen. Ignore anything discussed without a commitment.', format: 'Table: owner, commitment, date. Then a short list of things that need a decision and currently have no owner.' },
  },
  granola: {
    tagline: 'Notes without a bot in the meeting',
    description: 'Granola captures system audio locally and enhances the notes you typed yourself rather than joining as a visible participant. Nobody in the call sees a recorder.',
    strengths: ['No bot appearing in the participant list', 'Enhancing your own notes rather than replacing them', 'Working across any call that plays through your machine'],
    tips: ['Type sparse notes during the call anyway. The tool amplifies what you flagged, so what you flag decides the output.', 'Write your questions during the call as notes. They become the structure of the summary afterward.'],
    prompt: { title: 'Turn sparse notes into a brief', role: 'You expand my shorthand using the transcript, without inventing anything I did not note.', context: 'My notes during the call: [paste]. Full transcript: [paste]. Expand each of my notes using what was actually said. If a note has no support in the transcript, mark it unverified.', format: 'One section per note, expanded in two or three sentences. Unverified notes listed separately at the end.' },
  },
  glean: {
    tagline: 'Search across everything the company uses',
    description: 'Glean indexes your company\'s tools and answers questions from them while respecting each user\'s existing permissions, so the answer changes depending on who is asking.',
    strengths: ['Answers drawn from documents across many tools', 'Permission aware so nobody sees what they should not', 'Finding the person who owns a topic, not just the document'],
    tips: ['Ask who owns something as readily as what something is. Finding the right person is often the faster path.', 'Report stale documents when you find them. The index reflects your knowledge base, including its rot.'],
    prompt: { title: 'Find the current answer and its owner', role: 'You answer from company sources and always name the source and its age.', context: 'Question: [question]. Prefer the most recently updated source. If two sources conflict, show both with their dates and name the likely owner of each.', format: 'Answer in two sentences. Then sources with last updated dates. Then who to ask if this needs confirming.' },
  },
  'copilot-studio': {
    tagline: 'Agents built on top of company systems',
    description: 'Copilot Studio is Microsoft\'s low code builder for agents that connect to internal data and act on it, deployed into Teams, SharePoint or a website.',
    strengths: ['Connecting an agent to existing enterprise systems', 'Deploying into Teams where people already work', 'Governance and audit that a compliance team accepts'],
    tips: ['Define the escalation path before the happy path. The value of an internal agent is often in handing off cleanly.', 'Scope the knowledge sources narrowly at first. A broad index makes an agent that is confidently wrong about everything.'],
    prompt: { title: 'Agent scope and escalation', role: 'You handle only the topics listed below and hand off everything else immediately.', context: 'In scope: [list of topics]. Out of scope: everything else, including [name the tempting adjacent topics]. Knowledge sources: [list]. When out of scope or unsure, hand off to [team] with a summary.', format: 'Answer in under four sentences with the source named. When handing off, state the reason and what you have already gathered.' },
  },
}
