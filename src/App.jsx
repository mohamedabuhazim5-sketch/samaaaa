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
        "أنا عارف إني زعلتك، وعارف إن الزعل اللي جواكي مش قليل… بس والله ما كان قصدي أبدًا أكون سبب في دمعة أو وجع عندك. أنا عملت المكان ده كله عشان أقولك إنك أغلى وأجمل واحدة قابلتها في حياتي، وإن قلبي لسه متعلق بيكي ومش مستحمل زعلك.",
      meetTitle: "أول يوم عرفنا بعض ❤️",
      meetDate: "2024-12-20",
      timerTitle: "من يوم ما اعترفنا بحبنا ❤️",
      timerText:
        "من يوم 1/1/2025 وأنا حاسس إن قلبي اختارك انتي وبس، ومهما حصل بينا برضه انتي المكان الأحنّ والأقرب لقلبي.",
      longMessage:
        "سما… أنا مش داخل أكتب كلام وخلاص، أنا داخل أقولك من قلبي إني آسف. آسف على أي كلمة زعلتك، على أي تصرف خلاكي تحسي إني مش مقدّر زعلك، وعلى أي لحظة حسيتِ فيها إنك لوحدك. الحقيقة إنك مش مجرد حد بحبه… انتي حد بقى جزء من روحي وتفكيري ويومي. انتي أجمل واحدة قابلتها، وأحن قلب عرفته، وأكتر حد نفسي أرجع له ابتسامته ورضاه. أنا عارف إن الصلح مش كلمة تتقال وبس، بس أنا بحاول أوصل لك قد إيه وجودك مهم عندي وقد إيه أنا فعلًا مش عايز أفضل مزعلك. نفسي ترجعي تضحكي، ونرجع نتكلم براحة، ويرجع اللي بينا أحلى من الأول، لأنك ببساطة مش شخص عادي في حياتي… انتي حياة كاملة بالنسبالي.",
      cuteText:
        "انتي أجمل واحدة قابلتها، وأحنّ قلب عرفته، وأصدق إحساس دخل حياتي 💖",
      footerText:
        "وفي الآخر… أنا عامل كل ده عشان أقولك إني بحبك، وآسف، ونفسي تصالحيني يا سما… لأن زعلك صعب عليا قوي ❤️",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "أول بداية",
        image: "/1.jpg",
        date: "2024-12-20",
        text: "اليوم اللي عرفتك فيه كان بداية حاجة جميلة جدًا في قلبي.",
      },
      {
        id: 2,
        title: "أجمل واحدة قابلتها",
        image: "/2.jpg",
        date: "من قلبي",
        text: "مهما شفت ومهما قابلت… انتي فعلًا أجمل واحدة قابلتها في حياتي كلها.",
      },
      {
        id: 3,
        title: "يوم الاعتراف",
        image: "/3.jpg",
        date: "2025-01-01",
        text: "اليوم اللي اعترفنا فيه بحبنا كان من أجمل الأيام اللي عمري ما هقدر أنساها.",
      },
      {
        id: 4,
        title: "وجودك أمان",
        image: "/4.jpg",
        date: "إحساس حقيقي",
        text: "وجودك في حياتي مطمّني، وقربك دايمًا هو الأمان اللي بدور عليه.",
      },
      {
        id: 5,
        title: "أنا آسف",
        image: "/5.jpg",
        date: "رسالة صلح",
        text: "أنا آسف على أي حاجة زعلتك مني، والله ما أحب أشوفك زعلانة أبدًا.",
      },
      {
        id: 6,
        title: "قلبي اختارك",
        image: "/6.jpg",
        date: "صدق",
        text: "قلبي اختارك انتي، ومهما يحصل برضه هو شايفك أجمل وأغلى حد.",
      },
      {
        id: 7,
        title: "نفسي تصالحيني",
        image: "/7.jpg",
        date: "سما",
        text: "كل اللي أتمناه دلوقتي إنك تهدي وتسامحيني ونرجع أحلى من الأول ❤️",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "أول يوم عرفنا بعض",
        date: "2024-12-20",
        text: "اليوم اللي بدأت فيه حكاية جميلة ومميزة جدًا.",
      },
      {
        title: "اعترفنا بحبنا",
        date: "2025-01-01",
        text: "اليوم اللي قلبي فرح فيه أكتر لما بقينا لبعض بجد.",
      },
      {
        title: "بينا لحظات كتير حلوة",
        date: "بعدها",
        text: "كل يوم معاكي كان بيأكدلي إنك أجمل نصيب.",
      },
      {
        title: "رسالة صلح",
        date: "دلوقتي",
        text: "أنا هنا عشان أقولك آسف… ونفسي تصالحيني.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "الاسم اللي جوا قلبي", value: "سما" },
      { title: "أول معرفة", value: "20/12/2024" },
      { title: "يوم حبنا", value: "1/1/2025" },
      { title: "مكانها", value: "قلبي" },
    ],
    []
  );

  const reasons = useMemo(
    () => ["ضحكتك", "قلبك", "طيبتك", "حنانك", "براءتك", "وجودك"],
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
      setError("الباسورد غلط يا حبيبتي");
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
        <h1>جارِ تجهيز رسالة صلح مخصوص لسما 💖</h1>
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
          <div className="cute-badge">💖 رسالة ليكي وبس</div>

          <h1>اكتبي كلمة السر يا سما</h1>

          <p className="password-subtext">
            المكان ده معمول مخصوص عشانك… ومستخبي جواه كلام من قلبي ليكي ❤️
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
          <h2>من قلبي ليكي يا سما</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="love-columns">
          <div className="love-column-card glass">
            <h3>الحقيقة اللي جوايا</h3>
            <ul>
              <li>انتي أجمل واحدة قابلتها</li>
              <li>زعلك بيوجعني جدًا</li>
              <li>نفسي أشوفك راضية ومبسوطة</li>
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>اللي نفسي أقوله</h3>
            <ul>
              <li>أنا آسف بجد</li>
              <li>بحبك أكتر من الكلام</li>
              <li>نفسي تصالحيني ونبدأ من جديد</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass">
          <div className="section-head">
            <h3>Timeline الحكاية</h3>
            <p>رحلتنا من أول يوم لحد رسالة الصلح دي</p>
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
              <h3>ذكريات وكلام ليكي</h3>
              <p>كل صورة شايلة كلمة من قلبي عشانك</p>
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
            “أنا آسف على أي حاجة زعلتك… والله ما أحب أشوفك زعلانة مني.”
          </div>
          <div className="quote-box">
            “انتي أجمل واحدة قابلتها… ووجودك أحلى حاجة حصلتلي.”
          </div>
          <div className="quote-box">
            “نفسي تصالحيني ونرجع أحسن وأهدى وأحلى من الأول.”
          </div>
        </section>

        <section className="gallery-grid-section glass">
          <div className="section-head">
            <h3>جاليري حب واعتذار</h3>
            <p>صور وكلام مخصوص ليكي يا سما</p>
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
            <h3>أجمل واحدة</h3>
            <p>لأنك فعلًا أجمل واحدة قابلتها في حياتي كلها.</p>
          </div>
          <div className="extra-love-card glass">
            <h3>زعلك صعب</h3>
            <p>لأن زعلك من أصعب الحاجات اللي ممكن أحس بيها.</p>
          </div>
          <div className="extra-love-card glass">
            <h3>نفسي في رضاكي</h3>
            <p>كل اللي أتمناه دلوقتي إنك تهدي وتصالحيني.</p>
          </div>
        </section>

        <section className="final-cute-section glass">
          <h2>وفي الآخر…</h2>
          <p>{content.footerText}</p>

          <div className="reasons-list" style={{ marginTop: "20px" }}>
            {reasons.map((reason, index) => (
              <span key={index} className="reason-pill">
                {reason}
              </span>
            ))}
          </div>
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