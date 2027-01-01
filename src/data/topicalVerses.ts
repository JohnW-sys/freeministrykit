export interface TopicalVerse {
  ref: string
  text: string
}

export interface Topic {
  id: string
  title: string
  verses: TopicalVerse[]
}

export const TOPICS: Topic[] = [
  { id: 'anxiety', title: 'Anxiety & Peace', verses: [
    { ref: 'Philippians 4:6-7', text: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.' },
    { ref: 'John 14:27', text: 'Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.' },
  ]},
  { id: 'prayer', title: 'Prayer', verses: [
    { ref: 'Matthew 7:7', text: 'Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you.' },
    { ref: '1 Thessalonians 5:17', text: 'Pray without ceasing.' },
  ]},
  { id: 'forgiveness', title: 'Forgiveness', verses: [
    { ref: 'Ephesians 4:32', text: 'And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ’s sake hath forgiven you.' },
    { ref: '1 John 1:9', text: 'If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.' },
  ]},
  { id: 'grief', title: 'Grief & Comfort', verses: [
    { ref: 'Psalm 34:18', text: 'The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.' },
    { ref: 'Matthew 5:4', text: 'Blessed are they that mourn: for they shall be comforted.' },
  ]},
  { id: 'leadership', title: 'Leadership', verses: [
    { ref: 'Mark 10:45', text: 'For even the Son of man came not to be ministered unto, but to minister, and to give his life a ransom for many.' },
    { ref: '1 Peter 5:2-3', text: 'Feed the flock of God which is among you, taking the oversight thereof... neither as being lords over God’s heritage, but being ensamples to the flock.' },
  ]},
  { id: 'marriage', title: 'Marriage & Family', verses: [
    { ref: 'Ephesians 5:25', text: 'Husbands, love your wives, even as Christ also loved the church, and gave himself for it.' },
    { ref: 'Joshua 24:15', text: 'As for me and my house, we will serve the LORD.' },
  ]},
  { id: 'generosity', title: 'Generosity', verses: [
    { ref: '2 Corinthians 9:7', text: 'Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.' },
    { ref: 'Acts 20:35', text: 'It is more blessed to give than to receive.' },
  ]},
  { id: 'faith', title: 'Faith & Doubt', verses: [
    { ref: 'Hebrews 11:1', text: 'Now faith is the substance of things hoped for, the evidence of things not seen.' },
    { ref: 'Mark 9:24', text: 'Lord, I believe; help thou mine unbelief.' },
  ]},
  { id: 'hope', title: 'Hope', verses: [
    { ref: 'Romans 15:13', text: 'Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.' },
    { ref: 'Lamentations 3:22-23', text: 'It is of the LORD’s mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.' },
  ]},
  { id: 'unity', title: 'Unity', verses: [
    { ref: 'Psalm 133:1', text: 'Behold, how good and how pleasant it is for brethren to dwell together in unity!' },
    { ref: 'Ephesians 4:3', text: 'Endeavouring to keep the unity of the Spirit in the bond of peace.' },
  ]},
  { id: 'suffering', title: 'Suffering', verses: [
    { ref: 'Romans 8:28', text: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.' },
    { ref: '2 Corinthians 4:17', text: 'For our light affliction, which is but for a moment, worketh for us a far more exceeding and eternal weight of glory.' },
  ]},
  { id: 'guidance', title: 'Guidance', verses: [
    { ref: 'Psalm 119:105', text: 'Thy word is a lamp unto my feet, and a light unto my path.' },
    { ref: 'Proverbs 3:5-6', text: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.' },
  ]},
  { id: 'love', title: 'Love', verses: [
    { ref: '1 Corinthians 13:4', text: 'Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up.' },
    { ref: 'John 13:34', text: 'A new commandment I give unto you, That ye love one another; as I have loved you, that ye also love one another.' },
  ]},
  { id: 'wisdom', title: 'Wisdom', verses: [
    { ref: 'James 1:5', text: 'If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.' },
    { ref: 'Proverbs 9:10', text: 'The fear of the LORD is the beginning of wisdom: and the knowledge of the holy is understanding.' },
  ]},
  { id: 'salvation', title: 'Salvation', verses: [
    { ref: 'Romans 10:9', text: 'That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.' },
    { ref: 'Ephesians 2:8', text: 'For by grace are ye saved through faith; and that not of yourselves: it is the gift of God.' },
  ]},
  { id: 'spirit', title: 'Holy Spirit', verses: [
    { ref: 'John 14:26', text: 'But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things.' },
    { ref: 'Galatians 5:22-23', text: 'But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance.' },
  ]},
  { id: 'church', title: 'Church', verses: [
    { ref: 'Hebrews 10:25', text: 'Not forsaking the assembling of ourselves together, as the manner of some is; but exhorting one another.' },
    { ref: 'Acts 2:42', text: 'And they continued stedfastly in the apostles’ doctrine and fellowship, and in breaking of bread, and in prayers.' },
  ]},
  { id: 'work', title: 'Work', verses: [
    { ref: 'Colossians 3:23', text: 'And whatsoever ye do, do it heartily, as to the Lord, and not unto men.' },
    { ref: 'Ecclesiastes 9:10', text: 'Whatsoever thy hand findeth to do, do it with thy might.' },
  ]},
  { id: 'humility', title: 'Humility', verses: [
    { ref: 'Philippians 2:3', text: 'Let nothing be done through strife or vainglory; but in lowliness of mind let each esteem other better than themselves.' },
    { ref: 'James 4:10', text: 'Humble yourselves in the sight of the Lord, and he shall lift you up.' },
  ]},
  { id: 'courage', title: 'Courage', verses: [
    { ref: 'Joshua 1:9', text: 'Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.' },
    { ref: 'Isaiah 41:10', text: 'Fear thou not; for I am with thee: be not dismayed; for I am thy God.' },
  ]},
  { id: 'joy', title: 'Joy', verses: [
    { ref: 'Psalm 16:11', text: 'In thy presence is fulness of joy; at thy right hand there are pleasures for evermore.' },
    { ref: 'Nehemiah 8:10', text: 'The joy of the LORD is your strength.' },
  ]},
  { id: 'patience', title: 'Patience', verses: [
    { ref: 'James 5:8', text: 'Be ye also patient; stablish your hearts: for the coming of the Lord draweth nigh.' },
    { ref: 'Romans 12:12', text: 'Rejoicing in hope; patient in tribulation; continuing instant in prayer.' },
  ]},
  { id: 'worship', title: 'Worship', verses: [
    { ref: 'John 4:24', text: 'God is a Spirit: and they that worship him must worship him in spirit and in truth.' },
    { ref: 'Psalm 95:6', text: 'O come, let us worship and bow down: let us kneel before the LORD our maker.' },
  ]},
  { id: 'evangelism', title: 'Evangelism', verses: [
    { ref: 'Matthew 28:19', text: 'Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost.' },
    { ref: 'Romans 1:16', text: 'For I am not ashamed of the gospel of Christ: for it is the power of God unto salvation to every one that believeth.' },
  ]},
  { id: 'justice', title: 'Justice', verses: [
    { ref: 'Micah 6:8', text: 'He hath shewed thee, O man, what is good; and what doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?' },
    { ref: 'Isaiah 1:17', text: 'Learn to do well; seek judgment, relieve the oppressed, judge the fatherless, plead for the widow.' },
  ]},
]

export function searchTopics(query: string): Topic[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return TOPICS
  return TOPICS.filter((topic) => {
    const haystack = `${topic.title} ${topic.verses.map((verse) => `${verse.ref} ${verse.text}`).join(' ')}`.toLowerCase()
    return haystack.includes(needle)
  })
}
