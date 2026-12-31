export interface MemoryVerse {
  id: string
  reference: string
  text: string
  translation: 'KJV'
}

export const STARTER_VERSES: MemoryVerse[] = [
  {
    id: 'john-3-16',
    reference: 'John 3:16',
    translation: 'KJV',
    text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
  },
  {
    id: 'psalm-23-1',
    reference: 'Psalm 23:1',
    translation: 'KJV',
    text: 'The Lord is my shepherd; I shall not want.',
  },
  {
    id: 'philippians-4-13',
    reference: 'Philippians 4:13',
    translation: 'KJV',
    text: 'I can do all things through Christ which strengtheneth me.',
  },
  {
    id: 'romans-8-28',
    reference: 'Romans 8:28',
    translation: 'KJV',
    text: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',
  },
  {
    id: 'proverbs-3-5-6',
    reference: 'Proverbs 3:5-6',
    translation: 'KJV',
    text: 'Trust in the Lord with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.',
  },
  {
    id: 'joshua-1-9',
    reference: 'Joshua 1:9',
    translation: 'KJV',
    text: 'Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the Lord thy God is with thee whithersoever thou goest.',
  },
  {
    id: 'isaiah-41-10',
    reference: 'Isaiah 41:10',
    translation: 'KJV',
    text: 'Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.',
  },
  {
    id: 'jeremiah-29-11',
    reference: 'Jeremiah 29:11',
    translation: 'KJV',
    text: 'For I know the thoughts that I think toward you, saith the Lord, thoughts of peace, and not of evil, to give you an expected end.',
  },
]
