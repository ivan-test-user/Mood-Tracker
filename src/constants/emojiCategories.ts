export enum EmojiCategory {
  CLASSIC = 'Обычные',
  ANIMALS = 'Животные',
  CATS = 'Котики',
  MISC = 'Разное'
}

export const CATEGORY_EMOJIS: Record<EmojiCategory, string[]> = {
  [EmojiCategory.CLASSIC]: ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰", "😘", "😗", "😙", "😚"],
  [EmojiCategory.ANIMALS]: ["🐶", "🐕", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷", "🐸", "🐵", "🙉", "🙊", "🐒", "🐔", "🐧", "🐦", "🦆"],
  [EmojiCategory.CATS]: ["😺", "😸", "😹", "😻", "😼", "😽", "🙀", "😿", "🐈", "🐾"],
  [EmojiCategory.MISC]: ["👽", "🤖", "🎃", "💀", "☠️", "👾", "👹", "👺", "🧙", "🧚", "🧛", "🧝", "🎭", "✨", "🌟", "💫", "⚡"]
};
