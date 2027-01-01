export interface GospelPassage {
  ref: string
  text: string
}

export interface GospelEvent {
  id: string
  title: string
  matthew?: GospelPassage
  mark?: GospelPassage
  luke?: GospelPassage
  john?: GospelPassage
}

export const GOSPEL_EVENTS: GospelEvent[] = [
  {
    id: 'birth',
    title: 'Birth of Jesus',
    matthew: { ref: 'Matthew 1:21', text: 'And she shall bring forth a son, and thou shalt call his name JESUS: for he shall save his people from their sins.' },
    luke: { ref: 'Luke 2:11', text: 'For unto you is born this day in the city of David a Saviour, which is Christ the Lord.' },
  },
  {
    id: 'magi',
    title: 'Visit of the Wise Men',
    matthew: { ref: 'Matthew 2:11', text: 'And when they were come into the house, they saw the young child with Mary his mother, and fell down, and worshipped him.' },
  },
  {
    id: 'boy-temple',
    title: 'Jesus in the Temple at Twelve',
    luke: { ref: 'Luke 2:49', text: 'How is it that ye sought me? wist ye not that I must be about my Father’s business?' },
  },
  {
    id: 'baptism',
    title: 'Baptism of Jesus',
    matthew: { ref: 'Matthew 3:16-17', text: 'And Jesus, when he was baptized, went up straightway out of the water... and lo a voice from heaven, saying, This is my beloved Son, in whom I am well pleased.' },
    mark: { ref: 'Mark 1:10-11', text: 'And straightway coming up out of the water, he saw the heavens opened, and the Spirit like a dove descending upon him.' },
    luke: { ref: 'Luke 3:21-22', text: 'Jesus also being baptized, and praying, the heaven was opened, and the Holy Ghost descended in a bodily shape like a dove upon him.' },
  },
  {
    id: 'temptation',
    title: 'Temptation in the Wilderness',
    matthew: { ref: 'Matthew 4:4', text: 'It is written, Man shall not live by bread alone, but by every word that proceedeth out of the mouth of God.' },
    mark: { ref: 'Mark 1:13', text: 'And he was there in the wilderness forty days, tempted of Satan; and was with the wild beasts; and the angels ministered unto him.' },
    luke: { ref: 'Luke 4:4', text: 'It is written, That man shall not live by bread alone, but by every word of God.' },
  },
  {
    id: 'cana',
    title: 'Wedding at Cana',
    john: { ref: 'John 2:11', text: 'This beginning of miracles did Jesus in Cana of Galilee, and manifested forth his glory; and his disciples believed on him.' },
  },
  {
    id: 'nicodemus',
    title: 'Jesus and Nicodemus',
    john: { ref: 'John 3:16', text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.' },
  },
  {
    id: 'samaritan-woman',
    title: 'Woman at the Well',
    john: { ref: 'John 4:14', text: 'But whosoever drinketh of the water that I shall give him shall never thirst; but the water that I shall give him shall be in him a well of water springing up into everlasting life.' },
  },
  {
    id: 'call-disciples',
    title: 'Calling of the First Disciples',
    matthew: { ref: 'Matthew 4:19', text: 'Follow me, and I will make you fishers of men.' },
    mark: { ref: 'Mark 1:17', text: 'Come ye after me, and I will make you to become fishers of men.' },
    luke: { ref: 'Luke 5:10', text: 'Fear not; from henceforth thou shalt catch men.' },
  },
  {
    id: 'sermon-mount',
    title: 'Sermon on the Mount',
    matthew: { ref: 'Matthew 5:3', text: 'Blessed are the poor in spirit: for theirs is the kingdom of heaven.' },
    luke: { ref: 'Luke 6:20', text: 'Blessed be ye poor: for yours is the kingdom of God.' },
  },
  {
    id: 'centurion',
    title: 'Healing the Centurion’s Servant',
    matthew: { ref: 'Matthew 8:10', text: 'Verily I say unto you, I have not found so great faith, no, not in Israel.' },
    luke: { ref: 'Luke 7:9', text: 'I have not found so great faith, no, not in Israel.' },
  },
  {
    id: 'storm',
    title: 'Calming the Storm',
    matthew: { ref: 'Matthew 8:26', text: 'Why are ye fearful, O ye of little faith? Then he arose, and rebuked the winds and the sea; and there was a great calm.' },
    mark: { ref: 'Mark 4:39', text: 'Peace, be still. And the wind ceased, and there was a great calm.' },
    luke: { ref: 'Luke 8:24', text: 'Master, master, we perish. Then he arose, and rebuked the wind and the raging of the water: and they ceased, and there was a calm.' },
  },
  {
    id: 'feeding',
    title: 'Feeding the Five Thousand',
    matthew: { ref: 'Matthew 14:19', text: 'And he took the five loaves, and the two fishes, and looking up to heaven, he blessed, and brake, and gave the loaves to his disciples.' },
    mark: { ref: 'Mark 6:41', text: 'And when he had taken the five loaves and the two fishes, he looked up to heaven, and blessed, and brake the loaves.' },
    luke: { ref: 'Luke 9:16', text: 'Then he took the five loaves and the two fishes, and looking up to heaven, he blessed them, and brake.' },
    john: { ref: 'John 6:11', text: 'And Jesus took the loaves; and when he had given thanks, he distributed to the disciples, and the disciples to them that were set down.' },
  },
  {
    id: 'walking-water',
    title: 'Walking on the Water',
    matthew: { ref: 'Matthew 14:27', text: 'Be of good cheer; it is I; be not afraid.' },
    mark: { ref: 'Mark 6:50', text: 'Be of good cheer: it is I; be not afraid.' },
    john: { ref: 'John 6:20', text: 'It is I; be not afraid.' },
  },
  {
    id: 'peter-confession',
    title: 'Peter’s Confession',
    matthew: { ref: 'Matthew 16:16', text: 'Thou art the Christ, the Son of the living God.' },
    mark: { ref: 'Mark 8:29', text: 'Thou art the Christ.' },
    luke: { ref: 'Luke 9:20', text: 'The Christ of God.' },
  },
  {
    id: 'transfiguration',
    title: 'Transfiguration',
    matthew: { ref: 'Matthew 17:2', text: 'And was transfigured before them: and his face did shine as the sun, and his raiment was white as the light.' },
    mark: { ref: 'Mark 9:2-3', text: 'And he was transfigured before them. And his raiment became shining, exceeding white as snow.' },
    luke: { ref: 'Luke 9:29', text: 'And as he prayed, the fashion of his countenance was altered, and his raiment was white and glistering.' },
  },
  {
    id: 'good-samaritan',
    title: 'Parable of the Good Samaritan',
    luke: { ref: 'Luke 10:37', text: 'Go, and do thou likewise.' },
  },
  {
    id: 'prodigal',
    title: 'Parable of the Prodigal Son',
    luke: { ref: 'Luke 15:20', text: 'But when he was yet a great way off, his father saw him, and had compassion, and ran, and fell on his neck, and kissed him.' },
  },
  {
    id: 'lazarus',
    title: 'Raising of Lazarus',
    john: { ref: 'John 11:25', text: 'I am the resurrection, and the life: he that believeth in me, though he were dead, yet shall he live.' },
  },
  {
    id: 'triumphal-entry',
    title: 'Triumphal Entry',
    matthew: { ref: 'Matthew 21:9', text: 'Hosanna to the son of David: Blessed is he that cometh in the name of the Lord; Hosanna in the highest.' },
    mark: { ref: 'Mark 11:9', text: 'Hosanna; Blessed is he that cometh in the name of the Lord.' },
    luke: { ref: 'Luke 19:38', text: 'Blessed be the King that cometh in the name of the Lord: peace in heaven, and glory in the highest.' },
    john: { ref: 'John 12:13', text: 'Hosanna: Blessed is the King of Israel that cometh in the name of the Lord.' },
  },
  {
    id: 'temple',
    title: 'Cleansing the Temple',
    matthew: { ref: 'Matthew 21:13', text: 'My house shall be called the house of prayer; but ye have made it a den of thieves.' },
    mark: { ref: 'Mark 11:17', text: 'Is it not written, My house shall be called of all nations the house of prayer? but ye have made it a den of thieves.' },
    luke: { ref: 'Luke 19:46', text: 'My house is the house of prayer: but ye have made it a den of thieves.' },
    john: { ref: 'John 2:16', text: 'Take these things hence; make not my Father’s house an house of merchandise.' },
  },
  {
    id: 'last-supper',
    title: 'The Last Supper',
    matthew: { ref: 'Matthew 26:26', text: 'Take, eat; this is my body.' },
    mark: { ref: 'Mark 14:22', text: 'Take, eat: this is my body.' },
    luke: { ref: 'Luke 22:19', text: 'This is my body which is given for you: this do in remembrance of me.' },
  },
  {
    id: 'gethsemane',
    title: 'Gethsemane',
    matthew: { ref: 'Matthew 26:39', text: 'O my Father, if it be possible, let this cup pass from me: nevertheless not as I will, but as thou wilt.' },
    mark: { ref: 'Mark 14:36', text: 'Abba, Father, all things are possible unto thee; take away this cup from me: nevertheless not what I will, but what thou wilt.' },
    luke: { ref: 'Luke 22:42', text: 'Father, if thou be willing, remove this cup from me: nevertheless not my will, but thine, be done.' },
  },
  {
    id: 'arrest',
    title: 'Arrest of Jesus',
    matthew: { ref: 'Matthew 26:50', text: 'Friend, wherefore art thou come? Then came they, and laid hands on Jesus, and took him.' },
    mark: { ref: 'Mark 14:46', text: 'And they laid their hands on him, and took him.' },
    luke: { ref: 'Luke 22:54', text: 'Then took they him, and led him, and brought him into the high priest’s house.' },
    john: { ref: 'John 18:12', text: 'Then the band and the captain and officers of the Jews took Jesus, and bound him.' },
  },
  {
    id: 'pilate',
    title: 'Jesus before Pilate',
    matthew: { ref: 'Matthew 27:11', text: 'And Jesus said unto him, Thou sayest.' },
    mark: { ref: 'Mark 15:2', text: 'And he answering said unto him, Thou sayest it.' },
    luke: { ref: 'Luke 23:3', text: 'And he answered him and said, Thou sayest it.' },
    john: { ref: 'John 18:37', text: 'To this end was I born, and for this cause came I into the world, that I should bear witness unto the truth.' },
  },
  {
    id: 'crucifixion',
    title: 'Crucifixion',
    matthew: { ref: 'Matthew 27:46', text: 'My God, my God, why hast thou forsaken me?' },
    mark: { ref: 'Mark 15:34', text: 'My God, my God, why hast thou forsaken me?' },
    luke: { ref: 'Luke 23:46', text: 'Father, into thy hands I commend my spirit.' },
    john: { ref: 'John 19:30', text: 'It is finished: and he bowed his head, and gave up the ghost.' },
  },
  {
    id: 'burial',
    title: 'Burial of Jesus',
    matthew: { ref: 'Matthew 27:59-60', text: 'And when Joseph had taken the body, he wrapped it in a clean linen cloth, and laid it in his own new tomb.' },
    mark: { ref: 'Mark 15:46', text: 'And he bought fine linen, and took him down, and wrapped him in the linen, and laid him in a sepulchre.' },
    luke: { ref: 'Luke 23:53', text: 'And he took it down, and wrapped it in linen, and laid it in a sepulchre that was hewn in stone.' },
    john: { ref: 'John 19:41-42', text: 'Now in the place where he was crucified there was a garden; and in the garden a new sepulchre.' },
  },
  {
    id: 'empty-tomb',
    title: 'The Empty Tomb',
    matthew: { ref: 'Matthew 28:6', text: 'He is not here: for he is risen, as he said. Come, see the place where the Lord lay.' },
    mark: { ref: 'Mark 16:6', text: 'He is risen; he is not here: behold the place where they laid him.' },
    luke: { ref: 'Luke 24:6', text: 'He is not here, but is risen: remember how he spake unto you when he was yet in Galilee.' },
    john: { ref: 'John 20:1', text: 'The first day of the week cometh Mary Magdalene early, when it was yet dark, unto the sepulchre, and seeth the stone taken away from the sepulchre.' },
  },
  {
    id: 'emmaus',
    title: 'Road to Emmaus',
    luke: { ref: 'Luke 24:32', text: 'Did not our heart burn within us, while he talked with us by the way, and while he opened to us the scriptures?' },
  },
  {
    id: 'appearance',
    title: 'Jesus Appears to the Disciples',
    luke: { ref: 'Luke 24:36', text: 'Peace be unto you.' },
    john: { ref: 'John 20:19', text: 'Peace be unto you.' },
  },
  {
    id: 'thomas',
    title: 'Thomas Sees the Risen Lord',
    john: { ref: 'John 20:28', text: 'My Lord and my God.' },
  },
  {
    id: 'commission',
    title: 'Great Commission',
    matthew: { ref: 'Matthew 28:19-20', text: 'Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost.' },
    mark: { ref: 'Mark 16:15', text: 'Go ye into all the world, and preach the gospel to every creature.' },
  },
  {
    id: 'ascension',
    title: 'Ascension',
    mark: { ref: 'Mark 16:19', text: 'So then after the Lord had spoken unto them, he was received up into heaven, and sat on the right hand of God.' },
    luke: { ref: 'Luke 24:51', text: 'And it came to pass, while he blessed them, he was parted from them, and carried up into heaven.' },
  },
]

export function searchGospelEvents(query: string): GospelEvent[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return GOSPEL_EVENTS
  return GOSPEL_EVENTS.filter((event) => {
    const haystack = [event.title, event.matthew?.ref, event.matthew?.text, event.mark?.ref, event.mark?.text, event.luke?.ref, event.luke?.text, event.john?.ref, event.john?.text]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return haystack.includes(needle)
  })
}
