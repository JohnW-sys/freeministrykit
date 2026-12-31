export type GuideTemplate = 'discovery' | 'oia' | 'recap'
export type GroupLength = 45 | 60 | 90

export interface GuideBlock {
  id: string
  title: string
  minutes: number
  tip: string
  prompts: string[]
}

export interface DiscussionGuide {
  title: string
  passage: string
  length: GroupLength
  template: GuideTemplate
  blocks: GuideBlock[]
}

export const TEMPLATE_LABELS: Record<GuideTemplate, string> = {
  discovery: 'Discovery Bible Study',
  oia: 'Observation–Interpretation–Application',
  recap: 'Sermon Recap',
}

function timeSplit(length: GroupLength): number[] {
  if (length === 45) return [5, 8, 22, 10]
  if (length === 90) return [10, 12, 48, 20]
  return [6, 10, 32, 12]
}

export function generateDiscussionGuide(input: {
  title: string
  passage: string
  length: GroupLength
  template: GuideTemplate
}): DiscussionGuide {
  const passage = input.passage.trim() || 'the assigned passage'
  const title = input.title.trim() || `${TEMPLATE_LABELS[input.template]}: ${passage}`
  const [open, read, discuss, close] = timeSplit(input.length)

  if (input.template === 'discovery') {
    return {
      title,
      passage: input.passage,
      length: input.length,
      template: input.template,
      blocks: [
        {
          id: 'open',
          title: 'Welcome and prayer',
          minutes: open,
          tip: 'Keep the opening short so the Word has the most time.',
          prompts: [
            'How did you see God at work since we last met?',
            'Ask the Holy Spirit to make this passage clear and personal.',
          ],
        },
        {
          id: 'read',
          title: 'Hear the passage',
          minutes: read,
          tip: 'Read twice, using two voices if you can. Then close the Bibles for a retelling.',
          prompts: [
            `Read ${passage} aloud.`,
            'Retell the passage in your own words without looking back.',
            'What details did the group remember, and what was missed?',
          ],
        },
        {
          id: 'discuss',
          title: 'Discover together',
          minutes: discuss,
          tip: 'Stay in the text. Let quieter members answer before you add your own thoughts.',
          prompts: [
            'What does this passage show us about God?',
            'What does this passage show us about people?',
            'Is there a command to obey, a promise to trust, or a warning to heed?',
          ],
        },
        {
          id: 'close',
          title: 'Obey and share',
          minutes: close,
          tip: 'Ask for one concrete step, then pray for one another by name.',
          prompts: [
            'If this is God’s Word, how will I obey it this week?',
            'Who will I share this passage with before we meet again?',
            'How can we pray for one another?',
          ],
        },
      ],
    }
  }

  if (input.template === 'oia') {
    return {
      title,
      passage: input.passage,
      length: input.length,
      template: input.template,
      blocks: [
        {
          id: 'open',
          title: 'Gather and pray',
          minutes: open,
          tip: 'Name the passage and the one question you hope the group will carry home.',
          prompts: [
            `Open in prayer and read ${passage}.`,
            'What is happening in the surrounding context?',
          ],
        },
        {
          id: 'observe',
          title: 'Observation: What does it say?',
          minutes: read + Math.round(discuss / 3),
          tip: 'Collect facts before opinions. Repeated words and contrasts are gifts.',
          prompts: [
            'Who is speaking, and who is listening?',
            'What words, commands, or images are repeated?',
            'What surprises you or raises a question?',
          ],
        },
        {
          id: 'interpret',
          title: 'Interpretation: What does it mean?',
          minutes: Math.round((discuss * 2) / 3),
          tip: 'Ask what the first hearers would have understood before jumping to today.',
          prompts: [
            'What did this mean to the original audience?',
            'How does this passage fit the message of the whole book?',
            'What does it teach about God, Christ, sin, or grace?',
          ],
        },
        {
          id: 'apply',
          title: 'Application and prayer',
          minutes: close,
          tip: 'Move from “we should” to “I will.” Write the step down.',
          prompts: [
            'What should we believe because of this text?',
            'What should we stop, start, or continue this week?',
            'How shall we pray in light of what we have read?',
          ],
        },
      ],
    }
  }

  return {
    title,
    passage: input.passage,
    length: input.length,
    template: input.template,
    blocks: [
      {
        id: 'open',
        title: 'Reconnect',
        minutes: open,
        tip: 'Give people a low-pressure way back into the room and the sermon.',
        prompts: [
          'What was one line or moment from Sunday that stayed with you?',
          `Read ${passage} together again.`,
        ],
      },
      {
        id: 'recall',
        title: 'Recall the message',
        minutes: read,
        tip: 'Let the group reconstruct the sermon before you fill in gaps.',
        prompts: [
          'What was the big idea of the message?',
          'Which Scripture carried the weight of the sermon?',
        ],
      },
      {
        id: 'discuss',
        title: 'Press it home',
        minutes: discuss,
        tip: 'Ask for stories, not only opinions. Application grows in the particular.',
        prompts: [
          'Where did this message comfort you, and where did it confront you?',
          'What would change in our homes, work, or church if we believed this?',
          'What resistance do we feel when we try to live this out?',
        ],
      },
      {
        id: 'close',
        title: 'Practice and pray',
        minutes: close,
        tip: 'End with one shared practice and unhurried prayer.',
        prompts: [
          'What is one step of obedience before next Sunday?',
          'Who needs encouragement from this group this week?',
          'Pray the sermon back to God in your own words.',
        ],
      },
    ],
  }
}

export function guidePlainText(guide: DiscussionGuide): string {
  const lines = [
    guide.title,
    guide.passage ? `Passage: ${guide.passage}` : '',
    `${guide.length} minutes · ${TEMPLATE_LABELS[guide.template]}`,
    '',
  ]
  for (const block of guide.blocks) {
    lines.push(`${block.title} (${block.minutes} min)`)
    lines.push(`Tip: ${block.tip}`)
    for (const prompt of block.prompts) lines.push(`- ${prompt}`)
    lines.push('')
  }
  return lines.filter((line, index) => line !== '' || lines[index - 1] !== '').join('\n').trim()
}
