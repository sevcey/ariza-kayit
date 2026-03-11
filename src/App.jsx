import { useMemo, useState } from "react";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbx4lFa_KlT_9qKYsAT94c5li-QZ7i6MkU4dsogLNzTh0efc1v4reU_bCPyf7UF1WzIYBA/exec";

const initialForm = {
  arizaTipi: "",
  mekanikSebebi: "",
  elektrikSebebi: "",
  yatisGunu: "",
  ssdDosyasi: "",
  musteriSikayeti: "",
  yedekParcaBekliyor: "",
  teslimSecenegi: "",
  teslimDiger: "",
  sasiNo: "",
  musteriFirmaAdi: "",
  plaka: "",
  kilometreSaat: "",
  adSoyad: "",
  unvan: "",
  servisAdi: "",
};

export default function App() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = 10;
  const progress = useMemo(() => (step / totalSteps) * 100, [step]);

  const titles = {
    1: "Arıza Tipi",
    2: "Arıza Sebebi",
    3: "Yatış Süresi",
    4: "SSD Dosyası",
    5: "Müşteri Şikayeti",
    6: "Yedek Parça Durumu",
    7: "Tahmini Teslim Süresi",
    8: "Araç Bilgileri",
    9: "Kişi Bilgileri",
    10: "Önizleme ve Gönderim",
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const updated = { ...prev, [name]: value };

      if (name === "arizaTipi") {
        updated.mekanikSebebi = "";
        updated.elektrikSebebi = "";
      }

      if (name === "teslimSecenegi" && value !== "Diger") {
        updated.teslimDiger = "";
      }

      return updated;
    });
  };

  const validateStep = () => {
    switch (step) {
      case 1:
        return !!form.arizaTipi;
      case 2:
        if (form.arizaTipi === "Mekanik") return !!form.mekanikSebebi.trim();
        if (form.arizaTipi === "Elektrik") return !!form.elektrikSebebi.trim();
        return false;
      case 3:
        return !!form.yatisGunu;
      case 4:
        return !!form.ssdDosyasi;
      case 5:
        return !!form.musteriSikayeti;
      case 6:
        return !!form.yedekParcaBekliyor;
      case 7:
        return (
          !!form.teslimSecenegi &&
          (form.teslimSecenegi !== "Diger" || !!form.teslimDiger.trim())
        );
      case 8:
        return (
          !!form.sasiNo.trim() &&
          !!form.musteriFirmaAdi.trim() &&
          !!form.plaka.trim() &&
          !!form.kilometreSaat.trim()
        );
      case 9:
        return (
          !!form.adSoyad.trim() &&
          !!form.unvan.trim() &&
          !!form.servisAdi.trim()
        );
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (!validateStep()) {
      setMessage("Lütfen bu sayfadaki alanı doldurun.");
      return;
    }
    setMessage("");
    setStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const prevStep = () => {
    setMessage("");
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const getTeslimText = () => {
    if (form.teslimSecenegi === "Diger") return form.teslimDiger;
    return form.teslimSecenegi;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const body = new URLSearchParams();
      body.append("arizaTipi", form.arizaTipi);
      body.append("mekanikSebebi", form.mekanikSebebi);
      body.append("elektrikSebebi", form.elektrikSebebi);
      body.append("yatisGunu", form.yatisGunu);
      body.append("ssdDosyasi", form.ssdDosyasi);
      body.append("musteriSikayeti", form.musteriSikayeti);
      body.append("yedekParcaBekliyor", form.yedekParcaBekliyor);
      body.append("teslimSecenegi", form.teslimSecenegi);
      body.append("teslimDiger", form.teslimDiger);
      body.append("teslimGun", getTeslimText());

      body.append("sasiNo", form.sasiNo);
      body.append("musteriFirmaAdi", form.musteriFirmaAdi);
      body.append("plaka", form.plaka);
      body.append("kilometreSaat", form.kilometreSaat);

      body.append("adSoyad", form.adSoyad);
      body.append("unvan", form.unvan);
      body.append("servisAdi", form.servisAdi);

      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        body,
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setMessage("Kayıt başarıyla gönderildi.");
        setForm(initialForm);
        setStep(1);
      } else {
        setSubmitted(false);
        setMessage("Kayıt gönderilemedi: " + result.message);
      }
    } catch (error) {
      console.error(error);
      setSubmitted(false);
      setMessage("Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.mainTitle}>Araç Kayıt Sistemi</h1>

        <div style={styles.progressWrap}>
          <div style={styles.progressBarBg}>
            <div
              style={{
                ...styles.progressBarFill,
                width: `${progress}%`,
              }}
            />
          </div>
        </div>

        <h2 style={styles.sectionTitle}>{titles[step]}</h2>

        <form onSubmit={handleSubmit}>
          <div style={styles.stepBox}>
            {step === 1 && (
              <div>
                <label style={styles.label}>Arıza mekanik mi elektrik mi?</label>
                <select
                  name="arizaTipi"
                  value={form.arizaTipi}
                  onChange={handleChange}
                  style={styles.input}
                >
                  <option value="">Seçiniz</option>
                  <option value="Mekanik">Mekanik</option>
                  <option value="Elektrik">Elektrik</option>
                </select>
              </div>
            )}

            {step === 2 && (
              <div>
                {form.arizaTipi === "Mekanik" && (
                  <>
                    <label style={styles.label}>
                      Kısaca mekanik arızasının nedenini yazın
                    </label>
                    <textarea
                      name="mekanikSebebi"
                      value={form.mekanikSebebi}
                      onChange={handleChange}
                      style={styles.textarea}
                      rows={5}
                      placeholder="Mekanik arıza sebebi"
                    />
                  </>
                )}

                {form.arizaTipi === "Elektrik" && (
                  <>
                    <label style={styles.label}>
                      Kısaca elektrik arızasının nedenini yazın
                    </label>
                    <textarea
                      name="elektrikSebebi"
                      value={form.elektrikSebebi}
                      onChange={handleChange}
                      style={styles.textarea}
                      rows={5}
                      placeholder="Elektrik arıza sebebi"
                    />
                  </>
                )}
              </div>
            )}

            {step === 3 && (
              <div>
                <label style={styles.label}>Araç kaç gündür yatıyor?</label>
                <input
                  type="number"
                  min="1"
                  max="1000"
                  name="yatisGunu"
                  value={form.yatisGunu}
                  onChange={handleChange}
                  style={styles.input}
                  placeholder="1 - 1000"
                />
              </div>
            )}

            {step === 4 && (
              <div>
                <label style={styles.label}>Açık SSD dosyası var mı?</label>
                <select
                  name="ssdDosyasi"
                  value={form.ssdDosyasi}
                  onChange={handleChange}
                  style={styles.input}
                >
                  <option value="">Seçiniz</option>
                  <option value="Var">Var</option>
                  <option value="Yok">Yok</option>
                </select>
              </div>
            )}

            {step === 5 && (
              <div>
                <label style={styles.label}>Müşteri şikayeti var mı?</label>
                <select
                  name="musteriSikayeti"
                  value={form.musteriSikayeti}
                  onChange={handleChange}
                  style={styles.input}
                >
                  <option value="">Seçiniz</option>
                  <option value="Var">Var</option>
                  <option value="Henüz Yok">Henüz Yok</option>
                </select>
              </div>
            )}

            {step === 6 && (
              <div>
                <label style={styles.label}>Yedek parça bekleniyor mu?</label>
                <select
                  name="yedekParcaBekliyor"
                  value={form.yedekParcaBekliyor}
                  onChange={handleChange}
                  style={styles.input}
                >
                  <option value="">Seçiniz</option>
                  <option value="Evet">Evet</option>
                  <option value="Hayır">Hayır</option>
                </select>
              </div>
            )}

            {step === 7 && (
              <div>
                <label style={styles.label}>Araç kaç güne teslim edilir?</label>

                <div style={styles.radioGroup}>
                  {["1 Hafta", "1 Ay", "3 Ay", "Diger"].map((option) => (
                    <label key={option} style={styles.radioItem}>
                      <input
                        type="radio"
                        name="teslimSecenegi"
                        value={option}
                        checked={form.teslimSecenegi === option}
                        onChange={handleChange}
                      />
                      <span>{option === "Diger" ? "Diğer" : option}</span>
                    </label>
                  ))}
                </div>

                {form.teslimSecenegi === "Diger" && (
                  <input
                    type="text"
                    name="teslimDiger"
                    value={form.teslimDiger}
                    onChange={handleChange}
                    style={{ ...styles.input, marginTop: 12 }}
                    placeholder="Tahmini teslim süresini yazın"
                  />
                )}
              </div>
            )}

            {step === 8 && (
              <div style={styles.grid}>
                <div>
                  <label style={styles.label}>Kısa Şasi Numarası</label>
                  <input
                    name="sasiNo"
                    value={form.sasiNo}
                    onChange={handleChange}
                    placeholder="Örn: ABC12345"
                    style={styles.input}
                  />
                </div>

                <div>
                  <label style={styles.label}>Müşteri / Firma Adı</label>
                  <input
                    name="musteriFirmaAdi"
                    value={form.musteriFirmaAdi}
                    onChange={handleChange}
                    placeholder="Örn: Firma / Müşteri adı"
                    style={styles.input}
                  />
                </div>

                <div>
                  <label style={styles.label}>Plaka</label>
                  <input
                    name="plaka"
                    value={form.plaka}
                    onChange={handleChange}
                    placeholder="Örn: 26 ABC 123"
                    style={styles.input}
                  />
                </div>

                <div>
                  <label style={styles.label}>Kilometre / Saat</label>
                  <input
                    name="kilometreSaat"
                    value={form.kilometreSaat}
                    onChange={handleChange}
                    placeholder="Örn: 154320 km / 4200 saat"
                    style={styles.input}
                  />
                </div>
              </div>
            )}

            {step === 9 && (
              <div style={styles.gridSingle}>
                <div>
                  <label style={styles.label}>Adınız</label>
                  <input
                    name="adSoyad"
                    value={form.adSoyad}
                    onChange={handleChange}
                    placeholder="Ad Soyad"
                    style={styles.input}
                  />
                </div>

                <div>
                  <label style={styles.label}>Ünvanınız</label>
                  <input
                    name="unvan"
                    value={form.unvan}
                    onChange={handleChange}
                    placeholder="Ünvan"
                    style={styles.input}
                  />
                </div>

                <div>
                  <label style={styles.label}>Çalıştığınız MAN Yetkili Servisi</label>
                  <input
                    name="servisAdi"
                    value={form.servisAdi}
                    onChange={handleChange}
                    placeholder="Servis adı"
                    style={styles.input}
                  />
                </div>
              </div>
            )}

            {step === 10 && (
              <div style={styles.summaryBox}>
                <h3 style={styles.summaryTitle}>Önizleme</h3>

                <div style={styles.summarySection}>
                  <h4 style={styles.summarySectionTitle}>Arıza Bilgileri</h4>
                  <p><strong>Arıza Tipi:</strong> {form.arizaTipi}</p>
                  {form.arizaTipi === "Mekanik" && (
                    <p><strong>Mekanik Sebep:</strong> {form.mekanikSebebi}</p>
                  )}
                  {form.arizaTipi === "Elektrik" && (
                    <p><strong>Elektrik Sebep:</strong> {form.elektrikSebebi}</p>
                  )}
                  <p><strong>Yatış Günü:</strong> {form.yatisGunu}</p>
                  <p><strong>Açık SSD Dosyası:</strong> {form.ssdDosyasi}</p>
                  <p><strong>Müşteri Şikayeti:</strong> {form.musteriSikayeti}</p>
                  <p><strong>Yedek Parça Bekliyor:</strong> {form.yedekParcaBekliyor}</p>
                  <p><strong>Tahmini Teslim:</strong> {getTeslimText()}</p>
                </div>

                <div style={styles.summarySection}>
                  <h4 style={styles.summarySectionTitle}>Araç Bilgileri</h4>
                  <p><strong>Kısa Şasi No:</strong> {form.sasiNo}</p>
                  <p><strong>Müşteri / Firma:</strong> {form.musteriFirmaAdi}</p>
                  <p><strong>Plaka:</strong> {form.plaka}</p>
                  <p><strong>Kilometre / Saat:</strong> {form.kilometreSaat}</p>
                </div>

                <div style={styles.summarySection}>
                  <h4 style={styles.summarySectionTitle}>Kişi Bilgileri</h4>
                  <p><strong>Ad Soyad:</strong> {form.adSoyad}</p>
                  <p><strong>Ünvan:</strong> {form.unvan}</p>
                  <p><strong>Servis:</strong> {form.servisAdi}</p>
                </div>
              </div>
            )}
          </div>

          {message && (
            <div
              style={{
                ...styles.messageBox,
                background: submitted ? "#ecfdf5" : "#fff7ed",
                borderColor: submitted ? "#a7f3d0" : "#fdba74",
                color: submitted ? "#065f46" : "#9a3412",
              }}
            >
              {message}
            </div>
          )}

          <div style={styles.buttonRow}>
            {step > 1 && (
              <button
                type="button"
                onClick={prevStep}
                style={styles.secondaryButton}
              >
                Geri
              </button>
            )}

            {step < totalSteps ? (
              <button
                type="button"
                onClick={nextStep}
                style={styles.primaryButton}
              >
                Devam Et
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                style={styles.primaryButton}
              >
                {loading ? "Gönderiliyor..." : "Kaydı Gönder"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f3f4f6",
    padding: "32px 16px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    maxWidth: 860,
    margin: "0 auto",
    background: "#fff",
    borderRadius: 24,
    padding: 28,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  mainTitle: {
    fontSize: 40,
    lineHeight: 1.1,
    marginBottom: 16,
    color: "#0f172a",
  },
  progressWrap: {
    marginBottom: 22,
  },
  progressBarBg: {
    width: "100%",
    height: 10,
    background: "#e5e7eb",
    borderRadius: 999,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    background: "#0f172a",
    borderRadius: 999,
    transition: "width 0.3s ease",
  },
  sectionTitle: {
    fontSize: 28,
    margin: "8px 0 20px 0",
    color: "#111827",
  },
  stepBox: {
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: 20,
    padding: 20,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
  },
  gridSingle: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: 16,
  },
  label: {
    display: "block",
    marginBottom: 8,
    fontWeight: 700,
    color: "#111827",
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: 14,
    border: "1px solid #cbd5e1",
    fontSize: 16,
    boxSizing: "border-box",
    background: "#fff",
  },
  textarea: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: 14,
    border: "1px solid #cbd5e1",
    fontSize: 16,
    boxSizing: "border-box",
    resize: "vertical",
    background: "#fff",
  },
  radioGroup: {
    display: "grid",
    gap: 14,
    marginTop: 10,
  },
  radioItem: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontSize: 18,
    color: "#111827",
  },
  summaryBox: {
    display: "grid",
    gap: 18,
  },
  summaryTitle: {
    margin: 0,
    fontSize: 24,
    color: "#0f172a",
  },
  summarySection: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 16,
    padding: 16,
  },
  summarySectionTitle: {
    marginTop: 0,
    marginBottom: 12,
    color: "#111827",
  },
  messageBox: {
    marginTop: 18,
    padding: 14,
    borderRadius: 14,
    border: "1px solid",
    fontWeight: 600,
  },
  buttonRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 22,
  },
  primaryButton: {
    flex: 1,
    padding: "14px 18px",
    border: "none",
    borderRadius: 14,
    background: "#0f172a",
    color: "#fff",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
  },
  secondaryButton: {
    flex: 1,
    padding: "14px 18px",
    border: "1px solid #cbd5e1",
    borderRadius: 14,
    background: "#fff",
    color: "#111827",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
  },
};