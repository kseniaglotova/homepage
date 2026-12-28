type BikeContentImage = {
  src: string
  alt: string
}

type BikeContent = {
    id: string
    title: string
    text: string
    link?: { to: string; label: string }
    images?: BikeContentImage[]
    subsections?: { title: string; text: string }[]
  }


export const bikeSections: BikeContent[] = [
  {
    id: 'kupplungshebel',
    title: 'Kupplungshebel',
    text: 'Einmal abgebrochen, wurd ausgetauscht, kurze Zeit später wurd er etwas von mir verbogen. Passiert den Besten.',
    images: [
      {
        src: '/bike/kupplungshebel-abgebrochen.jpeg',
        alt: 'Abgebrochener Kupplungshebel',
      },
      {
        src: '/bike/kupplungshebel-schief.jpeg',
        alt: 'Schiefer Kupplungshebel',
      },
    ],
  },
  {
    id: 'schalthebel',
    title: 'Schalthebel',
    text: 'Man will losfahren und schalten, aber kein Signal geht durch. Man drückt versucht mit dem Fuß ein Gang reinzubekommen. Blöd, wenn der Schalthebel verbogen ist.',
    images: [
      {
        src: '/bike/schalthebel-verbogen.jpg',
        alt: 'verbogener Schalthebel'
      }
    ]
  },
  {
    id: 'winterschlaf',
    title: 'Winterschlaf',
    text: 'Auch wenn das Saisonkennzeichen es eh schon verbietet, will man dem Motorrad die Umstände in der großen weiten Welt nicht antun. Die hohe Fäuchtigkeit und das Salz gefällt dem Fahrwerk eher weniger. Der gefährliche Fahruntergrund zuerst durch Laub und Nässe und dann durch gefrorenen Straßen führen nur zu unnötigen Folgen. Die Zahlen 10|03 bedeuten für mich, warten bis zum Frühling. Das macht kein Spaß.',
    subsections: [
      {title: 'Winterschlaf-Maßnahmen', text: 'Batterie wurde ausgebaut (Hinweis: Minus niemals allein), Kette wurd (etwas) gereiniget und ordentlich gefettet. Das wars bei mir. Service dann im Frühjahr.'}
    ],
    images: [
      {src: '/bike/batterie-suzukisv650.jpeg', alt: 'ausgebaute Batterie'}
    ]
  },
  {
    id: 'meinbike',
    link: { to: '/bike', label: 'Mehr über mein Bike' },
    title: 'Mein Bike (technisch)',
    text: 'Dies ist mein erstes Motorrad, die Suzuki SV 650 aus dem Jahr 2020. Es wurden ein paar Veränderungen ergriffen. Nach meinem ersten Umkipper (der in der dunklen, gefährlichen Nacht geschah), war der Kupplungshebel abgebrochen und der Lenker verbogen. Der Kupplungshebel wurde durch den Originalen ersetzt und beim Lenker hab ich mich zu einem etwas breiterem, geradenerem Modell entschieden (etwas sportlicher als der Originale). Auch der Kennzeichenhalter wurde durch einen Kürzeren ersetzt und die Blinker wurden hinten demnach angepasst. Dazu war ein Relais nötig, da die Blinker sonst abgegangen sind. Die Spiegel wurden auch zu Lenkerendenspiegeln umgetauscht. So gefällt mir die Optik des Bikes und auch die Fahrweise.',
    images: [
      {src: '/bike/sv650ende2026.jpeg', alt: 'Optik Ende 2026'}
    ]
  }
]