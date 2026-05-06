export const rooms = [
  {
    id: 'room-1',
    name: 'Quarto Standard',
    description: 'Quarto confortável e prático com cama de casal, perfeito para estadias rápidas. Ambiente clean com toques de madeira.',
    pricePerNight: 250,
    capacity: 2,
    image: '/hotel02.jpg',
    amenities: ['Ar-condicionado', 'Wi-Fi Grátis', 'TV LCD', 'Mesa de trabalho']
  },
  {
    id: 'room-2',
    name: 'Quarto Luxo',
    description: 'Amplo espaço com cama queen size, frigobar e vista para a cidade. Design moderno e acolhedor.',
    pricePerNight: 380,
    capacity: 3,
    image: '/hotel03.jpg',
    amenities: ['Ar-condicionado', 'Wi-Fi Grátis', 'TV Smart 50"', 'Frigobar', 'Café da manhã incluso']
  },
  {
    id: 'room-3',
    name: 'Suíte Premium',
    description: 'Nossa melhor acomodação. Cama king size, banheira de hidromassagem e sala de estar integrada.',
    pricePerNight: 550,
    capacity: 4,
    image: '/hotel04.jpg',
    amenities: ['Ar-condicionado', 'Wi-Fi Grátis', 'TV Smart 55"', 'Frigobar', 'Banheira', 'Café da manhã no quarto']
  }
];

export const initialBookings = [
  {
    id: '1',
    guestName: 'Carlos Silva',
    email: 'carlos@exemplo.com',
    phone: '(62) 99999-1111',
    checkIn: '2026-05-10',
    checkOut: '2026-05-15',
    guests: 2,
    roomId: 'room-1',
    status: 'Confirmada',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    guestName: 'Ana Souza',
    email: 'ana@exemplo.com',
    phone: '(62) 98888-2222',
    checkIn: '2026-06-01',
    checkOut: '2026-06-05',
    guests: 3,
    roomId: 'room-2',
    status: 'Pendente',
    createdAt: new Date().toISOString()
  }
];
