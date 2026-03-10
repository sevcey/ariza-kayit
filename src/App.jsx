import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    sasiNo: "",
    musteriAdi: "",
    plaka: "",
    kilometreSaat: "",
    arizaTipi: "",
    elektrikSebebi: "",
    yatisGunu: 1,
    ssdDosyasi: "",
    musteriSikayeti: "",
    yedekParcaBekliyor: "",
    yedekParcaGun: "",
    teslimGun: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isElectric = form.arizaTipi === "Elektrik";
  const waitingPart = form.yedekParcaBekliyor === "Evet";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const formBody = new URLSearchParams();
      formBody.append("sasiNo", form.sasiNo);
      formBody.append("musteriAdi", form.musteriAdi);
      formBody.append("plaka", form.plaka);
      formBody.append("kilometreSaat", form.kilometreSaat);
      formBody.append("arizaTipi", form.arizaTipi);
      formBody.append("elektrikSebebi", form.elektrikSebebi);
      formBody.append("yatisGunu", form.yatisGunu);
      formBody.append("ssdDosyasi", form.ssdDosyasi);
      formBody.append("musteriSikayeti", form.musteriSikayeti);
      formBody.append("yedekParcaBekliyor", form.yedekParcaBekliyor);
      formBody.append("yedekParcaGun", form.yedekParcaGun);
      formBody.append("teslimGun", form.teslimGun);

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzxbW9t2wNTv3V1krQoJEE3J7h57I7W7-vn4SQrcD2tYm-Vi48dOnipyIpiEievjP7W0A/exec",
        {
          method: "POST",
          body: formBody,
        }
      );

      const result = await response.json();

      if (result.success) {
        setMessage("Kayıt başarıyla gönderildi.");
        setForm({
          sasiNo: "",
          musteriAdi: "",
          plaka: "",
          kilometreSaat: "",
          arizaTipi: "",
          elektrikSebebi: "",
          yatisGunu: 1,
          ssdDosyasi: "",
          musteriSikayeti: "",
          yedekParcaBekliyor: "",
          yedekParcaGun: "",
          teslimGun: "",
        });
      } else {
        setMessage("Kayıt gönderilemedi: " + result.message);
      }
    } catch (error) {
      console.error("Hata:", error);
      setMessage("Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Araç Arıza Kayıt Sistemi</h1>
        <p style={styles.subtitle}>
          Araç bilgilerini ve arıza durumunu doldurarak kayıt oluşturun.
        </p>

        <form onSubmit={handleSubmit}>
          <div style={styles.grid}>
            <div>
              <label style={styles.label}>Kısa Şasi Numarası</label>
              <input
                type="text"
                name="sasiNo"
                value={form.sasiNo}
                onChange={handleChange}
                placeholder="Örn: ABC12345"
                style={styles.input}
                required
              />
            </div>

            <div>
              <label style={styles.label}>Müşteri Adı</label>
              <input
                type="text"
                name="musteriAdi"
                value={form.musteriAdi}
                onChange={handleChange}
                placeholder="Örn: Ahmet Yılmaz"
                style={styles.input}
                required
              />
            </div>

            <div>
              <label style={styles.label}>Plaka</label>
              <input
                type="text"
                name="plaka"
                value={form.plaka}
                onChange={handleChange}
                placeholder="Örn: 26 ABC 123"
                style={styles.input}
                required
              />
            </div>

            <div>
              <label style={styles.label}>Kilometre / Saat</label>
              <input
                type="text"
                name="kilometreSaat"
                value={form.kilometreSaat}
                onChange={handleChange}
                placeholder="Örn: 154320 km / 4200 saat"
                style={styles.input}
                required
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}> Arıza mekanik mi elektrik mi?</label>
            <select
              name="arizaTipi"
              value={form.arizaTipi}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">Seçiniz</option>
              <option value="Mekanik">Mekanik</option>
              <option value="Elektrik">Elektrik</option>
            </select>
          </div>

          {isElectric && (
            <div style={styles.field}>
              <label style={styles.label}>
                 Kısaca elektrik arıza sebebini yazınız
              </label>
              <textarea
                name="elektrikSebebi"
                value={form.elektrikSebebi}
                onChange={handleChange}
                placeholder="Elektrik arıza sebebini yazın"
                style={styles.textarea}
                rows="4"
                required
              />
            </div>
          )}

          <div style={styles.field}>
            <label style={styles.label}>
               Araç kaç gündür yatıyor? 
            </label>
            <input
              type="number"
              name="yatisGunu"
              value={form.yatisGunu}
              onChange={handleChange}
              min="1"
              max="1000"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}> Açık SSD dosyası var mı?</label>
            <select
              name="ssdDosyasi"
              value={form.ssdDosyasi}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">Seçiniz</option>
              <option value="Var">Var</option>
              <option value="Yok">Yok</option>
            </select>
          </div>

          <div style={styles.field}>
            <label style={styles.label}> Müşteri şikayeti var mı?</label>
            <select
              name="musteriSikayeti"
              value={form.musteriSikayeti}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">Seçiniz</option>
              <option value="Var">Var</option>
              <option value="Henüz Yok">Henüz Yok</option>
            </select>
          </div>

          <div style={styles.field}>
            <label style={styles.label}> Yedek parça bekliyor mu?</label>
            <select
              name="yedekParcaBekliyor"
              value={form.yedekParcaBekliyor}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">Seçiniz</option>
              <option value="Evet">Evet</option>
              <option value="Hayır">Hayır</option>
            </select>
          </div>

          {waitingPart && (
            <div style={styles.field}>
              <label style={styles.label}>Yedek parça kaç güne gelir?</label>
              <input
                type="number"
                name="yedekParcaGun"
                value={form.yedekParcaGun}
                onChange={handleChange}
                min="0"
                style={styles.input}
                required
              />
            </div>
          )}

          <div style={styles.field}>
            <label style={styles.label}>Araç kaç güne teslim edilir?</label>
            <input
              type="number"
              name="teslimGun"
              value={form.teslimGun}
              onChange={handleChange}
              min="0"
              style={styles.input}
              required
            />
          </div>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Gönderiliyor..." : "Kaydet"}
          </button>
        </form>

        {message && <div style={styles.result}>{message}</div>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f3f4f6",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    maxWidth: "900px",
    margin: "0 auto",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  },
  title: {
    marginBottom: "10px",
    color: "#1f2937",
  },
  subtitle: {
    marginBottom: "30px",
    color: "#6b7280",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },
  field: {
    marginTop: "18px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    color: "#111827",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    boxSizing: "border-box",
    resize: "vertical",
  },
  button: {
    marginTop: "24px",
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    background: "#111827",
    color: "white",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
  },
  result: {
    marginTop: "20px",
    padding: "16px",
    background: "#ecfdf5",
    border: "1px solid #a7f3d0",
    borderRadius: "12px",
    color: "#065f46",
    fontWeight: "600",
  },
};