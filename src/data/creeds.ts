export interface CreedSection {
  heading?: string
  lines: string[]
}

export interface Creed {
  id: string
  title: string
  year: string
  summary: string
  source: string
  scriptures: string[]
  sections: CreedSection[]
}

export const CREEDS: Creed[] = [
  {
    id: 'apostles',
    title: "Apostles' Creed",
    year: 'Received Western text',
    summary:
      'A concise confession of faith in the Father, the Son, and the Holy Spirit, long used in baptismal and daily worship.',
    source:
      'Traditional English received text, public domain. Closely related to the form printed in historic prayer books.',
    scriptures: [
      'Genesis 1:1',
      'Matthew 1:18-25',
      '1 Corinthians 15:3-4',
      'Acts 1:9-11',
      'Matthew 25:31-32',
      'Acts 2:38-47',
    ],
    sections: [
      {
        lines: [
          'I believe in God the Father Almighty, Maker of heaven and earth:',
          'And in Jesus Christ his only Son our Lord,',
          'Who was conceived by the Holy Ghost, Born of the Virgin Mary,',
          'Suffered under Pontius Pilate, Was crucified, dead, and buried:',
          'He descended into hell;',
          'The third day he rose again from the dead;',
          'He ascended into heaven, And sitteth on the right hand of God the Father Almighty;',
          'From thence he shall come to judge the quick and the dead.',
          'I believe in the Holy Ghost;',
          'The holy Catholick Church; The Communion of Saints;',
          'The Forgiveness of sins;',
          'The Resurrection of the body, And the Life everlasting. Amen.',
        ],
      },
    ],
  },
  {
    id: 'nicene',
    title: 'Nicene Creed (381)',
    year: 'A.D. 381',
    summary:
      'The Niceno-Constantinopolitan Creed confessed at Constantinople, here in the historic Eastern form without the later Western filioque.',
    source:
      'English translation from Philip Schaff, Creeds of Christendom, public domain. The Holy Spirit “proceedeth from the Father.”',
    scriptures: [
      'John 1:1-3',
      'John 1:14',
      '1 Corinthians 15:3-4',
      'Acts 1:9-11',
      'John 15:26',
      'Matthew 28:19',
      '1 Corinthians 15:42-44',
    ],
    sections: [
      {
        lines: [
          'We believe in one God, the Father Almighty, Maker of heaven and earth, and of all things visible and invisible.',
          'And in one Lord Jesus Christ, the only-begotten Son of God, begotten of the Father before all worlds, Light of Light, very God of very God, begotten, not made, being of one substance with the Father; by whom all things were made;',
          'who for us men, and for our salvation, came down from heaven, and was incarnate by the Holy Ghost of the Virgin Mary, and was made man;',
          'he was crucified for us under Pontius Pilate, and suffered, and was buried, and the third day he rose again, according to the Scriptures, and ascended into heaven, and sitteth on the right hand of the Father;',
          'from thence he shall come again, with glory, to judge the quick and the dead; whose kingdom shall have no end.',
          'And in the Holy Ghost, the Lord and Giver of life, who proceedeth from the Father, who with the Father and the Son together is worshiped and glorified, who spake by the prophets.',
          'In one holy catholic and apostolic Church; we acknowledge one baptism for the remission of sins; we look for the resurrection of the dead, and the life of the world to come. Amen.',
        ],
      },
    ],
  },
  {
    id: 'chalcedon',
    title: 'Chalcedonian Definition',
    year: 'A.D. 451',
    summary:
      'The Council of Chalcedon confessed one Lord Jesus Christ in two natures, without confusion, change, division, or separation.',
    source:
      'English translation from Nicene and Post-Nicene Fathers, Series II, Volume XIV, public domain. The doctrinal definition is given in full, with the council’s closing decree.',
    scriptures: [
      'John 1:1-14',
      'Philippians 2:5-11',
      'Hebrews 2:14-17',
      'Hebrews 4:15',
      'Colossians 2:9',
      '1 Timothy 2:5',
    ],
    sections: [
      {
        heading: 'The Definition of Faith',
        lines: [
          'Following the holy Fathers we teach with one voice that the Son of God and our Lord Jesus Christ is to be confessed as one and the same Person, that he is perfect in Godhead and perfect in manhood, very God and very man, of a reasonable soul and human body consisting, consubstantial with the Father as touching his Godhead, and consubstantial with us as touching his manhood; made in all things like unto us, sin only excepted; begotten of his Father before the worlds according to his Godhead; but in these last days for us men and for our salvation born into the world of the Virgin Mary, the Mother of God according to his manhood.',
          'This one and the same Jesus Christ, the only-begotten Son of God, must be confessed to be in two natures, unconfusedly, immutably, indivisibly, inseparably united, and that without the distinction of natures being taken away by such union, but rather the peculiar property of each nature being preserved and being united in one Person and subsistence, not separated or divided into two persons, but one and the same Son and only-begotten, God the Word, our Lord Jesus Christ, as the Prophets of old time have spoken concerning him, and as the Lord Jesus Christ hath taught us, and as the Creed of the Fathers hath delivered to us.',
        ],
      },
      {
        heading: 'The Council’s Decree',
        lines: [
          'These things, therefore, having been expressed by us with the greatest accuracy and attention, the holy Ecumenical Synod defines that no one shall be suffered to bring forward a different faith, nor to write, nor to put together, nor to excogitate, nor to teach it to others. But such as dare either to put together another faith, or to bring forward or to teach or to deliver a different Creed to such as wish to be converted to the knowledge of the truth, from the Gentiles, or Jews or any heresy whatever, if they be Bishops or clerics let them be deposed, the Bishops from the Episcopate, and the clerics from the clergy; but if they be monks or laics: let them be anathematized.',
        ],
      },
    ],
  },
  {
    id: 'athanasian',
    title: 'Athanasian Creed',
    year: 'Quicunque Vult',
    summary:
      'A fuller Western confession of the Trinity and the Incarnation, traditionally used on Trinity Sunday and other feast days.',
    source:
      'Book of Common Prayer text of the Creed of Saint Athanasius, public domain. The concluding Gloria is included as printed for Morning Prayer.',
    scriptures: [
      'Matthew 28:19',
      'John 1:1-3',
      'John 10:30',
      'John 14:9-10',
      'Philippians 2:6-8',
      'John 5:28-29',
      'Matthew 25:46',
    ],
    sections: [
      {
        heading: 'Quicunque Vult',
        lines: [
          'Whosoever will be saved: before all things it is necessary that he hold the Catholick Faith.',
          'Which Faith except every one do keep whole and undefiled: without doubt he shall perish everlastingly.',
          'And the Catholick Faith is this: That we worship one God in Trinity, and Trinity in Unity;',
          'Neither confounding the Persons: nor dividing the Substance.',
          'For there is one Person of the Father, another of the Son: and another of the Holy Ghost.',
          'But the Godhead of the Father, of the Son, and of the Holy Ghost, is all one: the Glory equal, the Majesty co-eternal.',
          'Such as the Father is, such is the Son: and such is the Holy Ghost.',
          'The Father uncreate, the Son uncreate: and the Holy Ghost uncreate.',
          'The Father incomprehensible, the Son incomprehensible: and the Holy Ghost incomprehensible.',
          'The Father eternal, the Son eternal: and the Holy Ghost eternal.',
          'And yet they are not three eternals: but one eternal.',
          'As also there are not three incomprehensibles, nor three uncreated: but one uncreated, and one incomprehensible.',
          'So likewise the Father is Almighty, the Son Almighty: and the Holy Ghost Almighty.',
          'And yet they are not three Almighties: but one Almighty.',
          'So the Father is God, the Son is God: and the Holy Ghost is God.',
          'And yet they are not three Gods: but one God.',
          'So likewise the Father is Lord, the Son Lord: and the Holy Ghost Lord.',
          'And yet not three Lords: but one Lord.',
          'For like as we are compelled by the Christian verity: to acknowledge every Person by himself to be God and Lord;',
          'So are we forbidden by the Catholick Religion: to say there be three Gods, or three Lords.',
          'The Father is made of none: neither created, nor begotten.',
          'The Son is of the Father alone: not made, nor created, but begotten.',
          'The Holy Ghost is of the Father and of the Son: neither made, nor created, nor begotten, but proceeding.',
          'So there is one Father, not three Fathers; one Son, not three Sons: one Holy Ghost, not three Holy Ghosts.',
          'And in this Trinity none is afore, or after other: none is greater, or less than another;',
          'But the whole three Persons are co-eternal together: and co-equal.',
          'So that in all things, as is aforesaid: the Unity in Trinity, and the Trinity in Unity is to be worshipped.',
          'He therefore that will be saved: must thus think of the Trinity.',
        ],
      },
      {
        heading: 'The Incarnation',
        lines: [
          'Furthermore it is necessary to everlasting salvation: that he also believe rightly the Incarnation of our Lord Jesus Christ.',
          'For the right Faith is that we believe and confess: that our Lord Jesus Christ, the Son of God, is God and Man;',
          'God, of the Substance of the Father, begotten before the worlds: and Man, of the Substance of his Mother, born in the world;',
          'Perfect God, and Perfect Man: of a reasonable soul and human flesh subsisting;',
          'Equal to the Father, as touching his Godhead: and inferior to the Father, as touching his Manhood.',
          'Who although he be God and Man: yet he is not two, but one Christ;',
          'One, not by conversion of the Godhead into flesh: but by taking of the Manhood into God;',
          'One altogether, not by confusion of Substance: but by unity of Person.',
          'For as the reasonable soul and flesh is one man: so God and Man is one Christ.',
          'Who suffered for our salvation: descended into hell, rose again the third day from the dead.',
          'He ascended into heaven, he sitteth on the right hand of the Father, God Almighty: from whence he shall come to judge the quick and the dead.',
          'At whose coming all men shall rise again with their bodies: and shall give account for their own works.',
          'And they that have done good shall go into life everlasting: and they that have done evil into everlasting fire.',
          'This is the Catholick Faith: which except a man believe faithfully, he cannot be saved.',
        ],
      },
      {
        heading: 'Gloria',
        lines: [
          'Glory be to the Father, and to the Son: and to the Holy Ghost;',
          'As it was in the beginning, is now, and ever shall be: world without end. Amen.',
        ],
      },
    ],
  },
]

export function creedPlainText(creed: Creed): string {
  const parts = [creed.title, '']
  for (const section of creed.sections) {
    if (section.heading) parts.push(section.heading, '')
    parts.push(...section.lines, '')
  }
  return parts.join('\n').trim()
}

export function creedMatches(creed: Creed, query: string): boolean {
  const needle = query.trim().toLowerCase()
  if (!needle) return true
  const haystack = [
    creed.title,
    creed.year,
    creed.summary,
    creed.source,
    ...creed.scriptures,
    ...creed.sections.flatMap((section) => [section.heading ?? '', ...section.lines]),
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(needle)
}
