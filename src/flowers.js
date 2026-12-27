// Çiçekler ve dal fiyatları (₺). Fiyat değiştirmek için yalnızca "price" değerini düzenle.
export const TYPES = [
  {name: 'Gül', price: 200, colors: [['Kırmızı', 'gul-kirmizi.png', '#b0101f'], ['Beyaz', 'gul-beyaz.png', '#f6f1e4']]},
  {name: 'Papatya', price: 300, colors: [['Beyaz', 'papatya-beyaz-dal.webp', '#ffffff'], ['Pembe', 'papatya-pembe-dal.webp', '#ee98b6'], ['Lila', 'papatya-lila-dal.webp', '#b69ddb']]},
  {name: 'Kasımpatı', price: 300, colors: [['Beyaz', 'kasimpati-tek-beyaz.webp', '#f8f6ea'], ['Lila', 'kasimpati-tek-lila.webp', '#c3aee3'], ['Mor', 'kasimpati-tek-mor.webp', '#6d2f94'], ['Mavi', 'kasimpati-tek-mavi.webp', '#8d97cc'], ['Pembe', 'kasimpati-tek-pembe.webp', '#ee98b6']]},
  {name: 'Lisyantus', price: 250, colors: [['Beyaz', 'lisyantus-beyaz.webp', '#f7f5ec'], ['Pembe', 'lisyantus-pembe.webp', '#f0c3c6'], ['Mor', 'lisyantus-mor.webp', '#7a3aa4']]},
  {name: 'Karanfil', price: 100, colors: [['Beyaz', 'karanfil-tek-beyaz.webp', '#f8f5ea'], ['Kırmızı', 'karanfil-kirmizi.webp', '#b5101f'], ['Sarı', 'karanfil-sari.webp', '#f2c31e'], ['Mor', 'karanfil-mor.webp', '#76399c']]},
  {name: 'Lilyum', price: 1000, colors: [['Beyaz', 'lilyum-tek-beyaz.webp', '#f8f6ee'], ['Açık Pembe', 'lilyum-pembe.webp', '#f2b4c4'], ['Fuşya', 'lilyum-fusya.webp', '#d61e87']]},
  {name: 'Cipso', price: 0, colors: [['', 'gipsofil.png']]},
  {name: 'Ruskus', price: 0, colors: [['', 'ruskus.png']]},
  {name: 'Okaliptus', price: 0, colors: [['', 'okaliptus.png']]},
];

// [ad, dosya, fiyat]
export const FLOWER_LIST = TYPES.flatMap(t => t.colors.map(([c, file]) => [c ? `${c} ${t.name}` : t.name, file, t.price]));

// Yeşillikler (Cipso, Ruskus, Okaliptus) toplamda en fazla bu kadar eklenebilir.
export const MAX_GREENS = 5;
const GREEN_FILES = ['gipsofil.png', 'ruskus.png', 'okaliptus.png'];
export const isGreen = i => GREEN_FILES.includes(FLOWER_LIST[i][1]);
export const greenCount = counts => Object.entries(counts).reduce((s, [i, q]) => s + (isGreen(i) ? q : 0), 0);

export const tl = n => '₺' + n.toLocaleString('tr-TR');
export const total = counts => Object.entries(counts).reduce((s, [i, q]) => s + q * FLOWER_LIST[i][2], 0);
