import Link from "next/link";

const baptismalVows = [
  "Do you accept all the Bible as the inspired word of God, and do you take it as your only rule of faith? Is it your purpose to ever walk according to its teachings? 2 Tim. 3:16, 17; Acts 20:32.",
  "Have you received the Lord Jesus Christ as your personal Saviour for salvation from sin, for a real change of heart, and will you permit Him by the Holy Spirit to live in you daily? John 1:12, 13; Gal. 2:20.",
  "Have you repented of, and confessed all known sin to God, and do you believe that He, for Christ's sake has forgiven you, and as far as possible have you tried to make matters right with your fellow men? 1 John 1:9; Matt. 5:23-26; Eze. 33:15.",
  "Is it your purpose, by the grace of God, to live a true Christian life, by surrendering all—soul, body, spirit—to God, to do His will in all things and keep the commandments of God? Rom. 12:1; Col. 3:17; Rev. 14:12.",
  "Will you seek to maintain a true spiritual experience by the daily study of God's Word and prayer, and will you endeavour by your consistent life and personal effort to win souls to Christ?",
  "Do you believe and accept the great truths of the Word of God concerning the personal, visible, literal, imminent return of Christ (Acts 1:9-11); immortality only through Christ (2 Tim. 1:10); the unconscious state of the dead (Eccl. 9:5, 6); the destruction of the wicked (Mal. 4:1-3); and the other kindred truths that comprise the special message of Revelation 14:6-12?",
  "Is it your purpose to keep the seventh day of the week from Friday sunset to Saturday sunset as the Lord's holy day according to the fourth commandment? Luke 23:56; Ex. 20:8-11.",
  "Will you practice the Bible plan for the support of God's work by rendering unto Him first the tithe, or one tenth of all your increase (Lev. 27:30; Mal. 3:8-10); and then offerings as you may be able, according to His prospering hand? Deut. 16:17; Luke 6:38.",
  "Is it your purpose to obey the command to eat and drink to the glory of God (1 Cor. 10:31) by abstaining from all intoxicating liquors (Prov. 23:29-32), tobacco in all its forms (1 Cor. 3:16, 17), swine's flesh (Isa. 66:15, 17), narcotics, tea, coffee, and other harmful things?",
  "Are you willing to follow the Bible rule of modesty and simplicity of dress, refraining from the wearing of earrings, necklaces, bracelets, beads, rings, etc., and from any lack of dress that is out of keeping with the Bible rule of modesty? 1 Tim. 2:9, 10; 1 Pet. 3:3, 4; Ex. 33:5, 6; Gen. 35:2-4.",
  "Do you believe in and have you accepted the ordinance of humility (John 13:1-17), and the ordinance of the Lord's Supper? 1 Cor. 11:23-33.",
  "Is it your purpose to come out from the world and be separate in obedience to God's command in 2 Cor. 6:17, by refraining from following the sinful practices of the world, such as dancing, card-playing, theatre-going, novel reading, etc., and by shunning all questionable worldly amusements? 1 John 2:15; James 1:27; 4:4.",
  "Will you seek to build up the interests of the church by giving the Sabbath School your hearty and practical support and attending, as far as possible, all services of the church? And will you endeavour by God's help to do your part in the work of the church? Luke 4:16; Rom. 12:4-8.",
  "Do you recognise that the remnant church has the Spirit of Prophecy, and that this has been manifested to this church through the writings of Ellen G. White? Rev. 12:17; 19:10.",
  "Do you believe in baptism by immersion only, and are you ready to follow your Lord and Master in this sacred rite? Matt. 28:18-20; Col. 2:12; Rom. 6:3-5.",
];

export default function BaptismalVowsPage() {
  return (
    <main className="min-h-screen bg-[#06182b] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06182b]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/serve" className="leading-none">
            <span className="text-3xl font-black tracking-tight text-[#a5ff00]">SERVE*</span>
            <span className="ml-1 block text-sm font-bold text-white">*if saved</span>
          </Link>
          <Link href="/serve" className="rounded-full border border-white/20 px-5 py-2 text-sm font-bold hover:border-[#a5ff00] hover:text-[#a5ff00]">
            Home
          </Link>
        </div>
      </header>

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,#06182b_10%,rgba(6,24,43,.94)_55%,rgba(6,24,43,.65)),url('/images/serve/bible.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-[#06182b]" />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="mb-6 inline-flex rounded-full border border-[#a5ff00]/40 bg-[#a5ff00]/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#a5ff00]">
            A sacred commitment
          </p>
          <h1 className="text-5xl font-black tracking-tight sm:text-7xl">Baptismal <span className="text-[#a5ff00]">Vows</span></h1>
          <p className="mt-6 max-w-2xl text-xl font-bold leading-relaxed sm:text-2xl">
            Following your Lord in baptism.
          </p>
          <p className="mt-5 max-w-2xl leading-7 text-white/70">
            These vows express a believer&apos;s commitment to follow Jesus Christ, uphold biblical truth, and live a life of service and holiness in harmony with God&apos;s will.
          </p>
        </div>
      </section>

      <section className="bg-[#0788dc] px-5 py-16 text-[#06182b] sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl bg-[#06182b] p-6 text-white sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[.2em] text-[#a5ff00]">Baptismal covenant</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">I solemnly declare</h2>
            <p className="mt-4 leading-7 text-white/70">
              Consider each commitment prayerfully. These historic vows are presented here as a study resource.
            </p>
          </div>

          <ol className="mt-6 space-y-3">
            {baptismalVows.map((vow, index) => (
              <li key={vow} className="flex min-w-0 gap-4 rounded-2xl bg-white p-5 shadow-sm sm:gap-6 sm:p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#06182b] font-black text-[#a5ff00]">
                  {index + 1}
                </span>
                <p className="min-w-0 break-words leading-7 text-[#06182b]">{vow}</p>
              </li>
            ))}
          </ol>

          <section className="mt-4 rounded-2xl border border-[#06182b]/10 bg-white p-6 sm:p-8" aria-labelledby="personal-purpose">
            <p className="text-sm font-black uppercase tracking-[.18em] text-[#0788dc]">My purpose</p>
            <h2 id="personal-purpose" className="mt-2 text-2xl font-black text-[#06182b]">A life given to God</h2>
            <p className="mt-4 leading-7 text-[#06182b]/80">
              Having given myself fully to God, and desiring to truly serve Him here and to live with Him forever, I hereby declare my acceptance of these principles of truth, and my obedience to them by His grace.
            </p>
          </section>

          <blockquote className="mt-8 rounded-3xl bg-[#06182b] p-7 text-white sm:p-10">
            <p className="text-xl font-semibold leading-8 sm:text-2xl">
              “Therefore we are buried with him by baptism into death: that like as Christ was raised up from the dead by the glory of the Father, even so we also should walk in newness of life.”
            </p>
            <cite className="mt-4 block font-bold not-italic text-[#a5ff00]">Romans 6:4</cite>
          </blockquote>

          <p className="mt-6 text-center text-sm text-white/80">
            Based on the historic Seventh-day Adventist Church Manual.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/serve/seven-pillars" className="rounded-full bg-[#a5ff00] px-6 py-3 font-extrabold text-[#06182b] transition hover:bg-[#baff36]">
              Explore the Seven Pillars
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
