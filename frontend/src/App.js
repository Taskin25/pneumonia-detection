import { useState } from "react";

const tavsiyeler = {
  "PNÖMONİ": [
    "🏥 En kısa sürede göğüs hastalıkları uzmanına başvurunuz.",
    "💊 Doktor önerisi olmadan antibiyotik kullanmayınız.",
    "🛏️ Bol istirahat edin, fiziksel aktiviteyi azaltın.",
    "💧 Bol sıvı tüketin, vücudunuzu nemli tutun.",
    "🌡️ Ateş, nefes darlığı veya göğüs ağrısı varsa acile gidin.",
    "😷 Başkalarına bulaşmamak için maske takın.",
  ],
  "SAĞLIKLI": [
    "✅ Akciğerleriniz sağlıklı görünüyor.",
    "🚭 Sigara içiyorsanız bırakmanızı öneririz.",
    "🏃 Düzenli egzersiz akciğer sağlığını korur.",
    "💨 Temiz hava ortamlarında vakit geçirin.",
    "📅 Yıllık sağlık kontrollerinizi aksatmayın.",
  ],
};

const semptomlar = [
  { ikon: "🌡️", baslik: "Yüksek Ateş", aciklama: "38°C üzeri ateş" },
  { ikon: "😮‍💨", baslik: "Nefes Darlığı", aciklama: "Özellikle hareket halinde" },
  { ikon: "🤧", baslik: "Öksürük", aciklama: "Balgamlı veya kuru öksürük" },
  { ikon: "💢", baslik: "Göğüs Ağrısı", aciklama: "Nefes alırken artan ağrı" },
  { ikon: "😴", baslik: "Aşırı Yorgunluk", aciklama: "Günlük aktivite zorluğu" },
  { ikon: "🥶", baslik: "Titreme", aciklama: "Ani üşüme ve titreme nöbetleri" },
];

function App() {
  const [gorsel, setGorsel] = useState(null);
  const [onizleme, setOnizleme] = useState(null);
  const [sonuc, setSonuc] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(false);
  const [gecmis, setGecmis] = useState([]);
  const [istatistik, setIstatistik] = useState({ toplam: 0, pnomoni: 0, saglikli: 0 });

  const gorselSec = (e) => {
    const dosya = e.target.files[0];
    if (dosya) {
      setGorsel(dosya);
      setOnizleme(URL.createObjectURL(dosya));
      setSonuc(null);
    }
  };

  const tahminYap = async () => {
    if (!gorsel) return;
    setYukleniyor(true);

    const formData = new FormData();
    formData.append("dosya", gorsel);

    try {
      const yanit = await fetch("http://127.0.0.1:8000/tahmin", {
        method: "POST",
        body: formData,
      });
      const veri = await yanit.json();
      setSonuc(veri);

      setGecmis((prev) => [
        {
          onizleme,
          teshis: veri.teshis,
          guven: veri.guven,
          tarih: new Date().toLocaleString("tr-TR"),
          dosyaAdi: gorsel.name,
        },
        ...prev.slice(0, 9),
      ]);

      setIstatistik((prev) => ({
        toplam: prev.toplam + 1,
        pnomoni: prev.pnomoni + (veri.teshis === "PNÖMONİ" ? 1 : 0),
        saglikli: prev.saglikli + (veri.teshis === "SAĞLIKLI" ? 1 : 0),
      }));
    } catch {
      alert("Backend'e bağlanılamadı!");
    } finally {
      setYukleniyor(false);
    }
  };

  return (
      <div style={s.sayfa}>
        {/* HEADER */}
        <div style={s.header}>
          <div style={s.headerIc}>
            <div>
              <div style={s.logo}>🫁 PnömoScan</div>
              <div style={s.logoAlt}>Yapay Zeka Destekli Akciğer Analiz Sistemi</div>
            </div>
            <div style={s.headerSag}>
              <span style={s.badge}>AI Destekli</span>
              <span style={s.badge2}>v2.0</span>
            </div>
          </div>
        </div>

        <div style={s.icerik}>
          {/* SOL PANELİ */}
          <div style={s.sol}>

            {/* ANALİZ KARTI */}
            <div style={s.kart}>
              <h2 style={s.kartBaslik}>🔬 Röntgen Analizi</h2>
              <p style={s.altBaslik}>Akciğer röntgeninizi yükleyerek yapay zeka destekli ön tanı alın</p>

              <label style={s.yukleAlani}>
                {onizleme ? (
                    <img src={onizleme} alt="Seçilen" style={s.onizleme} />
                ) : (
                    <div style={{ textAlign: "center" }}>
                      <div style={s.yukleIkon}>📤</div>
                      <p style={s.yukleYazi}>Görsel yüklemek için tıklayın</p>
                      <p style={s.yukleAlt}>PNG, JPG desteklenir</p>
                    </div>
                )}
                <input type="file" accept="image/*" onChange={gorselSec} style={{ display: "none" }} />
              </label>

              {gorsel && (
                  <div style={s.dosyaBilgi}>
                    <span>📎 {gorsel.name}</span>
                    <span>{(gorsel.size / 1024).toFixed(1)} KB</span>
                  </div>
              )}

              <button
                  onClick={tahminYap}
                  disabled={!gorsel || yukleniyor}
                  style={{ ...s.analizButon, opacity: !gorsel || yukleniyor ? 0.6 : 1 }}
              >
                {yukleniyor ? "⏳ Analiz Ediliyor..." : "🔍 Analiz Et"}
              </button>
            </div>

            {/* SONUÇ KARTI */}
            {sonuc && (
                <div style={{
                  ...s.sonucKart,
                  borderColor: sonuc.teshis === "PNÖMONİ" ? "#ff4d4d" : "#00c853",
                  background: sonuc.teshis === "PNÖMONİ" ? "#fff5f5" : "#f5fff8",
                }}>
                  <div style={s.sonucUst}>
                    <div>
                      <div style={s.sonucEtiket}>Tanı Sonucu</div>
                      <div style={{
                        ...s.sonucTeshis,
                        color: sonuc.teshis === "PNÖMONİ" ? "#cc0000" : "#007a29",
                      }}>
                        {sonuc.teshis === "PNÖMONİ" ? "⚠️ PNÖMONİ" : "✅ SAĞLIKLI"}
                      </div>
                    </div>
                    <div style={s.guvenDaire}>
                      <div style={{
                        ...s.guvenYuzde,
                        color: sonuc.teshis === "PNÖMONİ" ? "#cc0000" : "#007a29",
                      }}>%{sonuc.guven}</div>
                      <div style={s.guvenYazi}>Güven Skoru</div>
                    </div>
                  </div>

                  <div style={s.cubukArka}>
                    <div style={{
                      ...s.cubukOn,
                      width: `${sonuc.guven}%`,
                      background: sonuc.teshis === "PNÖMONİ" ? "#ff4d4d" : "#00c853",
                    }} />
                  </div>

                  <div style={s.tavsiyeBaslik}>📋 Öneriler</div>
                  {tavsiyeler[sonuc.teshis].map((t, i) => (
                      <div key={i} style={s.tavsiyeSatir}>{t}</div>
                  ))}

                  {sonuc.teshis === "PNÖMONİ" && (
                      <div style={s.uyariKutu}>
                        ⚕️ Bu sistem yalnızca ön tanı amaçlıdır. Kesin tanı için mutlaka bir <strong>göğüs hastalıkları uzmanına</strong> başvurunuz.
                      </div>
                  )}
                </div>
            )}
          </div>

          {/* SAĞ PANELİ */}
          <div style={s.sag}>

            {/* CANLI İSTATİSTİK */}
            <div style={s.kart}>
              <h2 style={s.kartBaslik}>📊 Oturum İstatistikleri</h2>
              <p style={s.altBaslik}>Bu oturumda yapılan analizler</p>
              <div style={s.istatistikler}>
                <div style={s.istatKart}>
                  <div style={{ ...s.istatSayi, color: "#7eb8f7" }}>{istatistik.toplam}</div>
                  <div style={s.istatYazi}>Toplam</div>
                </div>
                <div style={s.istatKart}>
                  <div style={{ ...s.istatSayi, color: "#ff4d4d" }}>{istatistik.pnomoni}</div>
                  <div style={s.istatYazi}>Pnömoni</div>
                </div>
                <div style={s.istatKart}>
                  <div style={{ ...s.istatSayi, color: "#00c853" }}>{istatistik.saglikli}</div>
                  <div style={s.istatYazi}>Sağlıklı</div>
                </div>
              </div>
              {istatistik.toplam > 0 && (
                  <div style={s.oranCubukArka}>
                    <div style={{
                      ...s.oranCubukOn,
                      width: `${(istatistik.saglikli / istatistik.toplam) * 100}%`,
                    }} />
                  </div>
              )}
              {istatistik.toplam > 0 && (
                  <div style={s.oranYazi}>
                    <span style={{ color: "#00c853" }}>■ Sağlıklı %{((istatistik.saglikli / istatistik.toplam) * 100).toFixed(0)}</span>
                    <span style={{ color: "#ff4d4d" }}>■ Pnömoni %{((istatistik.pnomoni / istatistik.toplam) * 100).toFixed(0)}</span>
                  </div>
              )}
            </div>

            {/* ACİL HATLAR */}
            <div style={s.acilKart}>
              <h2 style={{ ...s.kartBaslik, color: "white" }}>🚨 Acil Sağlık Hatları</h2>
              <p style={{ ...s.altBaslik, color: "#fca5a5" }}>Belirtiler şiddetliyse hemen arayın</p>
              <div style={s.acilButonlar}>
                <div style={s.acilButon}>
                  <div style={s.acilNo}>112</div>
                  <div style={s.acilYazi}>Acil Yardım</div>
                </div>
                <div style={{ ...s.acilButon, background: "#1e40af" }}>
                  <div style={s.acilNo}>182</div>
                  <div style={s.acilYazi}>ALO Doktor</div>
                </div>
                <div style={{ ...s.acilButon, background: "#065f46" }}>
                  <div style={s.acilNo}>184</div>
                  <div style={s.acilYazi}>ALO Sağlık</div>
                </div>
              </div>
            </div>

            {/* SEMPTOM REHBERİ */}
            <div style={s.kart}>
              <h2 style={s.kartBaslik}>🩺 Pnömoni Belirtileri</h2>
              <p style={s.altBaslik}>Bu belirtiler varsa doktora gidin</p>
              <div style={s.semptomGrid}>
                {semptomlar.map((s2, i) => (
                    <div key={i} style={s.semptomKart}>
                      <div style={s.semptomIkon}>{s2.ikon}</div>
                      <div style={s.semptomBaslik}>{s2.baslik}</div>
                      <div style={s.semptomAciklama}>{s2.aciklama}</div>
                    </div>
                ))}
              </div>
            </div>

            {/* GEÇMİŞ ANALİZLER */}
            <div style={s.kart}>
              <h2 style={s.kartBaslik}>📂 Geçmiş Analizler</h2>
              <p style={s.altBaslik}>{gecmis.length} analiz yapıldı</p>
              {gecmis.length === 0 ? (
                  <div style={s.bos}>
                    <div style={{ fontSize: "36px" }}>🗂️</div>
                    <p>Henüz analiz yapılmadı</p>
                  </div>
              ) : (
                  gecmis.map((item, i) => (
                      <div key={i} style={{
                        ...s.gecmisSatir,
                        borderLeft: `4px solid ${item.teshis === "PNÖMONİ" ? "#ff4d4d" : "#00c853"}`,
                      }}>
                        <img src={item.onizleme} alt="" style={s.gecmisGorsel} />
                        <div style={s.gecmisBilgi}>
                          <div style={{
                            ...s.gecmisTeshis,
                            color: item.teshis === "PNÖMONİ" ? "#ff6b6b" : "#00c853",
                          }}>
                            {item.teshis === "PNÖMONİ" ? "⚠️ PNÖMONİ" : "✅ SAĞLIKLI"}
                          </div>
                          <div style={s.gecmisAlt}>%{item.guven} güven</div>
                          <div style={s.gecmisTarih}>🕐 {item.tarih}</div>
                        </div>
                      </div>
                  ))
              )}
            </div>

          </div>
        </div>

        {/* FOOTER */}
        <div style={s.footer}>
          ⚕️ PnömoScan yalnızca ön tanı amaçlıdır. Tıbbi karar için doktorunuza danışınız. &nbsp;|&nbsp; © 2025 PnömoScan
        </div>
      </div>
  );
}

const s = {
  sayfa: { minHeight: "100vh", background: "#0f172a", fontFamily: "'Segoe UI', sans-serif", display: "flex", flexDirection: "column" },
  header: { background: "linear-gradient(90deg, #1e3a5f, #0f3460)", padding: "16px 40px", borderBottom: "1px solid #1e3a5f" },
  headerIc: { display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1200px", margin: "0 auto" },
  logo: { fontSize: "24px", fontWeight: "bold", color: "white" },
  logoAlt: { fontSize: "12px", color: "#7eb8f7", marginTop: "2px" },
  headerSag: { display: "flex", gap: "10px" },
  badge: { background: "#e94560", color: "white", padding: "4px 12px", borderRadius: "20px", fontSize: "12px" },
  badge2: { background: "#1e3a5f", color: "#7eb8f7", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", border: "1px solid #7eb8f7" },
  icerik: { display: "flex", gap: "24px", padding: "30px 40px", maxWidth: "1200px", margin: "0 auto", width: "100%", boxSizing: "border-box", flexWrap: "wrap" },
  sol: { flex: "1.2", minWidth: "320px", display: "flex", flexDirection: "column", gap: "20px" },
  sag: { flex: "0.8", minWidth: "280px", display: "flex", flexDirection: "column", gap: "20px" },
  kart: { background: "#1e293b", borderRadius: "16px", padding: "24px", border: "1px solid #334155" },
  kartBaslik: { color: "white", fontSize: "18px", margin: "0 0 4px 0" },
  altBaslik: { color: "#94a3b8", fontSize: "13px", margin: "0 0 20px 0" },
  yukleAlani: { display: "flex", border: "2px dashed #334155", borderRadius: "12px", padding: "20px", textAlign: "center", cursor: "pointer", minHeight: "180px", alignItems: "center", justifyContent: "center", flexDirection: "column" },
  yukleIkon: { fontSize: "40px", marginBottom: "10px" },
  yukleYazi: { color: "#94a3b8", margin: "0 0 4px 0" },
  yukleAlt: { color: "#475569", fontSize: "12px", margin: 0 },
  onizleme: { width: "100%", maxHeight: "250px", objectFit: "contain", borderRadius: "8px" },
  dosyaBilgi: { display: "flex", justifyContent: "space-between", color: "#94a3b8", fontSize: "12px", margin: "10px 0" },
  analizButon: { width: "100%", padding: "14px", background: "linear-gradient(90deg, #e94560, #c23152)", color: "white", border: "none", borderRadius: "10px", fontSize: "16px", cursor: "pointer", marginTop: "10px", fontWeight: "bold" },
  sonucKart: { borderRadius: "16px", padding: "24px", border: "2px solid" },
  sonucUst: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" },
  sonucEtiket: { color: "#666", fontSize: "12px", marginBottom: "4px" },
  sonucTeshis: { fontSize: "24px", fontWeight: "bold" },
  guvenDaire: { textAlign: "center", background: "white", borderRadius: "12px", padding: "12px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" },
  guvenYuzde: { fontSize: "22px", fontWeight: "bold" },
  guvenYazi: { fontSize: "11px", color: "#666" },
  cubukArka: { background: "#e0e0e0", borderRadius: "10px", height: "8px", marginBottom: "20px" },
  cubukOn: { height: "8px", borderRadius: "10px", transition: "width 0.5s ease" },
  tavsiyeBaslik: { fontWeight: "bold", color: "#333", marginBottom: "10px", fontSize: "14px" },
  tavsiyeSatir: { padding: "8px 12px", background: "rgba(0,0,0,0.03)", borderRadius: "8px", marginBottom: "6px", fontSize: "13px", color: "#444" },
  uyariKutu: { marginTop: "16px", padding: "12px", background: "#fff3cd", borderRadius: "8px", fontSize: "12px", color: "#856404", border: "1px solid #ffc107" },
  istatistikler: { display: "flex", gap: "10px", marginBottom: "16px" },
  istatKart: { flex: 1, background: "#0f172a", borderRadius: "10px", padding: "14px", textAlign: "center" },
  istatSayi: { fontSize: "28px", fontWeight: "bold" },
  istatYazi: { color: "#475569", fontSize: "12px", marginTop: "4px" },
  oranCubukArka: { background: "#1e3a5f", borderRadius: "10px", height: "8px", marginBottom: "8px" },
  oranCubukOn: { height: "8px", borderRadius: "10px", background: "#00c853", transition: "width 0.5s ease" },
  oranYazi: { display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#94a3b8" },
  acilKart: { background: "linear-gradient(135deg, #7f1d1d, #991b1b)", borderRadius: "16px", padding: "24px", border: "1px solid #dc2626" },
  acilButonlar: { display: "flex", gap: "10px" },
  acilButon: { flex: 1, background: "#7f1d1d", borderRadius: "10px", padding: "14px", textAlign: "center", border: "1px solid #dc2626" },
  acilNo: { color: "white", fontSize: "24px", fontWeight: "bold" },
  acilYazi: { color: "#fca5a5", fontSize: "11px", marginTop: "4px" },
  semptomGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" },
  semptomKart: { background: "#0f172a", borderRadius: "10px", padding: "12px", textAlign: "center" },
  semptomIkon: { fontSize: "24px", marginBottom: "6px" },
  semptomBaslik: { color: "white", fontSize: "13px", fontWeight: "bold" },
  semptomAciklama: { color: "#475569", fontSize: "11px", marginTop: "4px" },
  bos: { textAlign: "center", color: "#475569", padding: "30px 0" },
  gecmisSatir: { display: "flex", gap: "12px", padding: "12px", background: "#0f172a", borderRadius: "10px", marginBottom: "10px" },
  gecmisGorsel: { width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" },
  gecmisBilgi: { flex: 1 },
  gecmisTeshis: { fontWeight: "bold", fontSize: "14px" },
  gecmisAlt: { color: "#94a3b8", fontSize: "12px" },
  gecmisTarih: { color: "#475569", fontSize: "11px", marginTop: "4px" },
  footer: { textAlign: "center", padding: "20px", color: "#475569", fontSize: "12px", borderTop: "1px solid #1e293b", marginTop: "auto" },
};

export default App;