// Current Indian-market makes and models for the booking form.
export const MAKES: { make: string; models: string[] }[] = [
  { make: 'Maruti Suzuki', models: ['Swift', 'Baleno', 'Dzire', 'Brezza', 'Fronx', 'Ertiga', 'Grand Vitara', 'Wagon R', 'Alto K10', 'Celerio', 'XL6', 'Ignis', 'Ciaz', 'Jimny', 'Invicto'] },
  { make: 'Hyundai', models: ['Creta', 'Venue', 'i20', 'Grand i10 Nios', 'Verna', 'Exter', 'Aura', 'Alcazar', 'Tucson'] },
  { make: 'Tata', models: ['Nexon', 'Punch', 'Tiago', 'Altroz', 'Harrier', 'Safari', 'Tigor', 'Curvv'] },
  { make: 'Mahindra', models: ['Thar', 'Thar Roxx', 'Scorpio-N', 'Scorpio Classic', 'XUV700', 'XUV 3XO', 'Bolero', 'Bolero Neo'] },
  { make: 'Kia', models: ['Seltos', 'Sonet', 'Carens', 'Syros'] },
  { make: 'Toyota', models: ['Innova Crysta', 'Innova Hycross', 'Fortuner', 'Glanza', 'Urban Cruiser Hyryder', 'Rumion'] },
  { make: 'Honda', models: ['City', 'Amaze', 'Elevate'] },
  { make: 'Renault', models: ['Kiger', 'Triber', 'Kwid'] },
  { make: 'Skoda', models: ['Kushaq', 'Slavia', 'Kylaq'] },
  { make: 'Volkswagen', models: ['Virtus', 'Taigun'] },
  { make: 'MG', models: ['Hector', 'Astor', 'Windsor EV', 'ZS EV', 'Comet EV'] },
  { make: 'Nissan', models: ['Magnite'] },
];

/** Photos of these models, all shot in India (see /credits). */
const CAR_PHOTOS: Record<string, { src: string; pos?: string }> = {
  'Maruti Suzuki Baleno': { src: '/images/cars/baleno.jpg' },
  'Maruti Suzuki Brezza': { src: '/images/cars/brezza.jpg' },
  'Maruti Suzuki Grand Vitara': { src: '/images/cars/grand-vitara.jpg' },
  'Hyundai Creta': { src: '/images/cars/creta.jpg' },
  'Tata Nexon': { src: '/images/cars/nexon.jpg' },
  'Tata Punch': { src: '/images/cars/punch.jpg' },
  'Kia Seltos': { src: '/images/cars/seltos.jpg' },
  'Kia Sonet': { src: '/images/cars/sonet.jpg' },
  'Toyota Innova Crysta': { src: '/images/cars/innova-crysta.jpg' },
  'Mahindra Thar': { src: '/images/cars/thar.jpg' },
  'Mahindra XUV700': { src: '/images/cars/xuv700.jpg' },
};

export function carPhoto(make: string, model: string) {
  return CAR_PHOTOS[`${make} ${model}`];
}
