type BikeRideImage = {
  src: string
  alt: string
}

type BikeRideSection = {
    id: string
    title: string
    text: string
    link?: { to: string; label: string }
    images?: BikeRideImage[]
    subsections?: { title: string; text: string }[]
  }


export const bikeRideSections: BikeRideSection[] = [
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
    text: 'Man will losfahren und schalten, aber kein Signal geht durch. Man drückt, versucht mit dem Fuß ein Gang reinzubekommen. Blöd, wenn der Schalthebel verbogen ist.',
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
    link: { to: '/bike/sv650', label: 'Mehr über mein Bike' },
    title: 'Mein Bike (technisch)',
    text: 'Dies ist mein erstes Motorrad, die Suzuki SV 650 aus dem Jahr 2020. Es wurden ein paar Veränderungen ergriffen. Nach meinem ersten Umkipper (der in der dunklen, gefährlichen Nacht geschah), war der Kupplungshebel abgebrochen und der Lenker verbogen. Der Kupplungshebel wurde durch den Originalen ersetzt und beim Lenker hab ich mich zu einem etwas breiterem, geradenerem Modell entschieden (etwas sportlicher als der Originale). Auch der Kennzeichenhalter wurde durch einen Kürzeren ersetzt und die Blinker wurden hinten demnach angepasst. Dazu war ein Relais nötig, da die Blinker sonst abgegangen sind. Die Spiegel wurden auch zu Lenkerendenspiegeln umgetauscht. So gefällt mir die Optik des Bikes und auch die Fahrweise.',
    images: [
      {src: '/bike/sv650ende2026.jpeg', alt: 'Optik Ende 2026'}
    ]
  },
  {
    id: 'ausruestung',
    title: 'Ausrüstung',
    text: 'Egal was für eine Fahrt, man sollte als Motorradfahrer immer geschützt sein. Egal was passiert, man wird nicht verschont. Hier meine Ride gear:',
    subsections: [
      { title: 'Helm', text: 'Nolan X-804 RS Ultra Carbon Liquido'},
      { title: 'Leder', text: 'Dainese Grobnik 1PC Lederkombi, Dainese Rückenprotektor'},
      { title: 'Textil', text: 'Held Hakuna Matata 3 Textiljacke \nFLM Textiljacke Sommer, hellgrau\nFLM Damen Touren Textilhose 3.0, grau'},
      { title: 'Jeans', text: 'Vanucci Cordura 2 Slim Motorradjeans'},
      { title: 'Stiefel', text: 'Alpinestars SMX-6 V2 WP'},
      { title: 'Handschuhe', text: 'Road Sommer Textilhandschuh 3.0\nRoad Tour Damen Leder-/Textilhandschuh 3.0'}
    ]
  }
]