export type Dish = {
  name: string
  description: string
  price: string
  image: string
}

export const featuredDishes: Dish[] = [
  {
    name: 'Fire-Grilled Ribeye',
    description:
      'Dry-aged ribeye over oak coals, charred rosemary, roasted garlic and pan jus.',
    price: '42',
    image: '/images/dish-steak.png',
  },
  {
    name: 'Wild Mushroom Tagliatelle',
    description:
      'Handmade pasta, slow-cooked mushroom ragù, aged parmesan and thyme.',
    price: '26',
    image: '/images/dish-pasta.png',
  },
  {
    name: 'Dark Chocolate Tart',
    description:
      'Bittersweet ganache, vanilla cream, salted caramel and gold leaf.',
    price: '14',
    image: '/images/dish-dessert.png',
  },
]

export type MenuSection = {
  title: string
  note: string
  items: { name: string; description: string; price: string }[]
}

export const menu: MenuSection[] = [
  {
    title: 'To Begin',
    note: 'Small plates made for sharing',
    items: [
      {
        name: 'Charred Sourdough',
        description: 'Wood oven bread, cultured butter, smoked sea salt',
        price: '9',
      },
      {
        name: 'Ember Beets',
        description: 'Coal-roasted beets, whipped goat cheese, hazelnut',
        price: '13',
      },
      {
        name: 'Oysters on Fire',
        description: 'Half dozen, grilled with garlic-herb butter',
        price: '18',
      },
      {
        name: 'Burrata & Tomato',
        description: 'Heirloom tomato, basil oil, aged balsamic',
        price: '15',
      },
    ],
  },
  {
    title: 'From the Fire',
    note: 'Cooked over oak and applewood',
    items: [
      {
        name: 'Fire-Grilled Ribeye',
        description: 'Dry-aged 28 days, charred rosemary, pan jus',
        price: '42',
      },
      {
        name: 'Wild Mushroom Tagliatelle',
        description: 'Handmade pasta, mushroom ragù, aged parmesan',
        price: '26',
      },
      {
        name: 'Whole Roasted Branzino',
        description: 'Lemon, fennel, salsa verde',
        price: '34',
      },
      {
        name: 'Coal-Roasted Cauliflower',
        description: 'Tahini, pomegranate, crispy chickpeas',
        price: '22',
      },
    ],
  },
  {
    title: 'To Finish',
    note: 'Sweet endings & digestifs',
    items: [
      {
        name: 'Dark Chocolate Tart',
        description: 'Salted caramel, vanilla cream, gold leaf',
        price: '14',
      },
      {
        name: 'Burnt Honey Panna Cotta',
        description: 'Roasted stone fruit, toasted almond',
        price: '12',
      },
      {
        name: 'Affogato',
        description: 'Espresso, vanilla gelato, amaretto',
        price: '11',
      },
    ],
  },
]

export type Service = {
  title: string
  description: string
  detail: string
}

export const services: Service[] = [
  {
    title: 'Dine In',
    description:
      'An intimate 60-seat room built around the open fire. Walk-ins welcome at the bar.',
    detail: 'Tue–Sun · 5pm–11pm',
  },
  {
    title: 'Private Events',
    description:
      'Book the chef’s table or the full dining room for celebrations, tastings and gatherings.',
    detail: 'Up to 40 guests',
  },
  {
    title: 'Catering',
    description:
      'Wood-fired feasts brought to your table — seasonal menus tailored to your occasion.',
    detail: 'From 20 guests',
  },
  {
    title: 'Pickup & Delivery',
    description:
      'Signature plates and pantry boxes to enjoy at home, ready within the hour.',
    detail: 'Order by 9pm',
  },
]
