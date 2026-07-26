import type { ContentDict } from './types'

export const zhCN: ContentDict = {
  chatgpt: {
    tagline: '多数人上手的第一站',
    description:
      'OpenAI 的助手，在同一个对话里处理写作、分析、图像和代码。付费档位增加了偏推理的模型、文件上传，以及能对你自己的数据跑 Python 的沙箱。',
    strengths: ['把凌乱的笔记整理成能读的初稿', '对上传的表格直接跑 Python', '按需要在推理深度和速度之间切换'],
    tips: [
      '先说读者是谁，再说要写什么。设定读者比堆形容词更能改变结果。',
      '答案差一点的时候，别要求整篇重写，把你不满意的那一句原样引用出来指出问题。',
    ],
    prompt: {
      title: '为特定读者重写初稿',
      role: '你是一位做了十年编辑的人，专门把企业文档删到只剩真正会被读的部分。',
      context:
        '下面是写给 [读者，比如一位很忙的招聘负责人] 的初稿，它要经得起 30 秒的快速扫读。事实全部保留，只删掉那些只让作者显得好看的句子。\n\n初稿: [粘贴]',
      format: '先给修改后的初稿，再用简短列表说明删了什么、为什么删。不要开场白。',
    },
  },
  claude: {
    tagline: '长文档和稳当的推理',
    description:
      'Anthropic 的助手能读非常长的输入而不丢线索，适合合同、论文和大型代码库。Artifacts 会把代码和文档放在侧边面板里，方便你一直改下去。',
    strengths: ['在一个对话里抱住两百页文档', '跟完多步指令而不跑偏', '读起来像人写的，而不像模板'],
    tips: [
      '把长文档放前面，问题放最后。放在材料之后的指令会被更严格地执行。',
      '用 <rules>、<draft> 这类标签分区。结构越明确，回答越稳。',
    ],
    prompt: {
      title: '拿清单逐条审长文档',
      role: '你是一位只汇报文档写了什么的审阅者，不去猜它大概想说什么。',
      context:
        '<rules>[粘贴你的清单]</rules>\n<document>[粘贴文档]</document>\n\n对照每一条检查文档。文档没有提到的条目，直接写未提及，不要猜。',
      format: '三列表格: 条目、判定(符合 / 不符合 / 未提及)、以及作为判定依据的那一行原文。',
    },
  },
  gemini: {
    tagline: '接在谷歌搜索和 Workspace 上',
    description:
      '回答时会附上实时搜索结果，授权之后还能读 Gmail、Docs 和 Drive。上下文窗口很大，处理视频、长 PDF 和整个文件夹时占优。',
    strengths: ['带着最新搜索结果作答', '读完视频或长 PDF 只留下要点', '不切标签页就在 Docs 和 Gmail 里起草'],
    tips: [
      '让它说出来源和发表日期。时效性正是你用它的理由，所以要它拿日期来证明。',
      '处理 Workspace 任务时，文件名要和 Drive 里显示的一模一样。含糊指代会取错文档。',
    ],
    prompt: {
      title: '用带日期的来源核实一个说法',
      role: '你是一位研究助理，能分清哪些是有据可查的，哪些只是被反复转述的。',
      context:
        '要核实的说法: [说法]。找过去 12 个月内发表的一手来源。如果来源之间有分歧，把分歧原样呈现，不要取平均。',
      format: '先给一行结论，再用编号列表列出发布方、发表日期，以及决定结论的那一句话。',
    },
  },
  deepseek: {
    tagline: '低价换来的扎实推理',
    description:
      '以开放权重发布，在数学和代码上有上游水准，而走 API 的成本低得多。推理模式会在给出答案前先把过程摆出来。',
    strengths: ['有标准答案且需要看到步骤的题目', '预算紧张的大批量 API 处理', '把开放权重放到自己的机器上跑'],
    tips: [
      '有标准答案的任务开推理模式，开放式写作就关掉，那种场合它只会拖慢速度。',
      '答案错了就去读思考过程。出错的通常是某一个具体步骤，而不是整条思路。',
    ],
    prompt: {
      title: '边解边把过程摊开',
      role: '你是一位助教，评价你的是步骤是否清楚，而不是答得多快。',
      context: '题目: [题目]。分步求解。解完之后，挑一个边界情况试着把自己的答案推翻。',
      format: '步骤用编号列表，最终答案单独一行并以 ANSWER 开头，之后写边界情况的检验和结果。',
    },
  },
  llama: {
    tagline: '可以自己托管的开放权重',
    description:
      'Meta 用允许商用的许可发布权重，因此模型可以跑在你自己的内网里。当数据不允许离开公司时，这一点就是决定性的。',
    strengths: ['把敏感数据留在自己的服务器上', '针对一个窄领域做微调', '硬件成本付完之后费用可预期'],
    tips: [
      '怪模型质量差之前，先确认量化档位是否配得上你的显存。量化得糟糕的模型，看起来和训练得糟糕的模型一模一样。',
      '每次都带上系统提示。开放权重模型没有它会飘得厉害得多。',
    ],
    prompt: {
      title: '从自由文本里抽出结构化记录',
      role: '你是一个解析器。只输出数据，不作说明。',
      context:
        '从下面的文本里抽出全部 [对象，比如发票]。缺失的字段填 null。不要编造任何值。\n\n文本: [粘贴]',
      format: '只输出 JSON 数组。不要代码围栏，不要解释，不要末尾附言。',
    },
  },
  mistral: {
    tagline: '小而快的模型',
    description: '提供小体量的开放权重模型和托管 API，重点放在速度和低延迟上。需要欧洲数据驻留的团队，这本身就是选它的理由。',
    strengths: ['生产环境里低延迟返回', '面向工具调用的函数调用', '在普通硬件上也够用'],
    tips: [
      '选能通过你评测集的最小模型。一味往大了挑，是在给本来不需要的任务花钱。',
      '函数 schema 要定义得紧。参数描述含糊，是工具调用出错的主要原因。',
    ],
    prompt: {
      title: '把工单分进固定的分类',
      role: '你是一套分流系统。只从给定列表里选，不新造分类。',
      context: '分类: [列表]。工单: [粘贴]。都不匹配就返回 other。跨两类时，选客户会选的那个。',
      format: '一个 JSON 对象，键为 category、0 到 1 之间的 confidence，以及不超过 15 个词的 reason。',
    },
  },

  midjourney: {
    tagline: '默认审美最强的图像模型',
    description:
      '出来的图像有被构图过的感觉，而不是拼出来的，这是美术指导一直留着它的原因。用风格参考可以把一整组图锁在同一个调子上。',
    strengths: ['概念图和情绪板', '在多张图之间保持同一种视觉风格', '不用特意要求也能给到的光线和构图'],
    tips: [
      '像摄影师那样描述: 镜头、距离、光源。把形容词堆起来只会得到平庸的结果。',
      '先用风格参考把调子锁住，然后只换主体。整条提示词重写会把风格弄丢。',
    ],
    prompt: {
      title: '给产品图做美术指导',
      role: 'studio product photograph of [产品], shot by a still life photographer working for a skincare brand',
      context:
        'on brushed concrete, single soft window light from the left, shallow depth of field, muted sage and bone palette, nothing in frame competing with the product',
      format: '--ar 4:5 --style raw --stylize 250',
    },
  },
  dalle: {
    tagline: '图里的字能看清',
    description:
      '把文字画进图像这件事做得比多数模型稳。生成前会自动扩写提示词，而且它就在 ChatGPT 里，所以你靠对话修改，而不是改提示词字符串。',
    strengths: ['图中的招牌、标签和短标题', '通过对话逐轮修改', '把长句描述照字面执行'],
    tips: [
      '它会在后台扩写你的提示词。结果跑偏时，让它把扩写后的版本给你看，然后改那一版。',
      '要画进去的文字用引号括起来。不加引号的词会被当成描述。',
    ],
    prompt: {
      title: '标题清晰可读的海报',
      role: 'flat vector poster in the style of mid century transit advertising',
      context:
        'subject is [题材], two colour palette of deep teal and warm cream, generous margins, the headline reads exactly "[文案]" set in a bold condensed sans',
      format: 'square, no watermark, no text beyond the quoted headline',
    },
  },
  flux: {
    tagline: '开放权重也能做写实',
    description:
      '在皮肤、手和文字排版上比早前的开放模型稳定得多，权重可以下载到本地跑。它已经成了很多自建流程的默认底座。',
    strengths: ['手不畸形的写实人像', '本地运行，没有单张成本', '作为 LoRA 训练的底模'],
    tips: [
      '写完整句子，不要用逗号堆标签。它是用自然描述训练出来的。',
      '追求真实感就把 guidance 调低。调高会把画面推向那种塑料感的插画调。',
    ],
    prompt: {
      title: '写实人像拍摄说明',
      role: 'a documentary photograph of [对象], shot on 35mm film',
      context:
        'natural window light, slight grain, subject looking just off camera, cluttered workshop background thrown out of focus, colours slightly desaturated',
      format: '3:2 landscape, guidance 2.5, 28 steps',
    },
  },
  ideogram: {
    tagline: '不会拼错字的排版',
    description:
      '围绕图内文字渲染设计，所以 logo、海报和包装上的文案能看清。magic prompt 选项会替你补上没写的视觉细节。',
    strengths: ['logo 和文字标', '带真实文案的海报和包装', '不出拼写错误的短标语'],
    tips: [
      '要画进去的文字控制在五个词以内。再长的话，不管哪个模型都会开始掉字母。',
      '描述字体的性格，比如几何无衬线或者粗板衬线。点名真实字体不如描述来得可靠。',
    ],
    prompt: {
      title: '文字标探索',
      role: 'a minimal wordmark logo for a [行业] company',
      context:
        'the text reads exactly "[名称]", set in a geometric sans with tight letter spacing, single ink colour on off white, no icon, no gradient, no shadow',
      format: '1:1, flat vector, centred with generous whitespace',
    },
  },
  'stable-diffusion': {
    tagline: '可以拆开重装的流水线',
    description:
      '本地运行，吃 LoRA、ControlNet 和自定义检查点。当你要的是可复现的控制而不是运气好的一张时，就选它。代价是搭建成本是实打实的。',
    strengths: ['用 ControlNet 锁住姿势和构图', '拿自己的对象训练 LoRA', '没有额度限制的批量生成'],
    tips: [
      '改别的之前先把种子固定住。种子在动，你就没法判断改提示词到底有没有起作用。',
      '负面提示词用来压住反复冒出来的东西，别把它当成万能的质量咒语。',
    ],
    prompt: {
      title: '受控的角色设定图',
      role: 'character concept sheet of [角色], painted illustration',
      context:
        'three quarter view, neutral standing pose, flat studio lighting, plain grey backdrop, costume detail consistent across the sheet',
      format: 'Negative prompt: extra limbs, watermark, text, blurry。固定种子，30 steps，CFG 6，ControlNet openpose。',
    },
  },

  sora: {
    tagline: '带分镜控制的文生视频',
    description:
      '从文字描述生成连贯的镜头，还能把多个节拍排在分镜时间线上。单个镜头内的物理一致性是它最大的优势。',
    strengths: ['运动可信的单镜头', '把多个节拍按顺序做成分镜', '用新描述重混已有片段'],
    tips: [
      '一次生成只描述一个镜头。要求在一段片子里换场景，正是这类模型崩掉的地方。',
      '把运镜写明白: 固定、缓慢推近、手持。不写的话它会自己编一个。',
    ],
    prompt: {
      title: '一个电影感镜头',
      role: 'a single continuous shot from a documentary about [题材]',
      context:
        '[对象] does [一个简单动作] in [地点]. Late afternoon light, dust in the air, slow push in on a 50mm lens, no cuts, no camera shake',
      format: '5 seconds, 16:9, natural colour grade, no on screen text',
    },
  },
  runway: {
    tagline: '装在剪辑工具里的视频模型',
    description:
      '把生成和周边编辑能力捆在一起: 运动笔刷、运镜控制、背景去除、补帧。比纯生成器更容易接进现有的后期流程。',
    strengths: ['只让画面的某个部分动起来', '延长或修补已经拍好的素材', '用参数而不是句子指定精确运镜'],
    tips: [
      '从图像出发，别从文字出发。构图可控得多，反复试的积分消耗也更少。',
      '只在该动的那个元素上刷运动，其余保持静止。整幅画面都在动会被读成噪点。',
    ],
    prompt: {
      title: '从静帧出发指定运动',
      role: 'bring this still frame to life as one continuous shot',
      context:
        'Only [元素] moves, everything else holds still. Motion is slow and physically plausible. Keep the existing colour grade and framing',
      format: 'Camera: slow orbit left, 10 degrees. Duration 5 seconds. No new objects, no scene change.',
    },
  },
  pika: {
    tagline: '出片快，效果好玩',
    description:
      '短片段出得快，还提供各自把一种视觉花样做好的效果预设，适合社交内容。它的强项不是电影级真实，而是从想法到发布的速度。',
    strengths: ['短视频社交片段', '在已有图像上加一次性视觉效果', '低成本快速迭代'],
    tips: [
      '用效果预设，别用文字描述效果。预设是调过的，句子不是。',
      '主体放中间，放大。压缩成社交格式之后，小主体的细节就没了。',
    ],
    prompt: {
      title: '从一张静图做社交短片',
      role: 'a punchy 3 second clip for a vertical feed',
      context:
        'Subject is [主体], centred and filling most of the frame. One clear motion beat and nothing else moves. Bright even lighting, saturated colours',
      format: '9:16, 3 seconds, loops cleanly at the end',
    },
  },
  kling: {
    tagline: '更长的片段，稳住的运动',
    description:
      '比多数同类能出更长的镜头，同时保持运动连贯，人物动作和口型对位处理得不错。在本土市场之外的可用范围也在扩大。',
    strengths: ['时长拉长也不崩的片段', '人物动作和面部表演', '对着音轨做口型同步'],
    tips: [
      '结果重要的镜头，给它首帧和尾帧。只给文字的话，结尾就交给运气了。',
      '把动作写成物理行为，不要写成情绪。它渲染的是动词，不是形容词。',
    ],
    prompt: {
      title: '角色动作镜头',
      role: 'a medium shot of [角色] performing one continuous action',
      context:
        '[角色] [具体动作，比如从窗边转身朝镜头走来]. Interior, practical lamp light, camera locked off at chest height',
      format: '16:9, 10 seconds, single take, no cuts',
    },
  },
  luma: {
    tagline: '把运镜当成正式控制项',
    description:
      'Dream Machine 生成很快，并把摄影机运动做成明确的关键词，还能用关键帧固定首帧和尾帧。很适合做预演。',
    strengths: ['用名字指定一种运镜', '固定起始帧和结束帧', '快速的预演'],
    tips: [
      '用运镜关键词，别用句子描述。关键词会被解析，句子只会被猜。',
      '必须落在某张特定画面上的镜头，两端都用关键帧钉住。',
    ],
    prompt: {
      title: '预演一段运镜',
      role: 'previsualisation shot for [场景]',
      context:
        'The frame starts on [首帧描述] and ends on [尾帧描述]. Nothing in the scene moves except the camera',
      format: 'camera: dolly in, then pan right. 16:9, 5 seconds.',
    },
  },

  elevenlabs: {
    tagline: '读一个小时也不塌的声音',
    description:
      '生成的语音在长录音里能一直保持自然，也能用很短的样本克隆声音。配音功能在换语言的同时保留原本的语气。',
    strengths: ['有声书和课程的长篇旁白', '用几分钟音频克隆一个声音', '换成另一种语言但保留原来的语气'],
    tips: [
      '标点比任何滑杆都更能决定节奏。逗号和句号就是你的时间轴控制。',
      '要情绪就把 stability 调低，要稳定旁白就调高。这个值是在表现力和可复现之间做交换。',
    ],
    prompt: {
      title: '把稿子改成适合朗读的样子',
      role: '你正在准备一份由一位旁白者念出来的稿子。',
      context:
        '把下面的文字改成给耳朵听的，而不是给眼睛看的。长句拆开，数字和缩写换成人真正会念出来的词。\n\n文字: [粘贴]',
      format: '只要散文，不要标题。需要停顿的地方用换行标出，全文控制在 [n] 字以内。',
    },
  },
  suno: {
    tagline: '一句描述换一首成品',
    description:
      '用一段简短的风格描述加上你的歌词，把伴奏和人声一起做出来。结构标签让你指定主歌在哪结束、副歌从哪开始。',
    strengths: ['一次就出带人声的完整曲子', '凭简短描述贴合一种曲风', '把你自己写的词做成歌'],
    tips: [
      '写制作条件，不要写氛围。乐器、速度、录音年代能给你一个具体的声音，只写情绪只会得到平均值。',
      '在歌词里放 [Verse]、[Chorus] 这样的结构标签，编曲才会落在你想要的位置。',
    ],
    prompt: {
      title: '指定编曲结构的歌',
      role: 'Style: [曲风], [速度] bpm, [年代] production',
      context: 'Instrumentation: [乐器列表]. Vocal: [音域和唱法]. 让编曲而不是歌词来承载情绪',
      format: '[Intro]\n[Verse]\n[歌词]\n[Chorus]\n[歌词]\n[Outro]',
    },
  },
  udio: {
    tagline: '生成之后还能继续修的工具',
    description:
      '重点在人声质量和对生成结果的编辑: 延长某一段、只重做一部分，或者从满意的三十秒往两边把曲子铺开。比起一次性生成器，它更接近制作工具。',
    strengths: ['人声的清晰度和表现', '把想留的段落接着延长', '从一个好听的钩子搭出整首编曲'],
    tips: [
      '先做短段落，只延长你喜欢的那个。一上来就要整首，只是在浪费尝试次数。',
      '曲风和年代写在风格栏，歌词栏只放歌词。两者混在一起会把两边都搞糊。',
    ],
    prompt: {
      title: '从钩子往外铺开',
      role: 'Style: [曲风] with [年代] production, [乐器] leading',
      context: '先生成只有钩子的三十秒。出现能用的版本之后，往前延成主歌，往后延成前奏',
      format: '歌词栏只放歌词。风格栏放曲风、年代、乐器配置和人声类型。',
    },
  },

  'github-copilot': {
    tagline: '住在编辑器里的补全',
    description:
      '在大多数编辑器里边打边给出下一行建议，聊天和评审功能则跑在 GitHub 的 Pull Request 上。在模板代码和重复模式上最强。',
    strengths: ['把已经开了头的重复代码写完', '照着现有模式写测试', '总结和评审 Pull Request'],
    tips: [
      '先写函数名和一行注释。它是看着光标上方来预测的，所以得先给它可预测的东西。',
      '开着相关文件。它把打开的标签页当上下文读，开错标签页会把建议带偏。',
    ],
    prompt: {
      title: '照现有约定生成测试',
      role: '你在写符合本仓库现有约定的测试。',
      context:
        '看一下相邻的测试文件，确认命名、初始化和断言写法。为 [文件或函数] 写测试，覆盖正常路径、边界值，以及代码已经处理的失败情况',
      format: '一个测试文件。不新增依赖。只用相邻测试已经在用的框架和辅助函数。',
    },
  },
  cursor: {
    tagline: '看得懂整个仓库的编辑器',
    description:
      '基于 VS Code 分支，加了全代码库级别的检索，能一次回答和修改跨多个文件的内容。Agent 模式会先规划改动，再以 diff 的形式交给你审。',
    strengths: ['跨多个文件的重构', '问这个代码库是怎么做 X 的', '在合入之前以 diff 形式审阅改动'],
    tips: [
      '用 @ 直接指文件，别用文字描述。检索再好，也不如你直接指。',
      '不简单的任务，先要计划再要 diff。审一个错的计划，比审一个错的 diff 便宜得多。',
    ],
    prompt: {
      title: '先出计划，再动代码',
      role: '你是这个代码库的资深工程师。你在改之前先提方案。',
      context:
        '目标: [改动内容]。读 @[文件] 和 @[文件]。先别写代码。告诉我要改哪些文件、按什么顺序、什么可能会坏',
      format: '编号的计划。每一步写明文件、一句话的改动内容和风险。等我批准再动手。',
    },
  },
  windsurf: {
    tagline: '不用绷着用的 agent',
    description:
      '把行内补全和一个能记住你跨文件做了什么的 agent 组合在一起。对个人开发者来说，免费额度慷慨得少见。',
    strengths: ['跟着你意图走的多文件修改', '很快的行内补全', '一个人用真的够的免费额度'],
    tips: [
      '别自己描述失败，把测试输出原样喂给它。整段堆栈直接粘上去就行。',
      '大任务拆成一次提交的大小。一次动二十个文件的 agent，产出的是没人能认真看的 diff。',
    ],
    prompt: {
      title: '从证据出发的修复',
      role: '你靠证据调试，不靠猜。',
      context:
        '这个测试失败了，输出原样如下: [粘贴]。在提修复方案之前先找到根因。如果是测试本身写错了，就直说',
      format: '根因用两句话说清，然后给最小的 diff。不要碰无关文件。',
    },
  },
  v0: {
    tagline: '从提示词到 React 组件',
    description:
      '把描述或截图变成 React 加 Tailwind 的组件，粘进项目就能跑。更适合做一个页面的第一版，而不是最终版。',
    strengths: ['从描述或截图出第一版 UI', '能直接放进 Next.js 项目的产出', '快速试几种布局'],
    tips: [
      '先把设计 token 给它: 颜色、圆角、间距、字体。不给的话，你会拿到和所有人一样的默认样子。',
      '一次只要一个组件。整页的需求回来是一个文件，反正你还是要拆。',
    ],
    prompt: {
      title: '搭在你自己 token 上的组件',
      role: '用 Tailwind 做一个 React 组件。不要用组件库。',
      context:
        '组件: [做什么用]。token: 背景 [hex]、文字 [hex]、强调 [hex]、圆角 [px]、字体 [名称]。需要的状态: 默认、hover、focus visible、disabled、加载中、空',
      format: '一个文件，TypeScript，props 要有类型和说明。不要内联 hex，用 token。把空状态也做出来。',
    },
  },
  'claude-code': {
    tagline: '在终端里干活的 agent',
    description:
      '跑在终端里，直接操作你的仓库: 读文件、跑测试、提交。它是为那些需要反复修改再验证的任务设计的。',
    strengths: ['需要跑通测试的多步任务', '在陌生仓库里干活', '把提交信息也当作任务的一部分写好'],
    tips: [
      '在仓库根目录放一份项目说明文件。写一次的约定，胜过每次会话重复交代。',
      '别告诉它代码坏了，让它自己跑测试。它自己拿到的证据，用起来比你转述的更准。',
    ],
    prompt: {
      title: '带验证循环的任务',
      role: '你在这个仓库里干活，并且自己验证自己的产出。',
      context:
        '任务: [内容]。开始前先读 [文件] 和测试配置。每次改动之后跑一遍测试。测试挂了就修根因，不要改测试',
      format: '拆成小提交，一个提交一件事。沿用现有代码风格。提交前把 diff 给我看。',
    },
  },

  perplexity: {
    tagline: '把来源一起给你的搜索',
    description:
      '从实时网页结果里给答案，并在每条陈述下面标出来源。对事实类问题，它替代了先搜索、再阅读、再总结的那一圈流程。',
    strengths: ['带着来源的最新信息', '对比几份资料实际上各说了什么', '不用重述问题就能接着追问'],
    tips: [
      '把时间范围和来源类型写进问题里，比如近六个月、只要一手资料。',
      '用它的答案之前，至少点开一个来源看看。摘要是起点，不是引用依据。',
    ],
    prompt: {
      title: '带来源的对比',
      role: '你是一位如实报告分歧、不去抹平分歧的研究者。',
      context:
        '按 [标准] 对比 [A] 和 [B]。用近 [n] 个月的资料。有分歧时，两方立场都要呈现，并说明哪一方证据更扎实',
      format: '先给对比表，再用一小段写清楚资料在哪里互相冲突。每一行都标出处。',
    },
  },
  'notion-ai': {
    tagline: '从你自己的工作区里捞答案',
    description:
      '在页面里写作和总结，搜索能覆盖整个工作区以及已连接的应用。你的工作区本身整理得怎么样，直接决定它值不值。',
    strengths: ['把会议记录变成决议和负责人', '找到那个你想不起名字的页面', '用页面内容填数据库属性'],
    tips: [
      '指向具体的页面或数据库，而不是整个工作区。范围收窄之后答案会明显变好。',
      '要决议和负责人，不要摘要。会议摘要往往什么都留下了，却什么也没定。',
    ],
    prompt: {
      title: '把会议记录变成决议记录',
      role: '你是下周必须照着这份记录去推进的那个人。',
      context:
        '从这个页面的记录里，只挑出已经定下来的事和有人承诺去做的事。讨论过但没定的，单独列成待决问题',
      format: '一张表: 决议、负责人、截止时间。下面再列待决问题。没有负责人的条目标出来。',
    },
  },
  make: {
    tagline: '在画布上看得见的自动化',
    description:
      '把工作流做成可视化的场景，支持分支、错误处理和逐步查看数据。对又长又复杂的自动化来说，它比列表式工具好调试得多。',
    strengths: ['带分支逻辑的多步流程', '在每一步查看数据', '在两个格式不一致的应用之间整形数据'],
    tips: [
      '接上真实触发器之前，先拿三条测试数据跑一遍。已经吃过真实数据的场景，修起来慢得多。',
      '每个调用外部服务的步骤都加错误处理。自动化里的静默失败，往往几周后才被发现。',
    ],
    prompt: {
      title: '先写场景规格，再动手搭',
      role: '你是一位系统分析师，写的是别人拿去实现的规格。',
      context: '我想自动化的是: [用平常的话说明]。可用的应用: [列表]。写规格之前，先把不清楚的地方问我',
      format: '先写触发器，再用编号列出应用、动作和字段映射。最后写清楚失败情况和各自的处理方式。',
    },
  },
  zapier: {
    tagline: '连得最广的那一个',
    description:
      '接入的服务数量最多，当你的技术栈里混着冷门工具时，往往就只能是它。简单触发器搭起来很快，逻辑一复杂费用就上去了。',
    strengths: ['连上别处都不支持的应用', '发生这个就做那个式的简单自动化', '当天就能让某个流程跑起来'],
    tips: [
      '搭之前先算一下这个 zap 每月要吃多少 task。按 task 计费对话痨式的触发器很不友好。',
      '过滤条件往前放。放在第三步之后的过滤，那几步的 task 已经花掉了。',
    ],
    prompt: {
      title: '设计一个不会跑漏钱的 zap',
      role: '你优化的是消耗的 task 数最少，而不是步骤数最少。',
      context:
        '目标: [要发生什么]。触发应用: [应用]。动作应用: [应用]。预计量: 每周 [n] 条。告诉我该在哪里过滤，才不会为丢掉的记录付费',
      format: '触发器、过滤条件，然后按顺序列动作。附上预计月 task 数和一个更便宜的替代方案。',
    },
  },
  n8n: {
    tagline: '可以自己部署的工作流自动化',
    description:
      '以 fair code 许可跑在你自己的基础设施上，可视化节点不够用的地方可以直接落到 JavaScript。适合想做自动化又不想把数据交出去的开发者。',
    strengths: ['整条工作流跑在自己的网络里', '节点覆盖不到的那一步用代码写', '自部署之后没有按 task 计费'],
    tips: [
      '凭据放在凭据库里，不要写在代码节点里。工作流 JSON 被导出和转发的频率比你想的高。',
      '把工作流导出成 JSON 放进 git 做版本管理。内置的历史记录代替不了代码评审。',
    ],
    prompt: {
      title: '只写代码节点，不写整条工作流',
      role: '你在为一条 n8n 工作流写一个函数节点。',
      context:
        '输入 item 长这样: [粘贴一个样例 item]。输出 item 需要长这样: [粘贴目标结构]。[字段] 缺失时不要抛异常，按 [处理方式] 走',
      format: '给对所有 item 只执行一次的 Code 节点用的 JavaScript。返回 n8n 的 item 数组结构。不显然的地方加注释。',
    },
  },
  grok: {
    tagline: '对刚发生的事反应最快',
    description: 'xAI 把 Grok 直接接到 X 的实时流上，所以它回答的是几小时前而不是几个月前的事。推理模式也有竞争力，语气比多数助手放松。',
    strengths: ['跟进还在发展中的事件', '总结某个社群当下在说什么', '不绕圈子地直接给结论'],
    tips: ['在问题里写死时间范围。不写的话，它会心安理得地把 2023 年的帖子和今早的混在一起。', '让它把发出来的说法和被证实的事实分开。实时流是主张的来源，不是事实的来源。'],
    prompt: { title: '梳理还在发展的事件', role: '你是一位把已证实报道和未经证实的传言分开的通讯社编辑。', context: '主题: [主题]。只覆盖最近 [n] 小时。把主流媒体报道过的和没有确认就在流传的分开。', format: '已证实和未证实两块。每条注明来源和时间。两边一致的地方单独标出来。' },
  },
  qwen: {
    tagline: '阿里放出的一大家子开放权重',
    description: '开放权重覆盖非常多的尺寸，还有托管版聊天。在英语以外的语言上掉得不明显，适合中日韩的活。',
    strengths: ['中文、日文、韩文和英文都拿得稳', '按手上的硬件挑一个合适的尺寸', '同体量里扎实的编码和结构化输出'],
    tips: ['用你想要的输出语言来写提示词。跨语言提示在这里的损耗比西方顶级模型更明显。', '从中等尺寸开始，只有评测集真的过不去才往上换。'],
    prompt: { title: '保留语体的翻译', role: '你是一位不只搬意思、还搬语体的译者。', context: '把下面的文本从 [源语言] 译成 [目标语言]。保留正式程度、句子节奏，以及目标语言读者本来就在用的专业术语。\n\n文本: [粘贴]', format: '先给译文。然后用简短列表说明哪些术语你选择不译以及为什么。' },
  },
  kimi: {
    tagline: '长输入和智能体式的工具调用',
    description: 'Moonshot 围绕超长上下文和工具调用来做，较大的版本还开放了权重。一堆文档可以一次抱住。',
    strengths: ['一个对话里读完一整个文件夹', '连着调工具而不丢目标', '写长篇研究文档'],
    tips: ['先给它一份你粘贴内容的目录。长上下文在知道材料形状时才好用。', '让它按文档名和页码引用。输入越长，越容易搞混哪份资料说了什么。'],
    prompt: { title: '跨多份文档做综合', role: '你是一位绝不把两个来源揉成一条结论的研究分析师。', context: '下面是标了名字的文档。只用它们回答这个问题: [问题]。两份文档打架就直说打架，别合并。\n\n[带名字粘贴文档]', format: '用散文作答，每个陈述事实的句子末尾用方括号标出文档名。没能回答的部分放最后。' },
  },
  'microsoft-copilot': {
    tagline: '坐在 Office 里的 AI',
    description: '在 Word、Excel、Outlook 和 Teams 里工作，能看到你账号本来就能看的文件和消息。它的价值在于离你的活近，而不是模型本身多强。',
    strengths: ['拿租户里已有的文档起草', '在表格里当场写公式并解释', '补上你错过的 Teams 讨论'],
    tips: ['用准确的名字和位置指文件。租户一大，含糊的指代就会捞错文档。', '在 Excel 里先说数据的形状再说要算什么。它看不出你合并表头的用意。'],
    prompt: { title: '把表格变成一个决定', role: '你在为一个不会打开这个文件的人写东西。', context: '用 [文件] 里的数据，找出 [时段A] 到 [时段B] 之间最重要的三处变化。变动小于 [阈值] 的一律忽略。', format: '三条。每条给数字、方向和一句原因推测。最后一行写下一步该查什么。' },
  },
  cohere: {
    tagline: '为检索而不是为聊天做的',
    description: '聚焦企业级 RAG，除了生成模型还提供嵌入和重排模型。私有云部署不是附加项而是一等选项。',
    strengths: ['用自家文档给出带引用的答案', '在结果送进模型之前先重排', '在私有或本地环境里运行'],
    tips: ['在向量检索和模型之间加一层重排。它解决的质量问题比换生成模型还多。', '文档走 documents 参数传，别粘进提示词里。引用功能依赖这一点。'],
    prompt: { title: '允许说不知道的有据回答', role: '你只根据提供的文档回答。文档没覆盖的，你可以直说没覆盖。', context: '问题: [问题]。只用附上的文档。不要用常识补窟窿，也不要把窟窿糊成一句含糊的话。', format: '每条论断后面带引用。如果只能答一部分，先说明哪部分答不了，再给剩下的。' },
  },
  nova: {
    tagline: 'AWS Bedrock 里的自家模型',
    description: '从轻量到多模态分了几档，定价压在 Bedrock 上多数竞品之下。如果数据和账单本来就在 AWS，这是务实的默认选项。',
    strengths: ['留在现有的 AWS 账号和 VPC 里', '用小档位便宜地跑大批量推理', '文档和图像理解走同一个 API'],
    tips: ['按任务挑档位，别默认用最大的。量一大，档位之间的价差就够疼了。', '用 Bedrock 的护栏，别自己写过滤提示词。提示词层面的过滤很容易被绕开。'],
    prompt: { title: '从扫描件里抽字段', role: '你是一个文档处理器。缺失是有效答案，编造不是。', context: '读附件并抽取: [字段列表]。看不清就返回 unreadable，本来就没有就返回 null。', format: '一个 JSON 对象。每个值带一个 0 到 1 的 confidence。不要散文。' },
  },
  glm: {
    tagline: '为智能体调教过的开放权重',
    description: '智谱以开放权重发布，重点放在工具调用和编码上，因此常被拿来做自部署智能体的后端。托管 API 的价格也很激进。',
    strengths: ['在自部署的智能体循环里调工具', '用很低的单价跑编码任务', '把权重放到自己的 GPU 上'],
    tips: ['工具定义写短写死。它对严格的 schema 跟得好，对松散的就开始即兴。', '在提示词里写死步数预算来掐断循环。开放权重的智能体很少会自己停。'],
    prompt: { title: '有预算上限的智能体循环', role: '你是一个只有 [n] 次工具调用硬预算的智能体。', context: '目标: [目标]。可用工具: [列表]。先规划再执行。预算用完还没做完就停下来汇报剩下什么，不要继续。', format: '编号的计划，然后是调用记录，然后是最终答案。最后留一块写剩余事项，做完就留空。' },
  },
  hyperclova: {
    tagline: '把韩语放在第一位的模型',
    description: 'Naver 用韩语占比很高的语料训练，所以在敬语和本地语境上比那些把韩语当次要语言的模型稳得多。',
    strengths: ['读起来不别扭的韩语敬语和语气', '海外模型接不住的本地语境', '满足韩国数据驻留要求的部署选项'],
    tips: ['指定敬语档位，해요체还是합니다체。不指定的话，一份文档里它会来回换。', '给一个目标格式的本地实例。用英文描述韩国的公文格式，你会拿到用韩语单词写的英文公文。'],
    prompt: { title: '固定语体的商务文书', role: '你写韩语商务文书，从第一行到最后一行只用一种语体。', context: '目的: [目的]。读者: [读者与职级]。语体: [합니다체 或 해요체]。控制在 [n] 字以内，中途不要换语体。', format: '标题一行、正文、结尾一行。不要表情符号，不要感叹号。' },
  },
  exaone: {
    tagline: '研究院放出的韩语开放权重',
    description: 'LG AI 研究院以研究用途和部分商用条款公开权重，韩语和技术领域覆盖不错。当你需要一个能自己托管的韩语模型时用得上。',
    strengths: ['在自己的硬件上跑韩语任务', '技术与科学领域的文本', '用韩语数据做微调的底座'],
    tips: ['上线前确认你用的那个版本的许可条款。不同版本在商用上的差别是实打实的。', '窄的韩语领域就微调，别硬靠提示词。能自托管的韩语模型的价值正在这里回本。'],
    prompt: { title: '从原始文档里建术语表', role: '你按这个组织实际使用的方式定义术语，而不是按词典。', context: '从下面的文档里抽出所有领域专用术语，按上下文中的用法定义。不同文档用法不一致的术语要标出来。\n\n[粘贴]', format: '表格: 术语、定义、来源文档、是否一致。按首次出现排序。' },
  },
  poe: {
    tagline: '一份订阅背后有很多模型',
    description: '把主流模型大多放在一个账号后面，还能在上面搭简单的机器人。这是并排比较多个模型答案最便宜的办法。',
    strengths: ['同一条提示词在多个模型上对比', '不用开好几份订阅', '把常用提示词存成可复用的机器人'],
    tips: ['给一个重复性任务定模型之前，先在三个上跑一遍。赢的往往不是你以为的那个。', '提示词不再变了就做成机器人。反复重打一条稳定的提示词是浪费的主要来源。'],
    prompt: { title: '给一条提示词跑基准', role: '你是在评价输出，不是在生产输出。', context: '我把这条提示词跑在了几个模型上: [粘贴提示词]。以下是它们的输出: [带标签粘贴]。按这些标准判断: [标准]。', format: '每项标准 5 分制的表格。然后一段话点出赢家和它赢的那一个原因。' },
  },
  openrouter: {
    tagline: '一把 API 密钥通向所有模型',
    description: '把 OpenAI 兼容的请求路由到几百个模型，某个供应商挂了就自动切下一个。它把厂商绑定从应用代码里摘了出去。',
    strengths: ['不动代码就换模型', '供应商故障时自动回退', '在一个地方比价格和延迟'],
    tips: ['别指望自动路由，把回退清单写明确。哪个模型回答了你的用户，你得知道。', '把每次请求实际响应的模型名记进日志。没有它就没法排查质量回退。'],
    prompt: { title: '与模型无关的系统提示词', role: '不管哪个模型在执行，你都严格遵守输出约定。', context: '任务: [任务]。不要依赖任何供应商专属功能。如果满足不了约定，就返回错误结构而不是半个答案。', format: '符合此 schema 的 JSON: [schema]。失败时返回 {"error": "原因"}。JSON 之外不要写任何文字。' },
  },
  gemma: {
    tagline: '能在本地跑的谷歌小模型',
    description: '谷歌的开放权重系列，小的那几个在笔记本甚至手机上就能跑。这是拿能力换隐私和零边际成本的交易。',
    strengths: ['在普通硬件上完全离线运行', '大批量的分类和抽取', '做窄领域微调的底座'],
    tips: ['别让小模型同时做推理和排版。拆成两次调用，两边都会变好。', '在提示词里放两三个示例。对小模型来说，少样本示例比更长的指令划算得多。'],
    prompt: { title: '少样本分类', role: '你给文本贴标签。你严格照抄示例的模式。', context: '标签: [列表]。示例:\n输入: [示例] -> 标签: [标签]\n输入: [示例] -> 标签: [标签]\n\n现在给这个输入贴标签: [输入]', format: '只要标签。一个词。不带标点，不带解释。' },
  },
  imagen: {
    tagline: '谷歌偏写实的图像模型',
    description: '偏摄影式的真实感，图中的短文字也画得稳。在 Gemini 应用里和 Vertex AI 上都能用。',
    strengths: ['照片一样的质感和自然光线', '图像内的短文本', '通过 Vertex AI 用于生产'],
    tips: ['先写光再写主体。它对光线的语言比对氛围形容词敏感得多。', '把画幅比例和主体位置写进提示词。事后裁剪等于扔掉你已经付过钱的分辨率。'],
    prompt: { title: '杂志式照片', role: 'an editorial photograph of [主体] for a magazine feature', context: 'shot on a 85mm lens at eye level, soft overcast daylight from the left, subject slightly off centre with negative space on the right for a headline, muted natural colours', format: '3:2 landscape, photographic, no text, no logo' },
  },
  'adobe-firefly': {
    tagline: '敢放进客户交付物里的生成',
    description: '用有授权和公有领域的素材训练，还给企业客户提供赔付条款，所以代理公司在用。Photoshop 的生成式填充也是它在跑。',
    strengths: ['出处要经得起追问的商业活', 'Photoshop 里的生成式填充与扩展', '用样式预设对齐既有品牌配色'],
    tips: ['在 Photoshop 里用，别当独立生成器。真实图层上的填充和扩展才是它的优势位。', '把品牌样式预设存一次然后复用。每次用文字重写样式，整场战役的调子就散了。'],
    prompt: { title: '生成式填充说明', role: 'extend this image to the left while keeping the existing scene believable', context: 'Continue the [表面] and the [背景元素] at the same scale and perspective. Match the existing grain and colour temperature. Add nothing new that draws the eye', format: 'Seamless extension only. No new subjects, no change to the existing pixels.' },
  },
  leonardo: {
    tagline: '用可复用模型做游戏与产品美术',
    description: '把生成和画布编辑绑在一起，还能用自己的参考图训练一个小模型，适合需要一种风格出一大批资产的团队。',
    strengths: ['用一种风格批量出资产', '用自己的参考训练专属模型', '游戏资产、图标和道具套装'],
    tips: ['出大批之前先用 20 到 40 张干净的参考图训一个模型。光靠提示词撑不住 200 张的风格。', '要合成的资产就用透明背景生成。事后抠图比这更费时间。'],
    prompt: { title: '同一风格的道具套装', role: 'game item icon of [道具], painted in a consistent hand drawn style', context: 'centred on a transparent background, three quarter top down view, warm rim light from upper left, saturated but not neon, matching the reference set exactly in stroke weight and shading', format: '1:1, transparent background, no shadow baked in, no text' },
  },
  recraft: {
    tagline: '唯一真的吐矢量的那个',
    description: '直接生成真正的 SVG，而不是让你去描一张位图，还能把品牌风格锁在整套图上。做图标和 logo 时它是现实的选择。',
    strengths: ['提示词直接产出可编辑的 SVG', '视觉上不走样的图标套装', '把品牌风格锁在多张图上'],
    tips: ['明确要矢量输出，并把形状数量压低。复杂提示词会产出几百条没法用的路径。', '用几张参考图把风格定义一次然后复用。图标套装不散架靠的就是这个。'],
    prompt: { title: '同一视觉语言的图标套装', role: 'a set of line icons for [产品领域]', context: 'Icons needed: [列表]. Uniform 2px stroke, rounded caps, no fill, drawn on a 24px grid with 2px padding, geometric and unambiguous at 16px', format: 'SVG, one icon per output, 24x24 viewBox, single colour using currentColor' },
  },
  krea: {
    tagline: '把反馈闭环合上的生成工具',
    description: '你拖动的时候它就在渲染，所以构图靠画草图来调，而不是靠改提示词。放大和增强也在同一块画布上。',
    strengths: ['用草图而不是文字定构图', '在同一处完成放大和增强', '还不知道要什么时的快速探索'],
    tips: ['构图大致画出来，风格交给提示词。在这里想用文字描述构图是慢路。', '低分辨率草稿别重新生成，用增强。你能保住已经看顺眼的那个构图。'],
    prompt: { title: '跟着草图的画面', role: 'a [风格] illustration matching the layout of my sketch', context: 'The rough shapes are: [说明每个色块代表什么]. Keep their positions and relative sizes. Apply [风格描述] to the rendering only, not to the arrangement', format: 'Follow the sketch layout exactly. 16:9. No added subjects.' },
  },
  comfyui: {
    tagline: '当接线图来用的图像生成',
    description: '把扩散流程摊成一张你自己连的节点图，这是拿到完全可复现的多步图像流程的唯一路子。上手很陡，但只陡一次。',
    strengths: ['能当文件传给别人的可复现流程', '把 ControlNet、LoRA、放大和局部重绘串成一趟', '完全离线运行'],
    tips: ['把图连好就存下来。ComfyUI 的意义就在于工作流变成一个可以交给别人的文件。', '搭的时候在每一段后面挂预览节点。只看最终图去调十个节点的图，那是猜。'],
    prompt: { title: '连线之前先把图说清楚', role: '你在向即将连线的人描述一条 ComfyUI 工作流。', context: '目标: [流程要产出什么]。手上有: [检查点、LoRA、ControlNet 模型]。约束: [显存上限]。', format: '按执行顺序列节点，每个写关键参数和它从上一个节点收到什么。可选节点标出来。' },
  },
  'canva-magic': {
    tagline: '给不是设计师的人的设计帮手',
    description: '把生成、去背景、写作和做幻灯片都塞进多数团队本来就在用的模板编辑器里。它优化的是完成，不是打磨。',
    strengths: ['把粗糙的提纲变成拿得出手的稿子', '一份设计铺到所有社交尺寸', '没有设计师也能让团队守住品牌'],
    tips: ['先把品牌套件的颜色和字体设好。生成的东西都会继承它，价值大半在这。', '让它生成结构，图片自己换掉。版式不错，但默认配图一眼就认得出。'],
    prompt: { title: '设计之前先定提纲', role: '你在定结构，不是在装饰。', context: '主题: [主题]。听众: [听众]。时长: [n] 分钟。一页一个观点。听众已经知道的都砍掉。', format: '每页: 8 词以内的标题、三条支撑、以及该配什么图的备注。给页码。' },
  },
  photoroom: {
    tagline: '没有影棚也能拍的产品图',
    description: '从手机照片里把产品抠出来，放进光影匹配的生成背景里。它瞄的就是电商详情页。',
    strengths: ['连头发和透明边缘都干净的抠图', '影子可信的生成背景', '整个目录批量处理'],
    tips: ['在光线均匀的素色台面上拍。一张更好的原片胜过应用里的任何修图选项。', '整个目录保持一个背景模板。背景一混，店铺看着就像从三家拼来的。'],
    prompt: { title: '目录背景说明', role: 'a product listing photograph of [产品]', context: 'placed on [表面] against a plain [颜色] backdrop, soft diffused light from above and slightly left, a short contact shadow directly under the product, nothing else in frame', format: '1:1, product centred with 15 percent margin on all sides, no props, no text' },
  },
  magnific: {
    tagline: '会编出细节的放大器',
    description: '在放大的同时凭空造出原本没拍到的细节。结果很抓人，偶尔也很离谱，所以 creativity 这个滑杆得学会敬着用。',
    strengths: ['把低分辨率的图救回来能印刷', '给 AI 生成的画加上质感和微细节', '给现有图像重新打光'],
    tips: ['凡是真实存在的东西，比如人脸或产品，把 creativity 调低。高创造性是给插画的，不是给记录的。', '给一句描述材质的提示词。告诉它表面是拉丝钢，它就会造对细节而不是造个通用的。'],
    prompt: { title: '带材质说明的放大', role: 'upscale this image while respecting what the materials actually are', context: 'Subject is [主体]. The surfaces are [材质列表]. Preserve the existing composition, colour grade and facial features exactly. Add detail only where the original is soft', format: 'Creativity low, resemblance high. Do not change the subject, the framing or the lighting direction.' },
  },
  seedream: {
    tagline: '编辑能力强，非拉丁文字也扛得住',
    description: '字节的模型，把中文等非拉丁文字画进图里比多数模型稳，编辑模式能只改一处而不重画整幅。',
    strengths: ['图像里的中文等非拉丁文字', '只改一个元素，其余不动', '多张图之间保持同一个角色'],
    tips: ['编辑时，不该变的地方要和该变的地方一样写明白。没提到的区域就是会飘的那块。', '文字要给准确的字符串并说明是什么文字体系。只描述的话会得到一个看着像样但不对的字。'],
    prompt: { title: '只改一处的编辑', role: 'edit this image with a single change', context: 'Change only [元素] to [改成什么]. Leave the subject, the background, the lighting and the colour grade exactly as they are. Match the existing perspective and grain', format: 'One change only. No global restyling, no crop, no resolution change.' },
  },
  playground: {
    tagline: '给幻灯片和社交帖用的图形',
    description: '往平面设计而不是纯艺术方向调过，所以海报、缩略图和社交卡片出来时版式就已经是排过的。',
    strengths: ['版式能直接用的社交卡片和缩略图', '批量生成同一设计的变体', '让一套图看着协调的滤镜'],
    tips: ['用区域来描述版式: 上面放什么、中间放什么、下面放什么。这里版式语言比风格语言好使。', '与其打磨一张，不如出四张来挑。挑比调快。'],
    prompt: { title: '社交卡片版式', role: 'a social media card for [主题]', context: 'Top third is empty for a headline. Centre holds [主体] as a simple flat illustration. Bottom left has room for a small logo. Two colour palette of [颜色] and [颜色], generous whitespace', format: '16:9, flat vector, no text rendered in the image, no gradient' },
  },
  veo: {
    tagline: '生成出来自带声音的视频',
    description: '对白、环境声和音效跟画面一起生成，省掉了给无声片段配音这一步。对镜头术语的遵从度也不错。',
    strengths: ['出来时声画就是对上的', '写明摄影术语它就照做', '较长镜头里也稳得住的物理一致性'],
    tips: ['把声音设计单独写成一句放进提示词。不写就给你一段泛泛的环境声。', '用真正的摄影词汇。推轨、变焦对焦、荷兰角它听得懂，电影感和史诗级听不懂。'],
    prompt: { title: '带声音设计的镜头', role: 'a single continuous shot from a short film about [题材]', context: 'Picture: [对象] [动作] in [地点]. Handheld at shoulder height, rack focus from foreground to subject at the halfway point. Sound: [环境声], [一个具体的现场音], no music', format: '8 seconds, 16:9, natural colour grade, no dialogue, no on screen text' },
  },
  hailuo: {
    tagline: '便宜的人物动作',
    description: 'MiniMax 的模型，把人和生物的动作做得可信，价格比顶级模型低不少。能把同一个镜头反复试很多遍，这才是它的实际优势。',
    strengths: ['自然的肢体动作和表情', '试十几遍也不心疼的价格', '尊重原构图的图生视频'],
    tips: ['主体重要就一定从图片起步。文生视频等于放弃了对画面里是谁的控制。', '一个片段只写一个动词。两个动作塞一条提示词，两个都做不好。'],
    prompt: { title: '一个动作，一个片段', role: 'animate this image into a single continuous shot', context: 'The subject performs exactly one action: [动作]. The camera holds still. The background stays exactly as it is in the source image', format: '6 seconds, no cuts, no camera movement, no new elements entering frame' },
  },
  wan: {
    tagline: '能自己跑的开放权重视频',
    description: '阿里开放了权重，整条流程都能跑在自己的 GPU 上，没有单片成本。质量不及托管的头部，但控制权是完整的。',
    strengths: ['完全离线生成视频', '硬件到位后每段成本为零', '用自己的素材做微调'],
    tips: ['先算显存预算再定分辨率。生成到一半爆显存，比一开始就降分辨率亏得多。', '片段做短一点再拼接。开放权重视频模型在长的单次生成里会散架。'],
    prompt: { title: '本地流程用的镜头', role: 'a short clip of [主体] performing [动作]', context: 'Static camera, even lighting, plain background with nothing moving behind the subject. Keep the motion small and repetitive so it survives a short generation', format: '4 seconds, 480p for the draft pass, single take, no camera movement' },
  },
  seedance: {
    tagline: '几个镜头能接上的模型',
    description: '一次指令生成好几个镜头，同时让主体还认得出来，这挺少见。它适合一小段叙事，而不是单个主镜头。',
    strengths: ['主体保持一致的多个镜头', '遵从描述的镜头语言', '一次生成一小段叙事'],
    tips: ['在提示词里给镜头编号。不编号的描述会被并成一个混乱的长镜头。', '每个镜头里对主体的描述用完全相同的措辞。措辞一变就读成另一个人。'],
    prompt: { title: '三镜头段落', role: 'a three shot sequence following [用一个固定短语描述的主体]', context: 'Shot 1, wide: [发生什么]. Shot 2, medium: [发生什么]. Shot 3, close: [发生什么]. Same location, same time of day, same lighting throughout', format: '16:9, roughly 4 seconds per shot, hard cuts between shots, no text' },
  },
  vidu: {
    tagline: '跨片段把角色抓住',
    description: '接收主体的参考图并在多次生成之间保持身份，正面处理了 AI 视频里最难的问题: 角色一个镜头一个样。',
    strengths: ['整段里角色保持一致', '动画和风格化表现', '把多张参考合进一个场景'],
    tips: ['给同一主体三个不同角度的参考。一张图只能给你一个角度，其余全靠猜。', '参考图要干净。背景里的东西可能被吸进角色身上。'],
    prompt: { title: '参考驱动的场景', role: 'a scene using the attached references', context: 'Reference 1 is the character. Reference 2 is the setting. Place the character in the setting and have them [动作]. Preserve the character costume, hair and proportions exactly as in the reference', format: '5 seconds, 16:9, single take, character stays fully in frame throughout' },
  },
  hedra: {
    tagline: '真的对得上音频的表情',
    description: '用音轨驱动角色的表情和口型，一张肖像就变成了表演。比一般的数字人工具活得多。',
    strengths: ['紧跟真实语音的口型', '跟着音频语气走的表情', '一张肖像变成会说话的角色'],
    tips: ['先把音频录干净。表演由音频驱动，噪音会变成奇怪的面部动作。', '用闭嘴、无表情的正面肖像。笑着的原图会跟生成的表情打架。'],
    prompt: { title: '要准备的是音频而不是视频', role: '你在写一份将用来驱动面部表演的稿子。', context: '要传达的: [内容]。说话人: [是谁]。写成有自然停顿的口语，并标出重音落在哪里，让语气有起伏。', format: '纯文本。每处停顿换行。重读的词用大写。按正常语速读完不超过 [n] 秒。' },
  },
  heygen: {
    tagline: '主持人视频和它的翻译版',
    description: '把稿子变成主持人视频，也能把已有影片翻成其他语言，保留说话人自己的声音并对上口型。',
    strengths: ['把稿子快速变成主持人视频', '保留说话人声音地翻译已有视频', '一次录制产出多个本地化版本'],
    tips: ['为耳朵写，句子要短。数字人的念法会立刻暴露长句书面语。', '翻译版发布前找母语者过一遍。口型对不代表措辞对。'],
    prompt: { title: '数字人主持稿', role: '你写的是一个人对着镜头讲完的稿子。', context: '主题: [主题]。听众: [听众]。时长: [n] 秒。不要依赖节奏的笑话，不要超过 15 词的句子，不要括号插入语。', format: '一行一句的纯文本稿。用要点开头而不是问候，用一个具体行动结尾。' },
  },
  synthesia: {
    tagline: '公司规模的培训视频',
    description: '为内部培训和合规视频而生: 现成数字人、品牌模板，以及改稿子而不是重拍来更新视频。',
    strengths: ['改文字就能更新视频', '同一门课程做成多种语言', '默认满足品牌和无障碍要求'],
    tips: ['按幻灯片分段写短段落。工具按结构切分，所以先把结构写出来。', '以后要改的那句话单独放一行。重新生成一行很便宜，重新生成一个场景不是。'],
    prompt: { title: '培训模块稿', role: '你写的合规培训是看完要能通过测验的。', context: '主题: [主题]。学员: [岗位]。时长: [n] 分钟。每句话都要可执行。只为凑时长的内容删掉。', format: '编号场景。每场景: 10 词以内的屏幕文字、60 词以内的口播稿、一道带答案的测验题。' },
  },
  descript: {
    tagline: '改文字稿就等于剪视频',
    description: '把录像转成文字，删词就等于剪片。口头禅清理、录音棚音质和用于修补的声音克隆都内建其中。',
    strengths: ['快速剪掉大段说话画面', '一次性清掉整段录像里的口头禅', '不重录就修好说错的一句'],
    tips: ['先录一条把名字和专有名词念清楚的片段。转写就有了可以锚定的东西。', '先做口头禅清理再做内容剪辑。围着反正要删的东西去剪是白干。'],
    prompt: { title: '把文字稿变成剪辑清单', role: '你是标记剪辑点的剪辑师，不是改写说话人的编辑。', context: '带时间码的文字稿: [粘贴]。标出所有重复观点、跑题、以及重新起头的段落。不要改说话人的措辞。', format: '表格: 起、止、原因、保留或剪掉。然后给出剪完后的预计时长。' },
  },
  captions: {
    tagline: '在手机上做完的竖屏视频',
    description: '把竖屏视频的杂活包了: 烧录字幕、视线校正、去背景和构图，都不用桌面剪辑软件。',
    strengths: ['真的会被读的样式化字幕', '照稿念时的视线校正', '在手机上产出成片竖屏视频'],
    tips: ['选一种字幕样式并坚持用。认得出的字幕对频道的作用比任何单条视频都大。', '第一句要按字幕已经在屏上的前提来写。多数观众先读后听。'],
    prompt: { title: '钩子先行的稿子', role: '你写的竖屏视频稿，头三秒决定一切。', context: '主题: [主题]。时长: [n] 秒。用最出人意料的具体事实开头，不要铺垫。不要开场白，不要求关注。', format: '一行一句，每行 12 词以内以便放进一张字幕卡。第一行标注 HOOK。' },
  },
  'opus-clip': {
    tagline: '长视频自动切成短片',
    description: '扫描长录像，挑出最可能单独成立的片段，重新构成竖屏并加字幕。每段还给分，方便你分流。',
    strengths: ['在长录像里找出能用的瞬间', '把说话人保持在中间地重构竖屏', '一次产出一批候选供你挑'],
    tips: ['别看分数，直接看每段的头两秒。分数衡量的是结构，不是开头抓不抓人。', '喂给它话题切换清晰的录像。散漫的对话会切出从半句开始的片段。'],
    prompt: { title: '开剪之前先挑瞬间', role: '你是扫描文字稿寻找独立成立瞬间的制片。', context: '带时间码的文字稿: [粘贴]。找出 20 到 60 秒、不需要铺垫就能懂、并且以完整想法收尾的片段。', format: '排序列表: 时间码、开头第一句原文、以及为什么它能独立成立。最多十个候选。' },
  },
  'stable-audio': {
    tagline: '做的是垫乐和音效而不是歌',
    description: '按面向商用的授权条款生成器乐垫底、循环段和音效。它更像音效库的替代品而不是作曲工具。',
    strengths: ['指定时长的视频背景垫乐', '用大白话描述的音效', '游戏和界面用的可循环片段'],
    tips: ['写清确切时长和是否要能循环。剪裁生成好的音轨通常会把乐句剪断。', '写乐器和速度而不是流派。流派标签会捎带上你没要的人声和结构惯例。'],
    prompt: { title: '按时长定制的垫乐', role: 'Instrumental bed for [视频类型]', context: 'Instruments: [列表]. Tempo: [n] bpm. No vocals, no dramatic build, no ending flourish. Energy stays flat so dialogue can sit on top', format: 'Exactly [n] seconds, seamless loop, mixed with headroom for voice over' },
  },
  whisper: {
    tagline: '所有人都在上面搭东西的转写基准线',
    description: 'OpenAI 的开放权重语音识别模型，多语言准确且本地免费跑。多数转写产品就是给 Whisper 套了个界面。',
    strengths: ['不按分钟计费的多语言转写', '离线处理敏感录音', '生成带时间码的字幕文件'],
    tips: ['传一个含专有名词和行话的 initial prompt。这是最便宜的一次准确率提升。', '长音频按静音处切，别按固定间隔切。从词中间切断会连带丢掉两侧的词。'],
    prompt: { title: '清理原始转写稿', role: '你在校对机器转写稿，不是重写说话人。', context: '原始转写稿: [粘贴]。修正标点、句子边界，以及对这些术语的明显误听: [你的行话列表]。说话人真正说过的词一个都要留。', format: '带说话人标注的校对稿。然后列出所有非标点的改动。' },
  },
  assemblyai: {
    tagline: '带分析一起交付的语音识别',
    description: '把转写包在一个还做说话人分离、话题识别和摘要的 API 里，拿到的是结构化结果而不是一整块文字。',
    strengths: ['在多人录音里分清谁说了什么', '和转写一起返回的摘要与话题', '延迟可预期的生产级 API'],
    tips: ['只要不止一个声音就开说话人分离。事后再加等于转写两遍。', '每次请求都带上自定义词表。通用模型掉准确率的地方就是领域术语。'],
    prompt: { title: '把分离好的转写稿结构化', role: '你把带说话人的转写稿变成能落地的东西。', context: '带说话人标注的转写稿: [粘贴]。找出每个人承诺了什么、达成了哪些决定。闲聊完全忽略。', format: '表格: 说话人、承诺、若提到则记期限。然后是决定清单。然后是提到但悬而未决的事。' },
  },
  cartesia: {
    tagline: '快到能对话的语音',
    description: '目标是极低延迟的语音合成，而这正是语音智能体听起来像对话而不是电话菜单的关键。短样本也能克隆声音。',
    strengths: ['低到能撑起实时语音智能体的延迟', '文字一到就开始出声', '用短样本克隆声音'],
    tips: ['把模型输出按句子流式送进语音 API。等整段回复出完，就是体感延迟的来源。', '智能体的回复要写短。在语音里，长段落是用户跳不过去的一堵墙。'],
    prompt: { title: '语音智能体的应答风格', role: '你是在说话，不是在写字。听的人没法回头再读一遍。', context: '回答关于 [领域] 的问题。每次回复不超过三句。如果需要更多，先给结论再问对方要不要听细节。', format: '口语化的句子。不要列表，不要标记语法。缩写首次出现时读全称。' },
  },
  murf: {
    tagline: '企业视频的配音',
    description: '提供一大批录音棚音色，并支持逐词的时长、音高和重音控制，面向做培训和市场内容旁白的团队。',
    strengths: ['逐词调整重音和语速', '把旁白对齐到已有的视频时间轴', '多条视频之间统一的品牌音色'],
    tips: ['用时长控制来解决节奏，别去改稿子。问题通常出在默认语速而不是稿子。', '用你真正的第一段而不是演示文本去试听三个音色。演示文本是挑出来好听的。'],
    prompt: { title: '带停顿标记的旁白稿', role: '你写的旁白必须装进固定的视频时长里。', context: '视频时长: [n] 秒。分段及各段时长: [列表]。按从容的语速写出能装进每段的旁白，并在每次转场留一拍停顿。', format: '段落标题、目标秒数、然后是稿子。停顿用斜杠标记。句子控制在 14 词以内。' },
  },
  'play-ht': {
    tagline: 'API 背后的声音克隆',
    description: '面向产品团队提供语音合成和声音克隆的 API，并在上面叠了语音智能体的工具。',
    strengths: ['为产品克隆一个品牌音色', '从 API 流式输出语音', '生成上千次也保持一致的表达'],
    tips: ['克隆任何人的声音之前先拿到书面同意并留档。以后出问题的是这一环，不是技术。', '发送前把数字、日期和单位规范化。所有 TTS 读 1/2 的方式都和你想的不一样。'],
    prompt: { title: '为语音规范化文本', role: '你把文本整理成语音引擎会像人一样念出来的样子。', context: '把下面文本里所有数字、日期、金额、缩写和网址都写成口语读法。其余一律不动。\n\n文本: [粘贴]', format: '只要改写后的文本。不要说明，不要列改了什么。' },
  },
  typecast: {
    tagline: '带情绪的韩语角色音',
    description: '专注于可细致控制情绪的角色音色，韩语覆盖比多数国际工具更深。',
    strengths: ['带得起情绪的韩语旁白', '内容系列用的鲜明角色音', '逐行调整情绪和强度'],
    tips: ['按行设置情绪，别按整个项目设。全篇一个情绪会把表达压平。', '有意识地打韩语标点。引擎靠逗号和句尾来判断语调的起落。'],
    prompt: { title: '逐行的表演指导', role: '你在逐行指导一段配音表演。', context: '稿子: [粘贴]。对每一行，根据它在场景里承担的作用而不是仅凭字面，定出情绪和 1 到 5 的强度。', format: '表格: 行号、文本、情绪、强度、以及重音落点的一句备注。' },
  },
  'adobe-podcast': {
    tagline: '把废掉的录音救回来',
    description: 'enhance 会去掉房间混响和背景噪音，把人声往录音棚的方向推，救回那些用错设备录下来的东西。',
    strengths: ['去掉未做吸音房间的混响', '让手机和笔记本麦克风的声音能听', '拉平多个说话人的音量'],
    tips: ['先按最强档跑一次再和原声对比。处理过头，人声会变得金属味。', '先修房间再修软件。麦克风后面挂条毯子胜过任何一遍增强。'],
    prompt: { title: '动手处理前先判断要修什么', role: '你在伸手拿工具之前先诊断音频问题。', context: '录音条件: [房间、麦克风、距离]。听到的问题: [描述]。告诉我哪些能在后期修好、哪些必须重录。', format: '两个清单: 后期能修的和修的顺序，必须重录的和要改什么条件。第二个清单请直说。' },
  },
  moises: {
    tagline: '把一首歌拆成各个乐器',
    description: '把混音好的录音分成人声、鼓、贝斯和其他，还能识别速度和调并做变调。乐手拿它来练习和改编。',
    strengths: ['从混音里单独拿出人声或某个乐器', '不太伤音质地改调或改速度', '抽掉一个声部做伴奏'],
    tips: ['先分离再改速度。反过来会把拉伸产生的杂音烤进每一条分轨。', '密的混音要做好有杂音的准备。分离在留有空隙的录音上效果最好。'],
    prompt: { title: '围绕分轨安排一次练习', role: '你是围绕一份具体录音来指导练习的教练。', context: '曲子: [曲子]。我弹的乐器: [乐器]。水平: [水平]。可用分轨是人声、鼓、贝斯和其他。用它们排一个练习计划。', format: '编号步骤。每步写静音哪些分轨、用什么速度、以及练多久再往下走。' },
  },
  codex: {
    tagline: '跑在云端的编码智能体',
    description: 'OpenAI 的 Codex 在挂载了你仓库的沙箱环境里干活，所以可以并行开几个任务，你去忙别的。CLI 和 IDE 扩展共用同一个智能体。',
    strengths: ['同时跑几个互不相干的任务', '不占着终端把任务推进完', '交回一个可评审的 PR 而不是一个补丁'],
    tips: ['给每个并行任务真正独立的范围。两个智能体改同一个文件，只会产出两个互相冲突的分支。', '把安装命令放进环境配置。装不上依赖的智能体也跑不了你的测试。'],
    prompt: { title: '给异步智能体的限定范围任务', role: '你在不追问的前提下完成一个范围明确的任务。', context: '任务: [任务]。范围内文件: [列表]。范围外: 其余一切。准备: [安装和测试命令]。如果发现需要改范围外的东西，停下来说明，不要扩大范围。', format: '一个由小提交组成的分支、摘要里贴上测试输出、以及一份你刻意没动的东西的清单。' },
  },
  'gemini-cli': {
    tagline: '终端里的开源智能体',
    description: '谷歌的开源终端智能体，免费额度慷慨，直接用 Gemini 的大上下文。它读文件、跑命令、就地修改。',
    strengths: ['对个人开发者够用的免费额度', '读陌生仓库时好使的大上下文', '通过 MCP 服务器扩展能力'],
    tips: ['在仓库根目录放一份项目上下文文件。每次会话都会读，省得你重复交代规范。', '前几次一条一条地批准命令。太早开自动批准，是它删掉你还要的东西的原因。'],
    prompt: { title: '在陌生仓库里先定位', role: '你在动手改之前先读这个代码库。', context: '我需要做这个改动: [改动]。先把相关部分现在是怎么运作的画出来: 入口、逻辑在哪、哪些测试覆盖它。先别改任何东西。', format: '带文件路径的简短地图，然后是不超过三步的改动方案，然后是你不确定的地方。' },
  },
  cline: {
    tagline: 'VS Code 里那个开放的智能体',
    description: '开源的 VS Code 智能体，用你自己的模型密钥，读文件和跑命令前都先展示出来。透明就是它的卖点。',
    strengths: ['清清楚楚看到智能体打算干什么', '用你已经在付费的那个模型', '通过 MCP 服务器扩展'],
    tips: ['先 plan 模式再 act 模式。这个划分存在的理由就是批准一个计划比回滚一次改动便宜。', '盯着状态栏里的上下文成本。大仓库会悄悄变贵。'],
    prompt: { title: 'plan 模式说明', role: '你处于规划模式。你只读和提议，不动手改。', context: '目标: [目标]。读你需要的东西，然后提出改动方案。告诉我影响范围: 还有什么碰这些文件、什么可能会坏。', format: '要改的文件和各自一行理由，按依赖排序。然后是风险一节。等我批准。' },
  },
  aider: {
    tagline: '边做边提交的结对编程',
    description: '跑在终端里，直接改文件，每次改动打一个 git 提交，所以撤销一步就是一次 revert。开源，且不挑模型。',
    strengths: ['能用 bisect 追的干净 git 历史', '想用哪个模型就用哪个', '小而聚焦的修改而不是大改写'],
    tips: ['只加和任务相关的文件。Aider 会把你加进去的都发出去，文件列表越宽账单越宽。', '仓库地图用来找东西，明确加文件用来改东西，两者分开。'],
    prompt: { title: '一个提交大小的改动', role: '你只做一个能装进一次提交的改动。', context: '改动: [改动]。只有加进本次会话的文件在范围内。如果需要别的文件，请提出来而不是绕过去。', format: '改动内容，然后是 Conventional Commits 格式的提交信息。不做没要求的重构。' },
  },
  continue: {
    tagline: '把自己的模型接进 IDE',
    description: '开源 IDE 扩展，能接任何模型包括本地跑的，还能定义自定义命令。这是可配置性最高的那个选项。',
    strengths: ['完全跑在本地模型上', '为团队定义可复用的自定义命令', '在 VS Code 和 JetBrains 里用法一致'],
    tips: ['把团队规范做成自定义命令，别每次粘贴。这才是这个工具存在的意义。', '本地模型接补全，托管模型接对话。一个看重延迟，一个看重推理。'],
    prompt: { title: '一条可复用的评审命令', role: '你按这个团队写下来的规范评审 diff。', context: '规范: [粘贴你的规则]。Diff: {{{ diff }}}。只报告违反成文规范的地方。没写下来的风格偏好不要评论。', format: '每处违规一行: 文件、行号、违反哪条、最小修法。没有就只回 clean 一个词。' },
  },
  bolt: {
    tagline: '在浏览器里跑起来的全栈应用',
    description: '在浏览器里把整个项目建好并跑起来，包括装包和起开发服务器，然后部署。本地一点配置都不需要。',
    strengths: ['零配置从提示词到能跑的应用', '对着实时预览迭代', '在同一个窗口里直接部署'],
    tips: ['第一条消息就把技术栈说死。之后再换框架等于全部重建，你要付两遍钱。', '一轮只要一个功能。一次性提一堆需求，本来好用的部分就开始坏。'],
    prompt: { title: '定下技术栈的第一条消息', role: '做一个能跑的应用。我没要的东西一个都别搭。', context: '应用: [做什么]。技术栈: [框架、样式、数据层]。需要的页面: [列表]。我没说之前不要加登录、不要加统计、不要加落地页。', format: '带上述页面的可运行应用。动手写之前先把文件树给我看。' },
  },
  lovable: {
    tagline: '从想法到带数据库的上线',
    description: '生成接好 Supabase 数据和认证的完整应用并部署。它面向的是要发产品的人，不是做原型的人。',
    strengths: ['零配置接好的认证和数据库', '第一次会话就有的部署地址', '靠对话而不是代码来修改'],
    tips: ['第一条提示词就把数据模型设计好。等二十个页面做出来再改表结构，那是最贵的路。', '上线前读一遍生成的数据库策略。行级安全的默认值就是这类项目漏数据的地方。'],
    prompt: { title: '先定数据模型', role: '你先设计数据，再设计界面。', context: '应用: [做什么]。用户: [用户类型]。在做任何界面之前，先提出表、字段、关系，以及每张表的行级安全策略。', format: '带字段和类型的表，然后是关系，然后用大白话给出每张表一条安全策略。等我批准再动手。' },
  },
  'replit-agent': {
    tagline: '建、跑、托管都在一处',
    description: '在 Replit 的云环境里构建应用，所以智能体能跑代码、读报错、托管结果。一切都在浏览器里发生。',
    strengths: ['立刻有一个可分享的托管地址', '智能体能看到真实的运行时报错', '已经挂好的数据库和密钥存储'],
    tips: ['让它自己跑起来读报错。贴报错截图严格来说更差。', '用好检查点。回到一个能跑的状态比调试一次出错的改动快。'],
    prompt: { title: '先做，再自己验证', role: '你做完、跑起来、确认能用之后才告诉我完成了。', context: '功能: [功能]。做完后启动应用、实际操作这个功能、把你看到的贴出来。报错就修好再跑一遍，然后再汇报。', format: '你做了什么、运行输出、还有什么是坏的。没跑过就不要报告成功。' },
  },
  devin: {
    tagline: '接重复活的自主工程师',
    description: '有自己的环境和浏览器，跑长的多步工程任务，定价面向把迁移和积压工作整包交出去的团队，而不是个人的单次会话。',
    strengths: ['跨大量文件的机械式迁移', '并行跑很多任务', '处理一堆定义清楚的小工单'],
    tips: ['给它重复且可验证的活。含糊的设计判断才是自主智能体烧时间的地方。', '提供一套能跑的测试。没有测试，就没有东西告诉智能体什么时候算做完。'],
    prompt: { title: '带验收标准的迁移', role: '你在做机械式迁移。你不重新设计任何东西。', context: '在整个仓库里把 [原] 迁到 [新]。模式是: [用一组前后示例说明变换]。验收: [测试命令] 通过且行为不变。', format: '每个模块一个 PR，各自通过测试命令。列出模式不适用的文件并说明原因。' },
  },
  'jetbrains-ai': {
    tagline: '建在 IDE 自己的代码模型之上',
    description: 'JetBrains AI Assistant 跑在 IDE 已有的静态分析之上，所以重构建议基于真实的符号索引，而不是文本相似度。',
    strengths: ['尊重真实引用的重构', '带类型信息地解释陌生代码', '贴合项目结构的测试生成'],
    tips: ['机械的事用内建重构，需要判断的才交给 AI。混着用会丢掉前者的安全性。', '提问前先精确选中范围。它基于你的选区推理，选区含糊答案就含糊。'],
    prompt: { title: '看着引用做的重构', role: '你依据真实的调用点重构，而不是依据猜测。', context: '把 [类或方法] 重构成 [目标]。提议前先看完 IDE 报告的每一处引用。凡是改动会改变行为而不只是形状的调用点，都标出来。', format: '提议的签名，然后是调用点列表和各处的变化，然后把有风险的单独列出来。' },
  },
  'amazon-q': {
    tagline: '认得你 AWS 账号的开发助手',
    description: '在了解你 AWS 资源的前提下回答，扫描安全问题，并把大型框架升级作为托管的转换任务来跑。',
    strengths: ['回答关于你自己 AWS 资源的问题', 'Java 和 .NET 版本的自动升级', '集成在 IDE 里的安全扫描'],
    tips: ['框架升级用转换功能，别在对话里让它一个文件一个文件改。那是另一条更好的路径。', '让它注明依据的是哪条 AWS 服务限制或策略。云上的答案老得很快。'],
    prompt: { title: '对照要求检查基础设施', role: '你对照给定要求检查基础设施，每次都引用具体的配置项。', context: '要求: [要求，例如全面启用静态加密]。检查本账号中的相关资源，报告实际配置值而不是默认值。', format: '表格: 资源、当前设置、是否满足、需要做的具体改动。按风险排序。' },
  },
  tabnine: {
    tagline: '能跑在防火墙里的补全',
    description: '支持本地和离网部署，模型还能用你自己的代码库训练，这就是它在受监管环境里活下来的原因。',
    strengths: ['完全本地运行，不发外部请求', '学习你代码库自己的写法', '训练数据来源可追溯'],
    tips: ['如果套餐允许就用自家仓库训练。在有自己习惯的代码库里用通用补全，是两头都不讨好。', '在单体仓库里把上下文范围限定为当前项目。跨项目的建议在这里通常是错的。'],
    prompt: { title: '照着自家写法来', role: '哪怕和通行做法不同，你也照这个代码库现有的写法写代码。', context: '我们现在 [例如错误处理] 是这么做的: [粘贴两个例子]。完全按这个写法实现 [你要的东西]。不要现代化它。', format: '只要代码，命名、结构和错误处理都和例子一致。如果你觉得这个写法有问题，另外单独说。' },
  },
  qodo: {
    tagline: '测试和评审才是正戏',
    description: '重心在测试生成和 PR 评审而不是写功能，通过分析行为和覆盖缺口来提出真正缺的那些测试。',
    strengths: ['找出没覆盖的分支，而不是再加一条正常路径测试', '带修改建议的结构化 PR 评审', '把遗留代码的覆盖率提上去'],
    tips: ['把它指向覆盖率报告而不是文件。知道哪里有缺口的是报告，不是文件本身。', '拒绝那些只断言实现细节的测试。照着代码写的测试什么都抓不住。'],
    prompt: { title: '为没覆盖的部分写测试', role: '你为行为写测试，绝不为实现细节写测试。', context: '文件: [文件]。覆盖率报告显示这些行未覆盖: [粘贴]。为未覆盖的行为写测试。如果某行不可达，就直说，不要硬造一个测试。', format: '用现有框架，一个测试一个行为，命名描述行为。把你判定为不可达的列出来。' },
  },
  coderabbit: {
    tagline: '每个 PR 都读的评审员',
    description: '自动在 PR 上留下行级反馈和摘要，在人类评审员打开 diff 之前先把机械性问题挑掉。',
    strengths: ['每个 PR 都有一致的第一轮评审', '带修改建议的行级评论', '学习你的团队会忽略哪类评论'],
    tips: ['早点按团队规范配置规则。没配过的评审员只会制造噪音，然后被静音。', '把它当第一轮而不是唯一一轮。它抓机械问题，漏设计问题。'],
    prompt: { title: '机器人不该评论什么', role: '你在写一份评审配置，而不是一次评审。', context: '我们团队已经在 CI 里强制 [linter、格式化工具]。我们的规范是: [列表]。写出评审范围: 自动评审员该指出什么、必须对什么保持沉默。', format: '两个清单，指出和忽略，每项一行。然后三个有用的评论示例和三个属于噪音的示例。' },
  },
  warp: {
    tagline: '会自己干活的终端',
    description: '把命令重构成结构化的块，并加了一个能跑多步操作、读输出并自我纠正的智能体。',
    strengths: ['找回并分享你上个月跑过的命令', '智能体读着每一步结果推进的多步操作', '就地解释一条报错信息'],
    tips: ['让智能体自己读失败输出，别去描述它。终端是唯一一个证据本来就摆在眼前的地方。', '对破坏性操作要求确认。一个能不经确认执行 rm 的智能体是一个糟糕的下午。'],
    prompt: { title: '先诊断再动手', role: '你在改任何东西之前先诊断，并且绝不在未询问的情况下执行破坏性命令。', context: '症状: [哪里不对]。先用只读命令排查。在提修复方案之前，先告诉我你发现了什么。', format: '你跑了哪些命令、各自显示了什么，然后是诊断，然后是需要我批准的修复命令。' },
  },
  manus: {
    tagline: '交还成品的智能体',
    description: '在自己的虚拟机里跑长时间的自主会话，浏览网页、写代码，产出报告、表格或小网站这样的成品。',
    strengths: ['以一份文档收尾的数小时研究', '无人看管地浏览和收集数据', '交付能用的成品而不是操作说明'],
    tips: ['把成品描述清楚，包括格式和篇幅。含糊的目标换来的是长会话和失望的结尾。', '给它一个停止条件。自主智能体是朝着继续做下去优化的。'],
    prompt: { title: '先把成品定下来', role: '你要产出的是一件具体的成品。研究是为它服务的。', context: '成品: [确切格式，例如带 3 张图表的 6 页 PDF]。要回答的问题: [问题]。优先来源: [类型]。成品完成时就停，而不是话题穷尽时才停。', format: '成品本身，加一份带日期的来源清单。无法核实的要标出来而不是略过。' },
  },
  genspark: {
    tagline: '一个智能体，多种输出形式',
    description: '把搜索、幻灯片、表格甚至自动打电话都塞进一个智能体，所以一个研究问题可以直接以一份汇报稿收尾。',
    strengths: ['以一份稿子或表格收尾的研究', '带来源的选项对比', '不用重来就切换输出形式'],
    tips: ['研究开始前就说清楚输出该是什么。事后再改格式会丢掉它已经搭好的结构。', '核对对比表上的引用。汇总过的对比是错误藏得最舒服的地方。'],
    prompt: { title: '研究直接变成汇报稿', role: '你做的是决策稿，不是研究综述。', context: '要做的决定: [决定]。选项: [列表]。标准: [列表]。听众: [谁来决定]。每一页都必须把决定往前推一步。', format: '[n] 页。每页一条论断作标题，下面是证据和引用来源。最后一页是建议和它最大的风险。' },
  },
  dify: {
    tagline: '不用框架也能做 LLM 应用',
    description: '提供检索增强应用和智能体工作流的可视化搭建，带提示词版本管理、评估和日志。可以自部署，这对私有数据很关键。',
    strengths: ['不写胶水代码就搭出检索应用', '给提示词做版本管理并对比输出', '和自己的数据放在一起自部署'],
    tips: ['在动提示词之前先把检索质量弄对。这类应用里大部分糟糕回答，都是穿着提示词外衣的检索失败。', '用日志来攒评估集。真实用户的问题比你自己编的强。'],
    prompt: { title: '一个有据可依的回答节点', role: '你只根据下面检索到的上下文作答。', context: '检索到的上下文:\n{{context}}\n\n用户问题: {{query}}\n\n如果上下文里没有答案，就说没有，并建议换个什么词去搜。不要用常识作答。', format: '两三句话，然后是用到的来源标题。如果没有相关内容，只返回未找到的提示。' },
  },
  flowise: {
    tagline: '画布上的链和智能体',
    description: '开源的节点编辑器，用来搭链、智能体和检索流程，可以部署成 API 或可嵌入的对话组件。',
    strengths: ['可视化地做检索流程原型', '把流程部署成 API 端点', '整套跑在自己的服务器上'],
    tips: ['连起来之前先单独测每个节点。断掉的链只会在最后给你一个没用的报错。', '把流程导出成 JSON 放进 git。画布用来编辑，文件用来评审。'],
    prompt: { title: '连线之前先写清规格', role: '你在为将要在画布上连线的人写规格。', context: '目标: [这个流程要做什么]。输入: [进来的是什么]。数据源: [列表]。约束: [延迟或成本上限]。', format: '按顺序列节点，每个写类型、关键设置和传给下一个什么。标出你会在哪里加回退以及为什么。' },
  },
  gumloop: {
    tagline: '中间夹着模型的自动化',
    description: '搭那种关键一步是 AI 判断而不是规则的工作流，并能一次跑上几百行。',
    strengths: ['在一大批数据上跑一个判断步骤', '在同一条流程里抓取并补全数据', '规则写不成条件表达式的自动化'],
    tips: ['跑一千行之前先用十行测 AI 那一步。一条对了 90% 的提示词，就是 100 行错的。', '把 AI 那一步的输出限定在固定取值里。自动化中间的自由文本会把下游冲垮。'],
    prompt: { title: '不会跑偏的判断步骤', role: '你负责分类。你只返回允许值中的一个。', context: '允许值: [列表]。输入: {{input}}。依据 [判断标准] 决定。如果输入为空或不可读，返回 unknown。', format: '一个允许值。别的一律不要。不带标点、不带解释、不带引号。' },
  },
  gamma: {
    tagline: '不像模板的稿子',
    description: '把提纲变成演示稿、文档或网页，版式会跟着内容变，还能导出成别人期待的格式。',
    strengths: ['提纲一步变成排好版的稿子', '版式会适应内容而不是把内容塞进格子', '同一份内容做成稿子、文档或网页'],
    tips: ['给它一份带你自己标题的真提纲。只给一个主题，你会拿到一份关于那个主题的平庸稿子。', '一页一个观点。它跟着你的结构走，所以塞了三个观点的一页还是三个观点。'],
    prompt: { title: '为生成器写的提纲', role: '你在写一份稿子生成器将据以构建的提纲。', context: '主题: [主题]。听众: [听众]。篇幅: [n] 页。每页的标题写成一句完整的论断，而不是一个标签。下面列两三条支撑，并注明该配什么图。', format: '编号的页。标题是完整句子。要点 12 词以内。配图说明放方括号里。' },
  },
  napkin: {
    tagline: '把文字变成能改的图',
    description: '读一段文字并提出符合其逻辑的图示，返回的是可编辑矢量而不是图片。它把解释里画图那一步去掉了。',
    strengths: ['把说明自动变成图示', '给幻灯片和文档用的可编辑矢量', '给同一段文字提供几种视觉表达'],
    tips: ['把段落写得让关系显式化。它可视化的是你写下的逻辑，不是你心里的逻辑。', '挑符合你论点的图，不是最好看的那张。一张漂亮但错的图比纯文字更糟。'],
    prompt: { title: '写出好可视化的文字', role: '你在写一段将被转成图示的文字。', context: '用一段话解释 [概念]。把每一层关系都写明确: 什么导致什么、什么包含什么、什么在什么之前。不要用比喻。', format: '一段话，90 词以内。每句陈述一层关系。实体的名称全篇保持一致。' },
  },
  elicit: {
    tagline: '连数据一起抽出来的文献综述',
    description: '搜索学术论文并把指定字段逐篇抽进表格，把原本要几周的系统综述变成一次结构化的过程。',
    strengths: ['跨大量论文抽取同样的字段', '快速筛选一大批论文', '从文献里做出对比表'],
    tips: ['搜索之前先定好抽取的列。等攒了 200 篇再来想什么才重要，综述就是这么卡住的。', '拿原文抽查抽取结果。抽取错误很安静，而且会累积。'],
    prompt: { title: '搜索之前先定抽取项', role: '你在设计一次系统性抽取，而不是给一个领域写综述。', context: '研究问题: [问题]。纳入标准: [标准]。排除标准: [标准]。提出每篇论文要抽取的列，使最终的表格能直接回答这个问题。', format: '列名加一行定义，以及论文未报告该项时记什么。然后给出你会用的检索词。' },
  },
  consensus: {
    tagline: '整体证据到底在说什么',
    description: '搜索同行评审论文，并展示它们在某个具体问题上如何分布于是、否和不确定，让人看到的是证据的形状而不是单篇研究。',
    strengths: ['看结论是一致还是冲突', '找到某个问题上的元分析', '快速拿一条说法去对照同行评审文献'],
    tips: ['问一个能用是或否回答的问题。工具是围绕这种形状建的，开放式问题结果会弱。', '先看样本量和研究设计，再看那个共识指标。十项小研究不等于一个已定论的问题。'],
    prompt: { title: '把问题打磨成能检索证据的形状', role: '你把含糊的问题改写成文献能回答的形式。', context: '我想知道: [含糊的问题]。把它改写成三个明确了人群、干预和结局的是否类问题，然后说哪一个最接近我的本意。', format: '三个问题，每个一行。然后一段话说先搜哪个，以及一个弱答案会长什么样。' },
  },
  otter: {
    tagline: '自己送上门的会议纪要',
    description: '按日历加入会议，做带说话人标注的转写，并输出含行动项的摘要。主流会议平台都支持。',
    strengths: ['自动加入日程会议并转写', '抽出带负责人的行动项', '把每场会议变成可搜索的存档'],
    tips: ['告诉参会者正在录音。这在很多地方是法律要求，在哪里都是信任要求。', '早点把说话人姓名改对一次。之后所有摘要都会继承转写稿里的标签。'],
    prompt: { title: '把摘要改写成承诺清单', role: '你在抽取承诺，不是在总结对话。', context: '会议转写稿: [粘贴]。只挑出谁说了会去做什么、说了什么时候做完。只讨论过但没人承诺的一律忽略。', format: '表格: 负责人、承诺、日期。然后列出需要决策但目前没有负责人的事项。' },
  },
  granola: {
    tagline: '会议里不出现机器人的笔记',
    description: '在本地捕捉系统音频，增强你自己打的笔记，而不是作为一个可见的参会者加进来。通话里没人看到有录音者。',
    strengths: ['参会者名单里不会冒出机器人', '增强你自己的笔记而不是替代它', '任何在你机器上播放的通话都适用'],
    tips: ['开会时还是要打点零散笔记。工具放大的是你标记过的东西，所以你标什么决定了输出是什么。', '把会中的疑问也当笔记打进去。它们之后会变成摘要的结构。'],
    prompt: { title: '把零散笔记变成简报', role: '你根据转写稿把我的速记展开，但不编造我没记的东西。', context: '我在通话中的笔记: [粘贴]。完整转写稿: [粘贴]。用实际说过的话把每条笔记展开。转写稿里没有支撑的笔记标为未核实。', format: '每条笔记一节，展开成两三句。未核实的笔记单独列在最后。' },
  },
  glean: {
    tagline: '横跨公司所有工具的搜索',
    description: '索引公司的各种工具，并在尊重每个人既有权限的前提下作答，所以答案会随提问者而变。',
    strengths: ['从散落在多个工具里的文档中取答案', '感知权限，不该看到的看不到', '找到某个主题的负责人而不只是文档'],
    tips: ['问是什么的同时也问谁负责。找到对的人往往是更快的路。', '发现过期文档就报上去。索引会如实反映你们知识库的腐坏程度。'],
    prompt: { title: '同时找到当前答案和它的负责人', role: '你从公司资料作答，并且总是注明来源及其新旧。', context: '问题: [问题]。优先用最近更新过的资料。如果两份资料冲突，把两份连同日期都列出来，并指出各自可能的负责人。', format: '两句话的答案。然后是带最后更新日期的来源。然后是需要确认时该找谁。' },
  },
  'copilot-studio': {
    tagline: '建在公司系统之上的智能体',
    description: '微软的低代码智能体搭建工具，连接内部数据并据此行动，部署到 Teams、SharePoint 或网站上。',
    strengths: ['把智能体接到既有的企业系统上', '部署到人本来就在的 Teams 里', '合规团队认可的治理与审计'],
    tips: ['先定义升级转交的路径，再定义正常路径。内部智能体的价值常常在于干净地把事情交出去。', '一开始把知识源的范围收窄。宽泛的索引会造出一个对什么都自信地答错的智能体。'],
    prompt: { title: '智能体的范围与转交', role: '你只处理下面列出的主题，其余一律立刻转交。', context: '范围内: [主题列表]。范围外: 其余一切，特别是 [列出容易混淆的相邻主题]。知识源: [列表]。超出范围或没把握时，附上摘要转交给 [团队]。', format: '四句话以内的回答并注明来源。转交时说明原因和你已经收集到的信息。' },
  },
}
