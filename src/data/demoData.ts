import type { Priority } from '../types'

export interface DemoPlace {
  name: string
  description: string
  lat: number
  lng: number
  priority: Priority
}

export interface Hotel {
  name: string
  stars: number
  pricePerNight: number
  note: string
}

export interface City {
  name: string
  center: [number, number]
  places: DemoPlace[]
  hotels: Hotel[]
}

export interface GeoIndication {
  name: string
  city: string
  type: string
  description: string
}

export const CITIES: City[] = [
  {
    name: 'İstanbul',
    center: [41.0082, 28.9784],
    places: [
      { name: 'Ayasofya', description: 'Tarihi cami ve müze.', lat: 41.0086, lng: 28.9802, priority: 'high' },
      { name: 'Topkapı Sarayı', description: 'Osmanlı saray kompleksi.', lat: 41.0115, lng: 28.9834, priority: 'high' },
      { name: 'Sultanahmet Camii', description: 'Altı minareli tarihi cami.', lat: 41.0054, lng: 28.9768, priority: 'medium' },
      { name: 'Kapalıçarşı', description: 'Tarihi kapalı çarşı.', lat: 41.0106, lng: 28.968, priority: 'medium' },
      { name: 'Galata Kulesi', description: 'Panoramik manzaralı ortaçağ kulesi.', lat: 41.0256, lng: 28.9744, priority: 'low' },
    ],
    hotels: [
      { name: 'Sultanahmet Konak Otel', stars: 4, pricePerNight: 2800, note: 'Tarihi yarımadaya yürüme mesafesi.' },
      { name: 'Galata Butik Hotel', stars: 3, pricePerNight: 1900, note: 'Galata Kulesi yakını, sade konaklama.' },
    ],
  },
  {
    name: 'Ankara',
    center: [39.9334, 32.8597],
    places: [
      { name: 'Anıtkabir', description: 'Atatürk anıt mezarı.', lat: 39.925, lng: 32.8369, priority: 'high' },
      { name: 'Ankara Kalesi', description: 'Tarihi iç kale ve manzara.', lat: 39.9386, lng: 32.8639, priority: 'high' },
      { name: 'Anadolu Medeniyetleri Müzesi', description: 'Hitit ve Frig eserleri.', lat: 39.9403, lng: 32.8639, priority: 'medium' },
      { name: 'Hacı Bayram Camii', description: 'Önemli tarihi cami.', lat: 39.9436, lng: 32.8545, priority: 'medium' },
      { name: 'Roma Hamamı', description: 'Roma dönemi hamam kalıntıları.', lat: 39.9469, lng: 32.8547, priority: 'low' },
    ],
    hotels: [
      { name: 'Ulus Tarih Oteli', stars: 4, pricePerNight: 2100, note: 'Kaleye ve müzeye yakın merkezi konum.' },
      { name: 'Kızılay Şehir Otel', stars: 3, pricePerNight: 1500, note: 'Toplu taşıma bağlantısı güçlü.' },
    ],
  },
  {
    name: 'İzmir',
    center: [38.4237, 27.1428],
    places: [
      { name: 'Konak Saat Kulesi', description: 'İzmir’in simgesi saat kulesi.', lat: 38.4189, lng: 27.1287, priority: 'high' },
      { name: 'Kemeraltı Çarşısı', description: 'Tarihi çarşı ve hanlar.', lat: 38.4178, lng: 27.1319, priority: 'high' },
      { name: 'Kadifekale', description: 'Antik kale ve körfez manzarası.', lat: 38.4133, lng: 27.143, priority: 'medium' },
      { name: 'Smyrna Agorası', description: 'Antik Roma agorası ören yeri.', lat: 38.4186, lng: 27.1389, priority: 'medium' },
      { name: 'Tarihi Asansör', description: 'Karataş’taki tarihi asansör.', lat: 38.4106, lng: 27.1256, priority: 'low' },
    ],
    hotels: [
      { name: 'Konak Deniz Oteli', stars: 4, pricePerNight: 2200, note: 'Kordon ve Saat Kulesi yakını.' },
      { name: 'Kemeraltı Han Otel', stars: 3, pricePerNight: 1400, note: 'Çarşının içinde ekonomik seçenek.' },
    ],
  },
  {
    name: 'Balıkesir',
    center: [39.6484, 27.8826],
    places: [
      { name: 'Zağnos Paşa Camii', description: 'Balıkesir merkezde tarihi cami.', lat: 39.6484, lng: 27.8826, priority: 'medium' },
      { name: 'Balıkesir Saat Kulesi', description: 'Şehir merkezindeki saat kulesi.', lat: 39.649, lng: 27.8846, priority: 'low' },
      { name: 'Cunda Adası (Ayvalık)', description: 'Taş evleri ve deniziyle tarihi ilçe.', lat: 39.3419, lng: 26.6494, priority: 'high' },
      { name: 'Kaz Dağları (Edremit)', description: 'Milli park, doğa yürüyüşü.', lat: 39.7047, lng: 26.933, priority: 'high' },
      { name: 'Kuş Cenneti (Manyas)', description: 'Kuş gözlem milli parkı.', lat: 40.187, lng: 27.958, priority: 'medium' },
    ],
    hotels: [
      { name: 'Ayvalık Cunda Butik Otel', stars: 4, pricePerNight: 2600, note: 'Cunda Adası’nda deniz manzaralı.' },
      { name: 'Edremit Kazdağı Pansiyon', stars: 3, pricePerNight: 1200, note: 'Doğa ile iç içe ekonomik konaklama.' },
    ],
  },
]

export const GEO_INDICATIONS: GeoIndication[] = [
  {
    name: 'Balıkesir Höşmerim Tatlısı',
    city: 'Balıkesir',
    type: 'Tescilli Coğrafi İşaret (Mahreç)',
    description: 'Taze peynirle yapılan geleneksel Balıkesir tatlısı.',
  },
  {
    name: 'İzmir Boyozu',
    city: 'İzmir',
    type: 'Tescilli Coğrafi İşaret (Mahreç)',
    description: 'İzmir’e özgü, mayasız hamurdan yapılan kahvaltılık hamur işi.',
  },
  {
    name: 'Beypazarı Kurusu',
    city: 'Ankara',
    type: 'Tescilli Coğrafi İşaret (Mahreç)',
    description: 'Ankara Beypazarı ilçesine özgü geleneksel kuru.',
  },
]
