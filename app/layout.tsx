import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
} from "next/font/google";
import {
  Space_Mono,
  JetBrains_Mono,
  Playfair_Display,
  Source_Serif_4,
  Orbitron,
  Share_Tech_Mono,
  Caveat,
  Nunito,
  Poiret_One,
  Raleway,
  Fredoka,
  Outfit,
  Zen_Kaku_Gothic_New,
  Noto_Serif_JP,
  Chakra_Petch,
  IBM_Plex_Mono,
  Sora,
  DM_Sans,
  Bebas_Neue,
  Barlow,
  Press_Start_2P,
  VT323,
  Quicksand,
  Inter,
  Old_Standard_TT,
  Crimson_Pro,
  Righteous,
  Poppins,
  Amiri,
  Lato,
  Archivo_Black,
  Work_Sans,
  Exo_2,
  Manrope,
  Special_Elite,
  Libre_Baskerville,
  Bungee_Shade,
  Josefin_Sans,
  Cinzel,
  Inconsolata,
  Cormorant_Garamond,
  Karla,
  Permanent_Marker,
  Comfortaa,
  Bangers,
  Roboto_Condensed,
  MedievalSharp,
  EB_Garamond,
  Silkscreen,
  Fira_Code,
  Patrick_Hand,
  Architects_Daughter,
  Anton,
  Lexend,
  Sacramento,
  Montserrat,
  Gochi_Hand,
  Mulish,
  Pacifico,
  Rubik,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const spaceMono = Space_Mono({ variable: "--font-space-mono", subsets: ["latin"], weight: ["400", "700"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });
const playfairDisplay = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
const sourceSerif4 = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"] });
const orbitron = Orbitron({ variable: "--font-orbitron", subsets: ["latin"] });
const shareTechMono = Share_Tech_Mono({ variable: "--font-share-tech-mono", subsets: ["latin"], weight: "400" });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"] });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
const poiretOne = Poiret_One({ variable: "--font-poiret", subsets: ["latin"], weight: "400" });
const raleway = Raleway({ variable: "--font-raleway", subsets: ["latin"] });
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const zenKaku = Zen_Kaku_Gothic_New({ variable: "--font-zen-kaku", subsets: ["latin"], weight: ["400", "700"] });
const notoSerifJP = Noto_Serif_JP({ variable: "--font-noto-serif-jp", subsets: ["latin"], weight: ["400", "700"] });
const chakraPetch = Chakra_Petch({ variable: "--font-chakra-petch", subsets: ["latin"], weight: ["400", "600", "700"] });
const ibmPlexMono = IBM_Plex_Mono({ variable: "--font-ibm-plex-mono", subsets: ["latin"], weight: ["400", "500", "600"] });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const bebasNeue = Bebas_Neue({ variable: "--font-bebas-neue", subsets: ["latin"], weight: "400" });
const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const pressStart2P = Press_Start_2P({ variable: "--font-press-start", subsets: ["latin"], weight: "400" });
const vt323 = VT323({ variable: "--font-vt323", subsets: ["latin"], weight: "400" });
const quicksand = Quicksand({ variable: "--font-quicksand", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const oldStandardTT = Old_Standard_TT({ variable: "--font-old-standard", subsets: ["latin"], weight: ["400", "700"] });
const crimsonPro = Crimson_Pro({ variable: "--font-crimson-pro", subsets: ["latin"] });
const righteous = Righteous({ variable: "--font-righteous", subsets: ["latin"], weight: "400" });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const amiri = Amiri({ variable: "--font-amiri", subsets: ["latin"], weight: ["400", "700"] });
const lato = Lato({ variable: "--font-lato", subsets: ["latin"], weight: ["400", "700"] });
const archivoBlack = Archivo_Black({ variable: "--font-archivo-black", subsets: ["latin"], weight: "400" });
const workSans = Work_Sans({ variable: "--font-work-sans", subsets: ["latin"] });
const exo2 = Exo_2({ variable: "--font-exo-2", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const specialElite = Special_Elite({ variable: "--font-special-elite", subsets: ["latin"], weight: "400" });
const libreBaskerville = Libre_Baskerville({ variable: "--font-libre-baskerville", subsets: ["latin"], weight: ["400", "700"] });
const bungeeShade = Bungee_Shade({ variable: "--font-bungee-shade", subsets: ["latin"], weight: "400" });
const josefinSans = Josefin_Sans({ variable: "--font-josefin-sans", subsets: ["latin"] });
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"] });
const inconsolata = Inconsolata({ variable: "--font-inconsolata", subsets: ["latin"] });
const cormorantGaramond = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "600", "700"] });
const karla = Karla({ variable: "--font-karla", subsets: ["latin"] });
const permanentMarker = Permanent_Marker({ variable: "--font-permanent-marker", subsets: ["latin"], weight: "400" });
const comfortaa = Comfortaa({ variable: "--font-comfortaa", subsets: ["latin"] });
const bangers = Bangers({ variable: "--font-bangers", subsets: ["latin"], weight: "400" });
const robotoCondensed = Roboto_Condensed({ variable: "--font-roboto-condensed", subsets: ["latin"] });
const medievalSharp = MedievalSharp({ variable: "--font-medieval-sharp", subsets: ["latin"], weight: "400" });
const ebGaramond = EB_Garamond({ variable: "--font-eb-garamond", subsets: ["latin"] });
const silkscreen = Silkscreen({ variable: "--font-silkscreen", subsets: ["latin"], weight: ["400", "700"] });
const firaCode = Fira_Code({ variable: "--font-fira-code", subsets: ["latin"] });
const patrickHand = Patrick_Hand({ variable: "--font-patrick-hand", subsets: ["latin"], weight: "400" });
const architectsDaughter = Architects_Daughter({ variable: "--font-architects-daughter", subsets: ["latin"], weight: "400" });
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const lexend = Lexend({ variable: "--font-lexend", subsets: ["latin"] });
const sacramento = Sacramento({ variable: "--font-sacramento", subsets: ["latin"], weight: "400" });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const gochiHand = Gochi_Hand({ variable: "--font-gochi-hand", subsets: ["latin"], weight: "400" });
const mulish = Mulish({ variable: "--font-mulish", subsets: ["latin"] });
const pacifico = Pacifico({ variable: "--font-pacifico", subsets: ["latin"], weight: "400" });
const rubik = Rubik({ variable: "--font-rubik", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Methkal — AI Engineer & Consultant",
  description: "Software engineer, AI consultant, newsletter author, and builder of AI projects.",
};

const fontVars = [
  geistSans, geistMono,
  spaceMono, jetbrainsMono,
  playfairDisplay, sourceSerif4,
  orbitron, shareTechMono,
  caveat, nunito,
  poiretOne, raleway,
  fredoka, outfit,
  zenKaku, notoSerifJP,
  chakraPetch, ibmPlexMono,
  sora, dmSans,
  bebasNeue, barlow,
  pressStart2P, vt323,
  quicksand, inter,
  oldStandardTT, crimsonPro,
  righteous, poppins,
  amiri, lato,
  archivoBlack, workSans,
  exo2, manrope,
  specialElite, libreBaskerville,
  bungeeShade, josefinSans,
  cinzel, inconsolata,
  cormorantGaramond, karla,
  permanentMarker, comfortaa,
  bangers, robotoCondensed,
  medievalSharp, ebGaramond,
  silkscreen, firaCode,
  patrickHand, architectsDaughter,
  anton, lexend,
  sacramento, montserrat,
  gochiHand, mulish,
  pacifico, rubik,
].map(f => f.variable).join(" ");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fontVars} antialiased`}>
        {children}
      </body>
    </html>
  );
}
