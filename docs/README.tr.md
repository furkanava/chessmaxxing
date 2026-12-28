![Chessmaxxing](cover.jpg)

<p align="center"><a href="../README.md">English</a> &nbsp; · &nbsp; <a href="../LICENSE">GPLv3</a> &nbsp; · &nbsp; <a href="../CONTRIBUTING.md">Katkı rehberi</a></p>

# Chessmaxxing

**Tamamen ücretsiz ve açık kaynak.** Taşların hareketlerini biliyor ama sıradaki hamleyi nasıl seçeceğini kestiremiyorsan 30 günlük programla başlayabilirsin. Hesap açman gerekmez. Kurulumdan sonra dersler ve oyun analizi çevrimdışı çalışır.

![Merkez kontrolü dersi](learn.jpg)

## 30 günde neler çalışacaksın?

| Gün | Konu |
| --- | --- |
| 01–06 | Merkez kontrolü, taş geliştirme ve şah güvenliği |
| 07–12 | Çatal, açmaz ve diğer taktikler |
| 13–18 | Tehditleri görme, hesaplama ve savunma |
| 19–24 | Piyon oyun sonları ve temel matlar |
| 25–30 | Plan kurma, aday hamleler ve vezir fedası |

**Serbest oyun** bölümünde bilgisayara veya aynı cihazdaki bir arkadaşına karşı oyna. Koç, yaptığın hamleyi ve rakibin cevabını oklarla gösterir. **Tekrar** bölümünde hatadan hemen önceki konuma dönüp daha iyi bir hamle bulmayı dene. **Maç geçmişi** bölümünde tüm oyunu hamle hamle inceleyebilir ve PGN olarak dışarı aktarabilirsin.

## Kurulum

Node.js 22 veya üzeri ve npm ile aşağıdaki komutları çalıştır.

```sh
git clone https://github.com/furkanava/chessmaxxing.git
cd chessmaxxing
npm ci
npm run build
```

Tarayıcıda çalıştırmak için bilgisayarındaki `web/index.html` dosyasını aç. macOS 14 veya üzeri bir Mac’te Swift 6 ve macOS SDK ile yerel uygulamayı da derleyebilirsin.

```sh
npm run mac
open dist/Chessmaxxing.app
```

Sağ üstteki **TR** veya **EN** düğmesiyle dili değiştir. Mac’te **⌘L** kısayolu da çalışır.

## Kayıtlar

Mac uygulaması ilerlemeni `~/Library/Application Support/Chessmaxxing/progress.json` dosyasında tutar. Yedek almak için uygulamayı kapatıp dosyayı kopyala. Tarayıcı sürümü ise kendi yerel depolama alanında `chessmaxxing-v1` anahtarını kullanır. Bu iki kayıt birbirinden bağımsızdır.

Kaynak kodu [GNU GPLv3](../LICENSE) ile paylaşılıyor.
