export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
export const FITS = ["Women's fit", "Men's fit"]
export type Wear = { id: string; name: string; price: number; colours: string[]; images: string[]; note: string }
// Prices include delivery.
export const WEAR: Wear[] = [
  { id: 'polo', name: 'Tutor Golf Shirt', price: 500, colours: ['Royal Blue', 'Black', 'White'], images: ['/wear/polo-front.jpg', '/wear/polo-back.jpg', '/wear/polo-model.jpg', '/wear/polo-man.jpg'], note: 'Crest on the chest, TUTOR on the sleeve, Aid & Ace Tutoring on the back.' },
  { id: 'hoodie', name: 'Tutor Hoodie', price: 650, colours: ['Royal Blue', 'Black', 'White'], images: [], note: 'Photos coming soon. Same crest and back print as the golf shirt.' },
]
