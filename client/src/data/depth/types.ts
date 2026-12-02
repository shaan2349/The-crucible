/** The A* layer for a topic: the depth a top-band answer draws on. */
export interface Depth {
  /** Three judgements a student could defend in an essay. */
  lines: { thesis: string; evidence: string; mustAnswer: string }[]
  /** Who replies to whom, and where they disagree. */
  conversations: { who: string; replyTo: string; point: string }[]
  /** Primary texts the specification names or suggests, and what they really claim. */
  texts?: { text: string; claim: string }[]
  /** Mistakes that cost marks. */
  mistakes: string[]
  /** Links to other topics that strengthen an argument. */
  links: { topic: string; link: string }[]
}
