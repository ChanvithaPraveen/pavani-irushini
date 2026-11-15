import Image from "next/image";
import poster from "../public/pawani-super-league.jpeg";
import scoreboardImg from "../public/super-league-scoreboard.jpeg";
import voteGuide from "../public/how-to-vote.jpeg";
import ShareActions from "./ShareActions";

const ANDROID_URL = "https://hiru.lk/0gPGaM";
const IOS_URL = "https://hiru.lk/3vaMCF";

// Super League Round score board, after Battle 3 (official Hiru Star graphic).
// Battles 4–6 not yet sung, so only Battles 1–3 and Bonus are shown.
const SCOREBOARD = [
  { name: "චානක එම්. දයාරත්න", b1: 84, b2: 89, b3: 87, bonus: 15, total: 275 },
  { name: "පවනි ඉරුෂිනි", b1: 78, b2: 85, b3: 86, bonus: 10, total: 259, me: true },
  { name: "කවිඳු යෙෂාන්", b1: 80, b2: 80, b3: 87, bonus: 5, total: 252 },
  { name: "රවී ඩිලන්", b1: 69, b2: 63, b3: 63, bonus: 0, total: 195 },
  { name: "රුවන් චාමර", b1: 90, b2: 89, b3: 0, bonus: 10, total: 189 },
  { name: "අයේෂා මධුෂානි", b1: 80, b2: 80, b3: 0, bonus: 0, total: 160 },
  { name: "තිශාන් සේමාල්", b1: 83, b2: 0, b3: 0, bonus: 5, total: 88 },
  { name: "ඉන්දික රුවන්", b1: 83, b2: 0, b3: 0, bonus: 0, total: 83 },
];

const pad = (n) => String(n).padStart(2, "0");

function DownloadIcon() {
  return (
    <svg
      className="btn-icon"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M4 20h16" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="page">
      <div className="poster">
        <Image
          src={poster}
          alt="පවනි ඉරුෂිනි – Hiru Star Season 5 SUPER LEAGUE ROUND, නොවැම්බර් 14, 22, 28 සහ 29"
          priority
          placeholder="blur"
          sizes="(max-width: 720px) 100vw, 720px"
        />
      </div>

      <section className="card">
        <h1 className="headline">🏆 SUPER LEAGUE ROUND 🏆</h1>
        <p className="subhead">🌟 Hiru Star Season 5 🌟</p>

        <p className="body-text">
          ඔබේ ආදරය නිසා මම Super League වටය දක්වා ආවා. ❤️ මේ වටයේ ඉදිරි
          තරග දවස් මෙන්න.
        </p>

        <ul className="facts">
          <li>📅 නොවැම්බර් 14, 22, 28 සහ 29</li>
          <li>📺 රාත්‍රී 7.30 ට Hiru TV – LIVE</li>
        </ul>

        <p className="body-text">
          ඔබේ වටිනා මනාපය මට දෙන්න පුළුවන් Hiru Star App එකෙන්. 💚
        </p>
      </section>

      <section className="card" id="scoreboard">
        <h2 className="section-title">📊 Score Board – ඉහළම තරගකරුවන් අතර</h2>

        <p className="body-text">
          ඔබේ සහය නිසා Battle 3 අවසානයේ ලකුණු 259ක් එක්ක මම දෙවැනි තැනේ
          ඉන්නවා. 🥈 ඉදිරි Battles වලදීත් ඔබේ සහය මට ඕනේ. 🙏
        </p>

        <div className="table-wrap">
          <table className="scoreboard">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col" className="sb-name">තරගකරු</th>
                <th scope="col">B1</th>
                <th scope="col">B2</th>
                <th scope="col">B3</th>
                <th scope="col">Bonus</th>
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              {SCOREBOARD.map((row, i) => (
                <tr key={row.name} className={row.me ? "sb-me" : undefined}>
                  <td>{i + 1}</td>
                  <td className="sb-name">
                    {row.name}
                    {row.me && " ⭐"}
                  </td>
                  <td>{pad(row.b1)}</td>
                  <td>{pad(row.b2)}</td>
                  <td>{pad(row.b3)}</td>
                  <td className="sb-bonus">{pad(row.bonus)}</td>
                  <td className="sb-total">{pad(row.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <figure className="media">
          <Image
            className="guide-img"
            src={scoreboardImg}
            alt="Hiru Star Super League Round Score Board – Battle 3 අවසානයේ"
            placeholder="blur"
            sizes="(max-width: 720px) 100vw, 720px"
          />
          <figcaption className="media-caption">
            Hiru Star නිල Score Board එක
          </figcaption>
        </figure>
      </section>

      <section className="card" id="download">
        <h2 className="section-title">📲 පියවර 1 – App එක Download කරගන්න</h2>

        <p className="body-text">
          ඔබේ දුරකථනයට ගැලපෙන බොත්තම එබුවාම කෙලින්ම App එක ලැබෙනවා.
          Download කරලා ලියාපදිංචියත් වෙලා තියන්න.
        </p>

        <div className="links">
          <a
            className="btn btn-blink"
            href={ANDROID_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <DownloadIcon />
            <span>Android – Download කරගන්න</span>
          </a>
          <a
            className="btn btn-blink"
            href={IOS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <DownloadIcon />
            <span>iOS – Download කරගන්න</span>
          </a>
        </div>

        <p className="note">
          තරගය පටන් ගන්න වෙලාවේ හැමෝම එකවර App එකට එන නිසා අන්තර්ජාල වේගය අඩු
          වෙන්න පුළුවන්. ඒ නිසා අන්තිම මොහොත දක්වා නොසිට, පුළුවන් වෙලාවක දැන්ම
          Download කරගත්තොත් හොඳයි.
        </p>

        <figure className="media">
          <video
            className="video"
            src="/how-to-download.mp4"
            controls
            playsInline
            preload="metadata"
            poster="/pawani-super-league.jpeg"
          />
          <figcaption className="media-caption">
            🎬 Download කරගන්නේ කොහොමද කියලා මේ පොඩි වීඩියෝ එකෙන් බලන්න
          </figcaption>
        </figure>
      </section>

      <section className="card" id="vote">
        <h2 className="section-title">💚 පියවර 2 – මනාපය දෙන්නේ කොහොමද?</h2>

        <figure className="media media-flush">
          <Image
            className="guide-img"
            src={voteGuide}
            alt="Hiru Star App එක Download කර පවනි සඳහා Vote කරන ආකාරය පිළිබඳ උපදෙස්"
            placeholder="blur"
            sizes="(max-width: 720px) 100vw, 720px"
          />
        </figure>
      </section>

      <section className="card">
        <p className="body-text">
          මෙතෙක් ඔබ දුන්න ආදරයට, ආශිර්වාදයට හදවතින්ම ස්තූතියි.
        </p>
        <p className="body-text">
          Super League වටයේදීත් ඔබේ මනාපය මට ලැබෙයි කියලා ඉතාම නිහතමානීව
          බලාපොරොත්තු වෙනවා. එකතු වෙමු! ❤️
        </p>
        <p className="sign-off">- පවනි ඉරුෂිනි</p>
      </section>

      <section className="qr">
        <h2 className="section-title">📷 මේ පිටුව යාළුවන්ටත් Share කරන්න</h2>
        <ShareActions />
      </section>

      <p className="tags">#PawaniIrushini #HiruStarSeason05 #HiruStar #SuperLeague</p>
    </main>
  );
}
