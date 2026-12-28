import annieEasleyImg from '@/assets/images/pioneers/annie-easley.webp'
import ayannaHowardImg from '@/assets/images/pioneers/ayanna-howard.webp'
import christineDardenImg from '@/assets/images/pioneers/christine-darden.webp'
import dorothyVaughanImg from '@/assets/images/pioneers/dorothy-vaughan.webp'
import gladysWestImg from '@/assets/images/pioneers/gladys-west.webp'
import joyBuolamwiniImg from '@/assets/images/pioneers/joy-buolamwini.webp'
import katherineJohnsonImg from '@/assets/images/pioneers/katherine-johnson.webp'
import kimberlyBryantImg from '@/assets/images/pioneers/kimberly-bryant.webp'
import latanyaSweeneyImg from '@/assets/images/pioneers/latanya-sweeney.webp'
import marianCroakImg from '@/assets/images/pioneers/marian-croak.webp'
import maryJacksonImg from '@/assets/images/pioneers/mary-jackson.webp'
import melbaRoyMoutonImg from '@/assets/images/pioneers/melba-roy-mouton.webp'
import redietAbebeImg from '@/assets/images/pioneers/rediet-abebe.webp'
import timnitGebruImg from '@/assets/images/pioneers/timnit-gebru.webp'
import valerieThomasImg from '@/assets/images/pioneers/valerie-thomas.webp'

export const PIONEERS_QUIZ = [
  {
    id: 'annie-easley',
    name: 'Annie Easley',
    era: '1950s–1980s',
    technology: 'Centaur Rocket & Energy Code',
    question:
      'Which NASA computer scientist wrote software powering the Centaur upper-stage rocket and early battery systems for hybrid vehicles?',
    hint: 'She spent 34 years at NASA Lewis Research Center in Cleveland and helped pioneer Fortran and SOAP code for energy-conversion projects.',
    reinforcement:
      'Annie Easley transitioned from human computer to rocket software developer at NASA, writing code that powered the Centaur launch vehicle and early hybrid-vehicle battery research.',
    image: annieEasleyImg,
    imageAlt: 'Archival NASA portrait of computer scientist Annie Easley',
    credit: 'NASA',
    license: 'Public Domain',
  },
  {
    id: 'dorothy-vaughan',
    name: 'Dorothy Vaughan',
    era: '1940s–1960s',
    technology: 'NASA FORTRAN Computing',
    question:
      'Who taught herself and her West Area Computing team FORTRAN when NASA installed its first IBM mainframes, becoming the agency’s first Black supervisor?',
    hint: 'She led the all-Black West Area Computing Unit at Langley and ensured her mathematicians stayed indispensable in the electronic computing era.',
    reinforcement:
      'Dorothy Vaughan foresaw the shift from hand calculation to electronic computers, mastering FORTRAN and training her team to lead Langley’s Analysis and Computation Division.',
    image: dorothyVaughanImg,
    imageAlt: 'Archival NASA portrait of mathematician Dorothy Vaughan',
    credit: 'NASA',
    license: 'Public Domain',
  },
  {
    id: 'katherine-johnson',
    name: 'Katherine Johnson',
    era: '1960s',
    technology: 'Orbital Flight Trajectories',
    question:
      'Whose orbital calculations did John Glenn insist on having double-checked by hand before trusting NASA’s new IBM 7090 computer for Friendship 7?',
    hint: 'Her celestial navigation and rendezvous calculations also helped bring Apollo 11 and Apollo 13 astronauts safely home.',
    reinforcement:
      'Katherine Johnson verified the digital trajectory calculations for Mercury, Apollo, and the Space Shuttle—bridging hand-verified math with early mission-critical software.',
    image: katherineJohnsonImg,
    imageAlt: '1983 NASA portrait of mathematician Katherine Johnson',
    credit: 'NASA',
    license: 'Public Domain',
  },
  {
    id: 'mary-jackson',
    name: 'Mary Jackson',
    era: '1950s–1980s',
    technology: 'Supersonic Wind-Tunnel Analysis',
    question:
      'Who petitioned a Virginia court to attend night engineering classes and became NASA’s first Black female engineer, analyzing high-speed wind-tunnel flight data?',
    hint: 'She worked inside Langley’s Supersonic Pressure Tunnel and later led programs advancing women and minorities in STEM at NASA.',
    reinforcement:
      'Mary Jackson authored a dozen aerodynamic research reports at NASA Langley and later became Federal Women’s Program Manager to open doors for the next generation of engineers.',
    image: maryJacksonImg,
    imageAlt: '1979 NASA Langley portrait of engineer Mary Jackson',
    credit: 'NASA / Bob Nye',
    license: 'Public Domain',
  },
  {
    id: 'gladys-west',
    name: 'Gladys West',
    era: '1970s–1980s',
    technology: 'GPS Geoid Modeling',
    question:
      'Which mathematician programmed IBM 7030 Stretch supercomputers to model the exact shape of Earth from satellite radar data—laying the mathematical groundwork for GPS?',
    hint: 'She worked for 42 years at the Naval Surface Warfare Center Dahlgren Division in Virginia and was inducted into the Air Force Space and Missile Pioneers Hall of Fame.',
    reinforcement:
      'Gladys West led satellite-altimetry software modeling that defined Earth’s geoid accurately enough to make modern Global Positioning System navigation possible.',
    image: gladysWestImg,
    imageAlt: 'Portrait of mathematician Dr. Gladys West',
    credit: 'U.S. Air Force / Adrian Cadiz',
    license: 'Public Domain',
  },
  {
    id: 'valerie-thomas',
    name: 'Valerie Thomas',
    era: '1970s–1980s',
    technology: 'Landsat Imaging & 3D Optics',
    question:
      'Which NASA scientist managed early Landsat digital satellite image-processing software and patented the 3D Illusion Transmitter using concave mirrors?',
    hint: 'She spent over 30 years at NASA Goddard Space Flight Center and developed real-time computer data systems for satellite imagery.',
    reinforcement:
      'Valerie Thomas built foundational digital image-processing systems for NASA’s Landsat program and patented the Illusion Transmitter, an early precursor to 3D projection technology.',
    image: valerieThomasImg,
    imageAlt:
      'Archival NASA portrait of scientist Valerie Thomas next to chalkboard',
    credit: 'NASA',
    license: 'Public Domain',
  },
  {
    id: 'marian-croak',
    name: 'Marian Croak',
    era: '1990s–Present',
    technology: 'Voice over IP (VoIP)',
    question:
      'Which engineer holds over 200 patents and pioneered the Voice over IP (VoIP) protocols that make internet voice and video calls possible?',
    hint: 'She spent decades leading networking innovation at Bell Labs / AT&T before becoming a Vice President of Engineering at Google.',
    reinforcement:
      'Marian Croak championed moving voice communications from copper phone lines onto internet packets—laying the foundation for modern video conferencing, remote work, and text-to-donate systems.',
    image: marianCroakImg,
    imageAlt: 'Portrait of networking pioneer Dr. Marian Croak speaking',
    credit: 'New America',
    license: 'CC BY 2.0',
  },
  {
    id: 'kimberly-bryant',
    name: 'Kimberly Bryant',
    era: '2010s–Present',
    technology: 'STEM & Coding Education',
    question:
      'Which electrical engineer founded Black Girls CODE in 2011 to introduce young girls of color to programming, robotics, and web development?',
    hint: 'After a career in biotech engineering, she launched the nonprofit in Oakland to close the representation gap in software engineering.',
    reinforcement:
      'Kimberly Bryant built Black Girls CODE into a global movement reaching tens of thousands of students with hands-on software, game design, and robotics workshops.',
    image: kimberlyBryantImg,
    imageAlt: 'Portrait of technologist Kimberly Bryant speaking at SXSW',
    credit: 'Ståle Grut / nrkbeta',
    license: 'CC BY-SA 2.0',
  },
  {
    id: 'joy-buolamwini',
    name: 'Joy Buolamwini',
    era: '2010s–Present',
    technology: 'AI Fairness & Computer Vision Audits',
    question:
      'Which MIT computer scientist uncovered stark racial and gender accuracy gaps in commercial facial-recognition software through the landmark “Gender Shades” study?',
    hint: 'She founded the Algorithmic Justice League after noticing a facial-analysis system failed to detect her face until she wore a white mask.',
    reinforcement:
      'Dr. Joy Buolamwini’s research prompted major tech companies to audit, pause, or overhaul facial-recognition products and sparked worldwide policy debates on algorithmic accountability.',
    image: joyBuolamwiniImg,
    imageAlt: 'Portrait of computer scientist Dr. Joy Buolamwini at Wikimania',
    credit: 'Niccolò Caranti',
    license: 'CC BY-SA 4.0',
  },
  {
    id: 'timnit-gebru',
    name: 'Timnit Gebru',
    era: '2010s–Present',
    technology: 'AI Ethics & Datasheets for Datasets',
    question:
      'Which AI researcher co-authored “Datasheets for Datasets,” co-founded Black in AI, and later founded the Distributed AI Research Institute (DAIR)?',
    hint: 'She also co-authored the “Gender Shades” paper and helped establish documentation standards for machine-learning training data.',
    reinforcement:
      'Dr. Timnit Gebru reshaped how the AI industry evaluates training data, dataset bias, and model transparency while building thriving global communities for Black AI researchers.',
    image: timnitGebruImg,
    imageAlt: 'Portrait of AI researcher Dr. Timnit Gebru',
    credit: 'TechCrunch',
    license: 'CC BY 2.0',
  },
  {
    id: 'ayanna-howard',
    name: 'Ayanna Howard',
    era: '2000s–Present',
    technology: 'Autonomous Robotics Software',
    question:
      'Which roboticist developed autonomous navigation software for Mars rovers and polar-exploration SnoMote robots before becoming Dean of Engineering at Ohio State?',
    hint: 'She started at NASA Jet Propulsion Laboratory and also founded Zyrobotics to build accessible STEM and therapy robotics for children.',
    reinforcement:
      'Dr. Ayanna Howard pioneered intelligent robotics software spanning planetary exploration, climate sensing, and assistive technology for children with special needs.',
    image: ayannaHowardImg,
    imageAlt: 'Dr. Ayanna Howard with a SnoMote autonomous polar robot',
    credit: 'Rob Felt / Georgia Tech',
    license: 'CC BY-SA 3.0',
  },
  {
    id: 'rediet-abebe',
    name: 'Rediet Abebe',
    era: '2010s–Present',
    technology: 'Algorithms for Social Good',
    question:
      'Which computer scientist co-founded Mechanism Design for Social Good (MD4SG) and Black in AI, using algorithms to tackle inequality in housing, health, and education?',
    hint: 'She became the first Black woman to earn a Ph.D. in Computer Science from Cornell University and joined the Harvard Society of Fellows.',
    reinforcement:
      'Dr. Rediet Abebe helped establish Equity and Access in Algorithms, Mechanisms, and Optimization (EAAMO), uniting computer science with economics and public policy.',
    image: redietAbebeImg,
    imageAlt: 'Portrait of computer scientist Dr. Rediet Abebe',
    credit: 'Rubys29',
    license: 'CC0',
  },
  {
    id: 'melba-roy-mouton',
    name: 'Melba Roy Mouton',
    era: '1960s',
    technology: 'Satellite Orbit Tracking Software',
    question:
      'Who served as Head Mathematician at NASA Goddard, leading teams of programmers who produced orbital tracking software for the Echo 1 and Echo 2 communications satellites?',
    hint: 'A lunar mountain near the Moon’s south pole—Mons Mouton—was named in her honor in 2023.',
    reinforcement:
      'Melba Roy Mouton rose to Assistant Chief of Research Programs at NASA Goddard, directing early satellite trajectory computing that made global satellite communications reliable.',
    image: melbaRoyMoutonImg,
    imageAlt: 'Archival NASA portrait of mathematician Melba Roy Mouton',
    credit: 'NASA / IAU',
    license: 'CC BY 4.0',
  },
  {
    id: 'christine-darden',
    name: 'Christine Darden',
    era: '1970s–2000s',
    technology: 'Sonic-Boom Simulation Software',
    question:
      'Which NASA aeronautical engineer wrote computer simulation programs to reshape supersonic aircraft wings and minimize sonic booms?',
    hint: 'She became the first Black woman promoted into the Senior Executive Service at NASA Langley Research Center.',
    reinforcement:
      'Dr. Christine Darden developed computational design tools for quiet supersonic flight that still inform modern low-boom experimental aircraft decades later.',
    image: christineDardenImg,
    imageAlt:
      'Archival NASA portrait of Dr. Christine Darden at a control console',
    credit: 'NASA',
    license: 'Public Domain',
  },
  {
    id: 'latanya-sweeney',
    name: 'Latanya Sweeney',
    era: '1990s–Present',
    technology: 'k-Anonymity & Data Privacy',
    question:
      'Which Harvard computer scientist invented k-anonymity after proving 87% of Americans could be uniquely identified from just their ZIP code, birth date, and gender?',
    hint: 'She was the first Black woman to earn a Ph.D. in Computer Science from MIT and later served as Chief Technologist at the U.S. FTC.',
    reinforcement:
      'Dr. Latanya Sweeney created foundational privacy-preserving algorithms and exposed algorithmic discrimination in online ads, directly shaping modern health-data privacy rules.',
    image: latanyaSweeneyImg,
    imageAlt: 'Portrait of computer scientist Dr. Latanya Sweeney',
    credit: 'Parker Higgins',
    license: 'CC BY 4.0',
  },
]
