/* SİTENİN DEĞİŞECEK BİLGİLERİ BURADA */
const FIRMA = {
  ad: 'Fatih Makina',
  telefon: '',   // örnek biçim: '0 5xx xxx xx xx'
  whatsapp: '',  // yalnızca rakam, ülke koduyla: '905xxxxxxxxx'
  eposta: '',
  adres: '',
  saat: ''
};
const KATEGORILER = [
  { id: 'torna', ad: 'Torna', gorsel: 'universal-torna' },
  { id: 'sac', ad: 'Sac işleme ve pres', gorsel: 'abkant-pres' },
  { id: 'freze', ad: 'Freze ve işleme merkezi', gorsel: 'dik-isleme' },
  { id: 'taslama', ad: 'Taşlama, delme, kesme', gorsel: 'satih-taslama' },
  { id: 'kompresor', ad: 'Kompresör', gorsel: 'vidali-kompresor' },
  { id: 'forklift', ad: 'Forklift ve istif', gorsel: 'forklift' }
];
/* Aşağıdaki ilanların hepsi ÖRNEKTİR. gorsel: img klasöründeki dosyanın adı.
   ornek: true satırı silinince ilanın "örnek" notu kalkar. */
const MAKINELER = [
  { kod: 'fm-101', ad: 'Üniversal torna, 2 metre', kat: 'torna', durum: 'İkinci el', yil: 2008, gorsel: 'universal-torna', ozet: 'Bakım atölyesi ve tekil parça işi için punta arası 2 metre torna.', ozellik: [['Punta arası', '2.000 mm'], ['Kızak üstü çap', '500 mm'], ['Mil deliği', '80 mm'], ['Motor gücü', '7,5 kW'], ['Ağırlık', '2.800 kg']], ornek: true },
  { kod: 'fm-102', ad: 'CNC torna, 2 eksen', kat: 'torna', durum: 'İkinci el', yil: 2016, gorsel: 'cnc-torna', ozet: 'Seri parça üretimi için eğik banklı, talaş konveyörlü CNC torna.', ozellik: [['Ayna çapı', '250 mm'], ['Azami tornalama boyu', '550 mm'], ['Taret', '12 istasyon'], ['Devir', '3.500 dev/dk'], ['Ağırlık', '4.600 kg']], ornek: true },
  { kod: 'fm-103', ad: 'CNC dik işleme merkezi', kat: 'freze', durum: 'Sıfır', yil: 2026, gorsel: 'dik-isleme', ozet: 'Kalıp ve genel talaşlı imalat için 3 eksen işleme merkezi.', ozellik: [['X / Y / Z', '1.000 / 600 / 600 mm'], ['Tabla', '1.100 x 600 mm'], ['Takım magazini', '24 takım'], ['Devir', '10.000 dev/dk'], ['Ağırlık', '6.200 kg']], ornek: true },
  { kod: 'fm-104', ad: 'Kalıpçı freze', kat: 'freze', durum: 'İkinci el', yil: 2011, gorsel: 'kalipci-freze', ozet: 'Dijital okumalı, kafası açılı çalışabilen kalıpçı freze.', ozellik: [['Tabla', '1.270 x 254 mm'], ['X hareketi', '800 mm'], ['Mil koniği', 'ISO 40'], ['Motor gücü', '3,7 kW'], ['Ağırlık', '1.400 kg']], ornek: true },
  { kod: 'fm-105', ad: 'Hidrolik abkant pres, 135 ton', kat: 'sac', durum: 'İkinci el', yil: 2014, gorsel: 'abkant-pres', ozet: '3 metre boyda sac büküm için CNC arka dayamalı abkant.', ozellik: [['Büküm gücü', '135 ton'], ['Büküm boyu', '3.100 mm'], ['Eksen', 'Y1, Y2, X, R'], ['Motor gücü', '11 kW'], ['Ağırlık', '9.500 kg']], ornek: true },
  { kod: 'fm-106', ad: 'Hidrolik giyotin makas', kat: 'sac', durum: 'Sıfır', yil: 2026, gorsel: 'giyotin-makas', ozet: '6 mm siyah saca kadar düz kesim için hidrolik giyotin.', ozellik: [['Kesim boyu', '3.100 mm'], ['Kesim kalınlığı', '6 mm (St 42)'], ['Arka dayama', '1.000 mm'], ['Motor gücü', '15 kW'], ['Ağırlık', '6.800 kg']], ornek: true },
  { kod: 'fm-107', ad: 'Eksantrik pres, 100 ton', kat: 'sac', durum: 'İkinci el', yil: 2005, gorsel: 'eksantrik-pres', ozet: 'Kesme ve şekillendirme kalıpları için pnömatik kavramalı pres.', ozellik: [['Kapasite', '100 ton'], ['Kurs', '10-120 mm'], ['Tabla', '950 x 700 mm'], ['Kavrama', 'Pnömatik'], ['Ağırlık', '7.200 kg']], ornek: true },
  { kod: 'fm-108', ad: 'Sütunlu matkap', kat: 'taslama', durum: 'Sıfır', yil: 2026, gorsel: 'sutunlu-matkap', ozet: 'Çelikte 32 mm çapa kadar delik için dişli kutulu matkap.', ozellik: [['Delme çapı', '32 mm'], ['Mil koniği', 'MK 4'], ['Mil hareketi', '160 mm'], ['Motor gücü', '1,5 kW'], ['Ağırlık', '420 kg']], ornek: true },
  { kod: 'fm-109', ad: 'Satıh taşlama tezgâhı', kat: 'taslama', durum: 'İkinci el', yil: 2010, gorsel: 'satih-taslama', ozet: 'Kalıp plakaları için mıknatıs tablalı, hidrolik hareketli taşlama.', ozellik: [['Tabla', '600 x 300 mm'], ['Taş çapı', '300 mm'], ['Tabla tipi', 'Elektromıknatıs'], ['Motor gücü', '4 kW'], ['Ağırlık', '2.300 kg']], ornek: true },
  { kod: 'fm-110', ad: 'Şerit testere, yarı otomatik', kat: 'taslama', durum: 'İkinci el', yil: 2013, gorsel: 'serit-testere', ozet: 'Dolu ve profil malzemeyi boy kesmek için hidrolik inişli testere.', ozellik: [['Yuvarlak kesim', '280 mm'], ['Lama boyu', '3.400 mm'], ['Açılı kesim', '0-60 derece'], ['Motor gücü', '2,2 kW'], ['Ağırlık', '780 kg']], ornek: true },
  { kod: 'fm-111', ad: 'Vidalı kompresör, 22 kW', kat: 'kompresor', durum: 'Sıfır', yil: 2026, gorsel: 'vidali-kompresor', ozet: 'Tank üstü, kurutuculu paket vidalı kompresör.', ozellik: [['Motor gücü', '22 kW'], ['Debi', '3,6 m³/dk'], ['Basınç', '8 bar'], ['Tank', '500 litre'], ['Ağırlık', '690 kg']], ornek: true },
  { kod: 'fm-112', ad: 'Dizel forklift, 3 ton', kat: 'forklift', durum: 'İkinci el', yil: 2015, gorsel: 'forklift', ozet: 'Açık sahada yükleme boşaltma için 3 ton kapasiteli forklift.', ozellik: [['Kapasite', '3.000 kg'], ['Kaldırma yüksekliği', '4.500 mm'], ['Çatal boyu', '1.200 mm'], ['Yakıt', 'Dizel'], ['Ağırlık', '4.300 kg']], ornek: true }
];
/* Açılıştaki torna: parça adı ve alırken bakılacak yer */
const PARCALAR = [
  { id: 'kutu', ad: 'Fener mili kutusu', not: 'Her devirde çalıştırıp dinleyin. Uğultu ve vuruntu, aşınmış rulman ya da dişliye işaret eder.' },
  { id: 'disliler', ad: 'Değiştirme dişlileri', not: 'Kırık diş var mı bakın, takımın eksiksiz verilip verilmediğini sorun.' },
  { id: 'mil', ad: 'Fener mili', not: 'Komparatörle salgısını ölçün. Salgı yüksekse işlenen parça yuvarlak çıkmaz.' },
  { id: 'ayna', ad: 'Ayna', not: 'Çeneleri sonuna kadar açıp kapatın. Çene dişlerindeki aşınma parçayı kaçık bağlatır.' },
  { id: 'govde', ad: 'Kızaklar', not: 'En çok aynaya yakın bölge aşınır. Çizik ve basamak arayın, elinizle değil ölçerek karar verin.' },
  { id: 'kater', ad: 'Kalemlik', not: 'Kalemi bağlayıp sıkın. Kilitledikten sonra oynuyorsa yüzeyde titreme izi bırakır.' },
  { id: 'araba', ad: 'Araba', not: 'Kolları ileri geri çevirin. Boşluk fazlaysa somun ya da kama ayarı gerekir.' },
  { id: 'miller', ad: 'Ana mil', not: 'Aynaya yakın dişler incelmişse tezgâh vida açarken hatve kaçırır.' },
  { id: 'punta', ad: 'Gezer punta', not: 'Pinolü uzatıp kilitleyin. Ucu ayna ekseninden kaçıksa uzun parçalar konik çıkar.' },
  { id: 'motor', ad: 'Motor', not: 'Etiketindeki gerilim ve gücü tesisinizle karşılaştırın, yük altında ısınmasına bakın.' }
];
