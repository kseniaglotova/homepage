type ProcessImage = {
  src: string
  alt: string
}
type FoodRecipe = {
  slug: string
  title: string
  image: string
  description: string
  sections: {
    id: string
    title: string
    text: string
    images?: ProcessImage[]
    subsections?: { title: string; text: string }[]
  }[]
}

export const foodRecipes: FoodRecipe[] = [
  {
    slug: 'pizza',
    title: 'Pizza',
    image: '/pizza--cover.png',
    description: 'Durch viele Pizza-Versuche und den daraus entstandenen Erkenntnissen, gehts hier darum, was ich ausprobiert und gelernt habe. Bestimmt nicht perfekt, aber lecker lecker lecker.',
   
  sections: [
  { id: 'teig', 
    title: 'Teig', 
    text: 'So wie ich mein Teig mache. Der, der nicht reißt. Meistens.', 
    subsections: [
      { title: 'Vorteig', text: 'Hefe, ein Löffel Honig, warmes Wasser und Mehl zu einer klebrigen Masse verrühren. 1 Stunde stehen lassen, bis es blubbert. Dann in den Kühlschrank, über Nacht.' },
      { title: 'Hauptteig', text: 'Salz in warmem Wasser auflösen und in die kalte Masse geben. Mehl dazu, bis man den Teig kneten kann, leicht klebrig ist das Ziel (nicht zu trocken). 2–3 Minuten kneten, Kugel formen, abdecken.' },
      { title: 'Dehnen und Falten', text: 'Nach 30 Minuten das erste Mal dehnen und falten, danach im Abstand von 1 Stunde.'},
      { title: 'Hinweis Temperatur', text: 'An warmen Orten geht der Teig schneller und besser auf. Ziel ist es den Teig immer um das doppelte wachsen zu lassen.'},
    ], 
    images: [
      { src: '/food/teig-schritt1.jpeg', alt: 'Pizza Teig Schritt 1'},
      { src: '/food/teig-schritt2.jpeg', alt: 'Pizza Teig Schritt 2'},
      { src: '/food/teig-schritt3.jpeg', alt: 'Pizza Teig Schritt 3'},
      { src: '/food/teig-schritt4.jpeg', alt: 'Pizza Teig Schritt 4'},
      { src: '/food/teig-schritt5.jpeg', alt: 'Pizza Teig Schritt 5'},
    ],
  },
  { id: 'belag', 
    title: 'Belag', 
    text: 'Nachdem der Teig ready ist, kommt es zum nächsten Teil, der Belag. Dabei gibts keine Grenzen. Je mehr man drauf macht, desto größer ist der Berg.',
    subsections: [
      {title: 'Sauce', text: 'Passierte Tomaten, bisschen salzen, dann mixen, fertig'},
      {title: '(Essbare) Bestandteile', text: 'Draufmachen, was man will. Gemüse, Fleisch, sonst was. Aufpassen: Je mehr, desto mehr Gewicht auf dem Teig. Gefahr zum Reissen.'},
      {title: 'Käse', text: 'Käse ist wichtig und noch wichtiger die Frage ob über oder unter dem Belag. Ich hab keine Ahnung, mal so mal so.'}
    ],
    images: [
      { src: '/food/belag-teil1.jpeg', alt: 'Pizza belegen Teil 1'},
      { src: '/food/belag-teil2.jpeg', alt: 'Pizza belegen Teil 2'},
      { src: '/food/belag-teil3.jpeg', alt: 'Pizza belegen Teil 3'},
      { src: '/food/belag-teil4.jpeg', alt: 'Pizza belegen Teil 4'},
      { src: '/food/belag-teil5.jpeg', alt: 'Pizza belegen Teil 5'},
    ],
  },
  { 
    id: 'backen', 
    title: 'Backen', 
    text: 'Ofen auf volle Leistung stellen und ordentlich vorheizen. Währenddessen Pizza-Beläge vorbereiten und Pizzateig belegen. Dann kommt der anspruchsvolle Teil, die Pizza (ohne dass sie kaputt geht) in den Ofen zu bekommen.',
    images: [
      { src: '/food/backen-1.jpeg', alt: 'Pizza gebacken 1'}
    ]
  },
  { id: 'ergebnis', 
    title: 'Resultat', 
    text: 'Pizza aus dem Ofen nehmen und den Anblick der frischgebackenen Pizza genießen. Wenn sie nicht zu schief ist, dann kann man sie noch optional irgendwo posten.',
    images: [{ src: '/food/pizza-test.jpg', alt: 'fertigePizza'}],
  },
  ],
  },
  {
    slug: 'bowl',
    title: 'Quarkbowl',
    image: '/bowl--cover.png',
    description: 'Egal ob zum Frühstück oder als Snack zwischen durch, Quark Bowls sind immer peak und werden dauerhaft perfektioniert. Meine Tipps zur Zubereitung und Toppings.',
    sections: [
      { id: 'basis', 
        title: 'Basis', 
        text: 'Magerquark, Flohsamenschalen, Prise Salz Haferflocken und Proteinpulver (mit gewünschtem Geschmack, z. B. Bueno) in ein Gefäß geben und vermischen. Optional noch Geschmackspulver rein. Zutaten sind fast so künstlich wie eine künstliche Intelligenz. Dafür viel Protein und Ballaststoffe. Carbs für die Energie. Das ganze dann mit Wasser (oder Milch) bis zu einer (flüssigeren) Pampe anmischen und in Kühlschrank stellen. Über Nacht quillt das Ganze auf und wird fester.' 
      },
    { id: 'toppings', 
      title: 'Toppings', 
      text: 'Nachdem das ganze dann paar Stunden in Ruhe gelassen und wurde ist die Base ready. Danach alles draufmachen, was man will. Ob Früchte, Beeren, Pulver, Kekse', 
      subsections: [
        {title: 'Toppingidee', text: 'Auf die Masse etwas schwarzen Backkakao verteilen (sieht so spannend schwarz aus), und dann gefrorene Wildheidelbeeren und frische Heidelbeeren draufmachen. Dann noch etwas 100% schwarze Schokolade. Aussehen lässt sich zeigen und Geschmack lässt sich schmecken'}
      ]
    },
  
],
  },
]