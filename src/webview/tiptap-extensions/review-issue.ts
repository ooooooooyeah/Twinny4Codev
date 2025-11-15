import { Mark, markInputRule, markPasteRule } from "@tiptap/core"

export interface ReviewIssueOptions {
  HTMLAttributes: Record<string, any>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    reviewIssue: {
      setReviewIssue: (attrs: { id: string; message: string; suggestion?: string }) => ReturnType
      unsetReviewIssue: () => ReturnType
    }
  }
}

export const ReviewIssue = Mark.create<ReviewIssueOptions>({
  name: "reviewIssue",

  addOptions() {
    return {
      HTMLAttributes: {}
    }
  },

  parseHTML() {
    return [
      {
        tag: "span[data-review-issue]"
      }
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "span",
      {
        ...HTMLAttributes,
        "data-review-issue": HTMLAttributes.id,
        class: "twinny-review-issue"
      },
      0
    ]
  },

  addAttributes() {
    return {
      id: {
        default: null
      },
      message: {
        default: ""
      },
      suggestion: {
        default: ""
      }
    }
  },

  addCommands() {
    return {
      setReviewIssue:
        (attrs) =>
        ({ tr, state, dispatch }) => {
          const { selection } = state
          if (!dispatch) return true
          tr.addMark(selection.from, selection.to, this.type.create(attrs))
          dispatch(tr)
          return true
        },
      unsetReviewIssue:
        () =>
        ({ tr, state, dispatch }) => {
          const { selection } = state
          if (!dispatch) return true
          tr.removeMark(selection.from, selection.to, this.type)
          dispatch(tr)
          return true
        }
    }
  }
})
