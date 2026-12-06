
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  MapPin,
  Phone,
  Menu as MenuIcon,
  X,
  Users,
} from "lucide-react";
import "./App.css";

const WHATSAPP = "6281234567890";

const dishes = [
  {
    name: "Nasi Daging Rempah",
    category: "Hidangan Utama",
    type: "utama",
    price: 45000,
    description: "Daging empuk dengan racikan rempah Nusantara.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900",
  },
  {
    name: "Ayam Panggang",
    category: "Hidangan Utama",
    type: "utama",
    price: 42000,
    description: "Ayam panggang dengan saus khas pilihan.",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=900",
  },
  {
    name: "Signature Coffee",
    category: "Minuman",
    type: "minuman",
    price: 28000,
    description: "Kopi pilihan dengan aroma kaya dan lembut.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900",
  },
  {
    name: "Dessert Special",
    category: "Hidangan Penutup",
    type: "penutup",
    price: 32000,
    description: "Penutup manis untuk melengkapi pengalaman makan.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900",
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("semua");
  const [reservation, setReservation] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    notes: "",
  });

  const visibleDishes =
    category === "semua"
      ? dishes
      : dishes.filter((dish) => dish.type === category);

  const updateReservation = (event) => {
    const { name, value } = event.target;
    setReservation((current) => ({ ...current, [name]: value }));
  };

  const sendReservation = (event) => {
    event.preventDefault();

    const message = [
      "Halo RASA NUSA, saya ingin melakukan reservasi.",
      `Nama: ${reservation.name}`,
      `Nomor telepon: ${reservation.phone}`,
      `Tanggal: ${reservation.date}`,
      `Waktu: ${reservation.time}`,
      `Jumlah tamu: ${reservation.guests}`,
      `Catatan: ${reservation.notes || "-"}`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const orderDish = (dish) => {
    const message = `Halo RASA NUSA, saya tertarik memesan ${dish.name} (${formatPrice(dish.price)}). Mohon informasi lebih lanjut.`;

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          RASA<span>NUSA</span><i>.</i>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <MenuIcon />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {[
            ["Beranda", "#home"],
            ["Tentang Kami", "#story"],
            ["Menu", "#menu"],
            ["Galeri", "#gallery"],
            ["Reservasi", "#reservation"],
            ["Lokasi", "#contact"],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}

          <a href="#menu" className="nav-button" onClick={closeMenu}>
            Pesan Sekarang <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">PENGALAMAN KULINER NUSANTARA</p>

            <h1>
              Rasa yang punya
              <em> cerita.</em>
            </h1>

            <p className="hero-description">
              Merayakan kekayaan cita rasa Indonesia melalui
              hidangan istimewa, bahan pilihan, dan keramahan
              dalam setiap pengalaman.
            </p>

            <div className="hero-actions">
              <a href="#menu" className="primary-button">
                Jelajahi Menu <ArrowUpRight size={17} />
              </a>

              <a href="#story" className="text-button">
                Kenali Kami <ArrowRight size={16} />
              </a>
            </div>

            <div className="hero-note">
              <span>✳</span> RASA AUTENTIK · SUASANA HANGAT
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1400"
              alt="Hidangan pilihan Rasa Nusa"
              fetchPriority="high"
            />

            <div className="hero-image-caption">
              <span>01 — SIGNATURE EXPERIENCE</span>
              <span>RASA NUSA</span>
            </div>
          </div>
        </section>

        <section className="story section" id="story">
          <div className="story-heading">
            <p className="eyebrow">CERITA KAMI</p>
            <h2>
              Lebih dari sekadar
              <em> hidangan.</em>
            </h2>
          </div>

          <div className="story-copy">
            <p>
              Kami percaya makanan bukan hanya tentang rasa.
              Ia adalah cerita tentang tradisi, kebersamaan,
              dan kenangan yang tercipta di setiap meja.
            </p>

            <a href="#contact" className="text-button">
              Kenali pengalaman kami <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <section className="menu-section section" id="menu">
          <div className="section-heading">
            <div>
              <p className="eyebrow">DARI DAPUR KAMI</p>
              <h2>Menu pilihan<em> kami.</em></h2>
            </div>

            <p>Temukan hidangan favorit untuk setiap momen.</p>
          </div>

          <div className="menu-filters">
            {[
              ["semua", "Semua"],
              ["utama", "Hidangan Utama"],
              ["minuman", "Minuman"],
              ["penutup", "Hidangan Penutup"],
            ].map(([value, label]) => (
              <button
                key={value}
                className={category === value ? "filter active" : "filter"}
                onClick={() => setCategory(value)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {visibleDishes.map((dish) => (
              <article className="menu-card" key={dish.name}>
                <div className="menu-image">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                  />

                  <button
                    className="dish-order"
                    onClick={() => orderDish(dish)}
                    aria-label={`Pesan ${dish.name} melalui WhatsApp`}
                  >
                    <ArrowUpRight />
                  </button>
                </div>

                <div className="menu-info">
                  <p className="eyebrow">{dish.category}</p>
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>

                  <div className="menu-price">
                    <strong>{formatPrice(dish.price)}</strong>

                    <button onClick={() => orderDish(dish)}>
                      Pesan <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery-section section" id="gallery">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SUASANA RASA NUSA</p>
              <h2>Setiap momen <em>berarti.</em></h2>
            </div>
          </div>

          <div className="gallery-grid">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000"
              alt="Suasana restoran"
              loading="lazy"
            />

            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800"
              alt="Suasana meja makan"
              loading="lazy"
            />

            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
              alt="Interior restoran"
              loading="lazy"
            />
          </div>
        </section>

        <section className="reservation-section section" id="reservation">
          <div className="reservation-copy">
            <p className="eyebrow">MOMEN SPESIAL DIMULAI DI SINI</p>

            <h2>
              Siapkan meja
              <em> untuk Anda.</em>
            </h2>

            <p>
              Rencanakan kunjungan Anda bersama kami.
              Isi formulir dan lanjutkan konfirmasi melalui WhatsApp.
            </p>

            <div className="reservation-detail">
              <span>
                <Clock3 size={17} /> Setiap hari · 10.00–22.00
              </span>

              <span>
                <Users size={17} /> Untuk keluarga dan teman
              </span>
            </div>
          </div>

          <form className="reservation-form" onSubmit={sendReservation}>
            <h3>Reservasi meja</h3>

            <label>
              Nama lengkap
              <input
                name="name"
                value={reservation.name}
                onChange={updateReservation}
                placeholder="Nama Anda"
                required
              />
            </label>

            <label>
              Nomor WhatsApp
              <input
                name="phone"
                type="tel"
                value={reservation.phone}
                onChange={updateReservation}
                placeholder="08xxxxxxxxxx"
                required
              />
            </label>

            <div className="form-row">
              <label>
                Tanggal
                <input
                  name="date"
                  type="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={reservation.date}
                  onChange={updateReservation}
                  required
                />
              </label>

              <label>
                Waktu
                <input
                  name="time"
                  type="time"
                  value={reservation.time}
                  onChange={updateReservation}
                  required
                />
              </label>
            </div>

            <label>
              Jumlah tamu
              <select
                name="guests"
                value={reservation.guests}
                onChange={updateReservation}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                  <option key={number} value={number}>
                    {number} orang
                  </option>
                ))}

                <option value="Lebih dari 8">Lebih dari 8 orang</option>
              </select>
            </label>

            <label>
              Catatan tambahan (opsional)
              <textarea
                name="notes"
                value={reservation.notes}
                onChange={updateReservation}
                placeholder="Permintaan khusus Anda..."
                rows="3"
              />
            </label>

            <button type="submit" className="primary-button form-submit">
              Lanjutkan ke WhatsApp <ArrowUpRight size={17} />
            </button>

            <p className="form-note">
              Reservasi baru dikonfirmasi setelah pihak restoran membalas.
            </p>
          </form>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">KAMI MENANTIKAN KUNJUNGAN ANDA</p>

          <h2>
            Mari bertemu
            <em> di Rasa Nusa.</em>
          </h2>

          <p>
            Kunjungi kami dan nikmati pengalaman kuliner
            yang hangat bersama orang-orang tersayang.
          </p>

          <div className="contact-details">
            <span>
              <MapPin size={17} /> Alamat restoran, Indonesia
            </span>

            <span>
              <Clock3 size={17} /> Setiap hari, 10.00–22.00
            </span>

            <span>
              <Phone size={17} /> Informasi dan reservasi
            </span>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            Hubungi Kami <ArrowUpRight size={17} />
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">
          RASA<span>NUSA</span><i>.</i>
        </a>

        <p>© 2026 RASA NUSA. Demo website.</p>

        <div className="footer-links">
          <a href="#story">Tentang</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Kontak</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
