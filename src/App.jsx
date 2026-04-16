import { useEffect, useMemo, useState } from "react";
import "./App.css";

const SITE_PASSWORD = "1/1/2025";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

export default function App() {
  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showLoader, setShowLoader] = useState(true);
  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const content = useMemo(
    () => ({
      heroName: "سما",
      heroSub: "أجمل حاجة حصلتلي ❤️",
      heroText:
        "أنا عارف إني زعلتك، وعارف إن اللي بينا يستحق مني مجهود أكبر من ألف كلمة. عشان كده عملت المكان ده مخصوص ليكي، يمكن أقدر أوصل لك قد إيه انتي غالية عندي، وقد إيه زعلك صعب عليا.",
      meetTitle: "أول يوم عرفنا بعض ❤️",
      meetDate: "2024-12-20",
      loveDateTitle: "يوم ما اعترفنا بحبنا ❤️",
      loveDate: "2025-01-01",
      timerTitle: "من يوم ما حبينا بعض ❤️",
      timerText:
        "من أول يوم في 2025، وانتي بقيتي أقرب حد لقلبي، ومهما حصل بينا برضه مكانك ثابت جوايا.",
      longMessage:
        "سما… أنا مش داخل أقول كلام محفوظ، أنا داخل أقولك من قلبي إني آسف. آسف على أي حاجة زعلتك، وآسف على أي لحظة حسيتِ فيها إني قصّرت أو ما فهمتش زعلك. الحقيقة إن وجودك في حياتي فرق معايا جدًا، واللي بينا مش سهل عندي أبدًا. انتي شخص مهم، قريب، وغالي، وأنا فعلًا نفسي أصلّح اللي اتكسر بينا بهدوء وصدق. لو في حاجة أقدر أعملها عشان تهدي وتسامحيني، فأنا مستعد، لأن اللي يهمني بجد هو إنك تكوني بخير وإننا نرجع أحسن من الأول.",
      cuteText:
        "انتي غالية عليا بشكل أكبر من أي كلام ممكن يتكتب 💖",
      footerText:
        "وفي الآخر… كل اللي حابب أقوله إنك شخص عزيز جدًا على قلبي، ونفسي تصالحيني يا سما ❤️",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "أول يوم",
        image: "/1.jpg",
        date: "2024-12-20",
        text: "اليوم ده كان بداية حكاية جميلة، ومنه بدأ كل شيء يتغير للأحلى.",
      },
      {
        id: 2,
        title: "قربك",
        image: "/2.jpg",
        date: "ذكريات",
        text: "قربك كان دايمًا راحة، ووجودك كان له معنى مختلف في قلبي.",
      },
      {
        id: 3,
        title: "يوم الاعتراف",
        image: "/3.jpg",
        date: "2025-01-01",
        text: "اليوم اللي اتقال فيه الكلام الحقيقي، واليوم اللي بقى له مكان خاص جدًا جوايا.",
      },
      {
        id: 4,
        title: "مكانك",
        image: "/4.jpg",
        date: "حقيقة",
        text: "مهما حصل، مكانك عندي كبير، ومش سهل أبدًا يتغير.",
      },
      {
        id: 5,
        title: "أنا آسف",
        image: "/5.jpg",
        date: "رسالة صلح",
        text: "أنا آسف على الزعل كله، وآسف لو قصّرت في حق قلبك.",
      },
      {
        id: 6,
        title: "نفسي نرجع",
        image: "/6.jpg",
        date: "من قلبي",
        text: "نفسي نرجع نتكلم براحة، ونرجع أحسن وأهدى وأجمل من الأول.",
      },
      {
        id: 7,
        title: "سما",
        image: "/7.jpg",
        date: "❤️",
        text: "المكان ده كله معمول عشانك، وعشان أقولك إنك لسه غالية عليا جدًا.",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "أول يوم عرفنا بعض",
        date: "2024-12-20",
        text: "البداية اللي خلت لكل حاجة بعد كده معنى مختلف.",
      },
      {
        title: "اعترفنا بحبنا",
        date: "2025-01-01",
        text: "اليوم اللي بقى من أهم الأيام في قلبي.",
      },
      {
        title: "أيامنا سوا",
        date: "بعدها",
        text: "أيام فيها تفاصيل كتير جميلة، ولسه نفسي اللي جاي يكون أحلى.",
      },
      {
        title: "رسالة صلح",
        date: "النهارده",
        text: "محاولة صادقة مني عشان أرجّع رضاكي وابتسامتك.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "الاسم", value: "سما" },
      { title: "أول معرفة", value: "20/12/2024" },
      { title: "يوم الحب", value: "1/1/2025" },
      { title: "مكانها", value: "القلب" },
    ],
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date("2025-01-01T00:00:00");

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playAudio();
  }, [isUnlocked]);

  const handleUnlock = async (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");

      setTimeout(async () => {
        const audio = document.getElementById("loveAudio");
        if (!audio) return;
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }, 250);
    } else {
      setError("الباسورد غلط");
    }
  };

  const toggleMusic = async () => {
    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-hearts">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>
        <div className="loader-circle"></div>
        <h1>جارِ تجهيز رسالة مخصوص لسما 💖</h1>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <audio id="loveAudio" loop preload="auto">
          <source src="/love.mp3" type="audio/mpeg" />
        </audio>

        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt="سما" />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">💖 رسالة خاصة</div>

          <h1>اكتبي كلمة السر يا سما</h1>

          <p className="password-subtext">
            فيه كلام كتير جوا المكان ده… كله مكتوب مخصوص ليكي ❤️
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">افتحي الرسالة ❤️</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio id="loveAudio" loop preload="auto">
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
      </div>

      <main className="container">
        <section className="hero-banner glass">
          <div className="hero-banner-text">
            <span className="small-badge">✨ سما ✨</span>
            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>
            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("counterSection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                انزلي تحت
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt="سما" />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم</span>
          </div>
          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة</span>
          </div>
          <div className="stat-card glass">
            <strong>{counter.minutes}</strong>
            <span>دقيقة</span>
          </div>
          <div className="stat-card glass">
            <strong>{counter.seconds}</strong>
            <span>ثانية</span>
          </div>
        </section>

        <section className="cute-facts-grid">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt="سما" />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass" id="counterSection">
          <span className="small-badge">⏳ عداد حبنا</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-mini-bar giant-music-bar">
            <div className="music-mini-left">
              <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
              <div>
                <strong>أغنيتنا</strong>
                <small>هتشتغل لو المتصفح سمح</small>
              </div>
            </div>

            <button className="mini-play-btn" onClick={toggleMusic}>
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">💌 رسالة صلح</span>
          <h2>الكلام ده من قلبي</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="love-columns">
          <div className="love-column-card glass">
            <h3>اللي نفسي أوصله</h3>
            <ul>
              <li>إني آسف بجد</li>
              <li>إني مقدّر زعلك</li>
              <li>وإني نفسي نرجع كويسين</li>
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>الحقيقة</h3>
            <ul>
              <li>مكانك كبير عندي</li>
              <li>وجودك مهم جدًا</li>
              <li>وزعلك مش سهل عليا</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass">
          <div className="section-head">
            <h3>Timeline الحكاية</h3>
            <p>أهم اللحظات اللي بينا</p>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass">
          <div className="section-head slider-head">
            <div>
              <h3>صور وكلام ليكي</h3>
              <p>كل كارت فيه جزء من إحساسي ناحيتك</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card slider-card"
                onClick={() => setSelectedCard(card)}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="big-quotes-section glass">
          <div className="quote-box">
            “أنا آسف على أي لحظة زعلتك فيها.”
          </div>
          <div className="quote-box">
            “مكانك عندي كبير مهما حصل.”
          </div>
          <div className="quote-box">
            “نفسي نرجع أهدى وأقرب وأحسن من الأول.”
          </div>
        </section>

        <section className="gallery-grid-section glass">
          <div className="section-head">
            <h3>جاليري خاص</h3>
            <p>صور ومعاها كلام بسيط ومرتب</p>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => setSelectedCard(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="extra-love-section glass">
          <div className="extra-love-card glass">
            <h3>رسالة صادقة</h3>
            <p>أنا مش بكتب لمجرد الكلام، أنا بحاول أصلّح بصدق.</p>
          </div>
          <div className="extra-love-card glass">
            <h3>مكانك محفوظ</h3>
            <p>في قلبي وفي تفكيري وفي كل حاجة بيني وبينك.</p>
          </div>
          <div className="extra-love-card glass">
            <h3>أمنيتي</h3>
            <p>إنك تهدي، وتسامحيني، ونرجع أحسن من الأول.</p>
          </div>
        </section>

        <section className="final-cute-section glass">
          <h2>وفي الآخر…</h2>
          <p>{content.footerText}</p>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={() => setSelectedCard(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCard(null)}>
              ×
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">💌 ذكرى مختارة</span>
              <small>{selectedCard.date || "ذكرى جميلة"}</small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}