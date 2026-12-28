import alanEmtageImg from '@/assets/images/pioneers/alan-emtage.webp'
import annieEasleyImg from '@/assets/images/pioneers/annie-easley.webp'
import ayannaHowardImg from '@/assets/images/pioneers/ayanna-howard.webp'
import charlesIsbellImg from '@/assets/images/pioneers/charles-isbell.webp'
import christineDardenImg from '@/assets/images/pioneers/christine-darden.webp'
import davidBlackwellImg from '@/assets/images/pioneers/david-blackwell.webp'
import dorothyVaughanImg from '@/assets/images/pioneers/dorothy-vaughan.webp'
import elijahMccoyImg from '@/assets/images/pioneers/elijah-mccoy.webp'
import emmettChappelleImg from '@/assets/images/pioneers/emmett-chappelle.webp'
import georgeCarruthersImg from '@/assets/images/pioneers/george-carruthers.webp'
import gladysWestImg from '@/assets/images/pioneers/gladys-west.webp'
import granvilleWoodsImg from '@/assets/images/pioneers/granville-woods.webp'
import guionBlufordImg from '@/assets/images/pioneers/guion-bluford.webp'
import isaacGillamImg from '@/assets/images/pioneers/isaac-gillam.webp'
import jamesWestImg from '@/assets/images/pioneers/james-west.webp'
import joyBuolamwiniImg from '@/assets/images/pioneers/joy-buolamwini.webp'
import juanGilbertImg from '@/assets/images/pioneers/juan-gilbert.webp'
import katherineJohnsonImg from '@/assets/images/pioneers/katherine-johnson.webp'
import kimberlyBryantImg from '@/assets/images/pioneers/kimberly-bryant.webp'
import latanyaSweeneyImg from '@/assets/images/pioneers/latanya-sweeney.webp'
import lewisLatimerImg from '@/assets/images/pioneers/lewis-latimer.webp'
import lonnieJohnsonImg from '@/assets/images/pioneers/lonnie-johnson.webp'
import marianCroakImg from '@/assets/images/pioneers/marian-croak.webp'
import maryJacksonImg from '@/assets/images/pioneers/mary-jackson.webp'
import melbaRoyMoutonImg from '@/assets/images/pioneers/melba-roy-mouton.webp'
import redietAbebeImg from '@/assets/images/pioneers/rediet-abebe.webp'
import ronaldMcnairImg from '@/assets/images/pioneers/ronald-mcnair.webp'
import thomasMensahImg from '@/assets/images/pioneers/thomas-mensah.webp'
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
      'Who mastered FORTRAN when NASA installed its first IBM mainframes and trained the West Area Computing team, becoming the agency’s first Black supervisor?',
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
      'Who petitioned a Virginia court to attend night engineering classes and analyzed high-speed flight data inside NASA’s Supersonic Pressure Tunnel?',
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
  {
    id: 'elijah-mccoy',
    name: 'Elijah McCoy',
    era: '1870s–1920s',
    technology: 'Automatic Engine Lubrication',
    question:
      'Which Michigan mechanical engineer invented an automatic oil-drip lubricator for steam locomotives and industrial machinery—earning 57 U.S. patents during a career rooted in Ypsilanti and Detroit?',
    hint: 'Trained in mechanical engineering in Scotland before settling in Ypsilanti and Detroit, his reliable lubricator is widely linked to the phrase “the real McCoy.”',
    reinforcement:
      'Elijah McCoy transformed rail and factory engineering by allowing engines to stay lubricated while running nonstop, eliminating frequent shutdowns and shaping modern industrial automation.',
    image: elijahMccoyImg,
    imageAlt:
      'Archival c. 1895 portrait of mechanical engineer and inventor Elijah McCoy',
    credit: 'The Henry Ford / Detroit Public Library',
    license: 'Public Domain',
  },
  {
    id: 'james-west',
    name: 'James E. West',
    era: '1960s–Present',
    technology: 'Electret Microphones',
    question:
      'Which Bell Labs acoustician co-invented the foil electret microphone—the compact sensor inside roughly 90% of modern phones, laptops, and headsets?',
    hint: 'Working alongside Gerhard Sessler, he patented the electret condenser microphone in 1962 and holds over 250 U.S. and foreign patents.',
    reinforcement:
      'Dr. James E. West co-invented the foil electret microphone at Bell Labs and later became a professor at Johns Hopkins, shaping how nearly every modern device captures sound.',
    image: jamesWestImg,
    imageAlt: 'Portrait of acoustician and inventor Dr. James E. West',
    credit: 'Sonavi Labs',
    license: 'CC BY-SA 4.0',
  },
  {
    id: 'alan-emtage',
    name: 'Alan Emtage',
    era: '1990s–Present',
    technology: 'First Internet Search Engine',
    question:
      'Which McGill University computer scientist created Archie in 1990—widely recognized as the world’s first internet search engine?',
    hint: 'Born in Barbados, he wrote scripts to automatically index public FTP file archives, pioneering techniques later adopted by modern web search engines.',
    reinforcement:
      'Alan Emtage built Archie to index files across early internet FTP servers and co-chaired the IETF working group that created the Uniform Resource Locator (URL) standard.',
    image: alanEmtageImg,
    imageAlt: 'Portrait of computer scientist Alan Emtage',
    credit: 'Bajan64',
    license: 'CC BY-SA 4.0',
  },
  {
    id: 'david-blackwell',
    name: 'David Blackwell',
    era: '1940s–1990s',
    technology: 'Dynamic Programming & Game Theory',
    question:
      'Which UC Berkeley mathematician and statistician pioneered dynamic programming, sequential analysis, and the Rao–Blackwell theorem foundational to modern machine learning?',
    hint: 'He became the first Black scholar inducted into the National Academy of Sciences and chaired UC Berkeley’s Department of Statistics.',
    reinforcement:
      'David Blackwell’s breakthroughs in Bayesian statistics, game theory, and dynamic programming underpin modern reinforcement learning, decision theory, and computer science.',
    image: davidBlackwellImg,
    imageAlt: 'Portrait of mathematician and statistician David Blackwell',
    credit: 'George Bergman',
    license: 'CC BY-SA 4.0',
  },
  {
    id: 'lonnie-johnson',
    name: 'Lonnie Johnson',
    era: '1970s–Present',
    technology: 'Spacecraft Power & Energy Tech',
    question:
      'Which NASA Jet Propulsion Laboratory engineer helped design power systems for the Galileo and Cassini missions while also inventing the Super Soaker and advanced battery technology?',
    hint: 'He holds over 100 patents—including the Johnson Thermo-Electrochemical Converter (JTEC)—and founded Johnson Research and Development in Atlanta.',
    reinforcement:
      'Dr. Lonnie Johnson engineered nuclear power and fault-protection systems for NASA’s Galileo Jupiter probe and later invested in solid-state battery and clean-energy research.',
    image: lonnieJohnsonImg,
    imageAlt: 'Portrait of engineer and inventor Dr. Lonnie Johnson',
    credit: 'U.S. Office of Naval Research',
    license: 'Public Domain',
  },
  {
    id: 'george-carruthers',
    name: 'George Carruthers',
    era: '1960s–2000s',
    technology: 'Apollo 16 UV Space Telescope',
    question:
      'Which Naval Research Laboratory astrophysicist invented the gold-plated Far Ultraviolet Camera/Spectrograph placed on the Moon during Apollo 16?',
    hint: 'His lunar observatory captured the first far-ultraviolet images of Earth’s upper atmosphere and distant stars from another world.',
    reinforcement:
      'Dr. George Carruthers pioneered ultraviolet space optics and instrumentation—his Apollo 16 lunar camera and later shuttle instruments revealed hydrogen in interstellar space.',
    image: georgeCarruthersImg,
    imageAlt:
      'Archival photo of astrophysicist Dr. George Carruthers with the Apollo 16 Far Ultraviolet Camera',
    credit: 'U.S. Naval Research Laboratory',
    license: 'Public Domain',
  },
  {
    id: 'emmett-chappelle',
    name: 'Emmett Chappelle',
    era: '1960s–2000s',
    technology: 'Bioluminescence & Remote Sensing',
    question:
      'Which NASA Goddard scientist discovered how to use bioluminescent ATP assays to detect microbial life and pioneered laser-induced fluorescence for satellite crop monitoring?',
    hint: 'He earned 14 U.S. patents spanning astrobiology, medical diagnostics, and remote sensing before induction into the National Inventors Hall of Fame.',
    reinforcement:
      'Emmett Chappelle developed bioluminescence-based bacterial detection methods and laser-fluorescence remote sensing used in both biomedical testing and Earth observation.',
    image: emmettChappelleImg,
    imageAlt: 'Portrait of NASA scientist Emmett Chappelle',
    credit: 'NASA',
    license: 'Public Domain',
  },
  {
    id: 'granville-woods',
    name: 'Granville T. Woods',
    era: '1880s–1900s',
    technology: 'Railway Telegraph & Electrical Tech',
    question:
      'Which self-taught electrical engineer earned over 50 patents—including the Synchronous Multiplex Railway Telegraph that let moving trains communicate with stations?',
    hint: 'Nicknamed the “Black Edison,” he also improved third-rail electric transit systems, air brakes, and telephone transmitters.',
    reinforcement:
      'Granville T. Woods invented induction telegraphy and electric-rail control systems that prevented rail collisions and helped lay the groundwork for modern automated transit.',
    image: granvilleWoodsImg,
    imageAlt:
      '1887 archival portrait of electrical engineer Granville T. Woods',
    credit: 'William J. Simmons (1887)',
    license: 'Public Domain',
  },
  {
    id: 'lewis-latimer',
    name: 'Lewis Howard Latimer',
    era: '1870s–1910s',
    technology: 'Carbon-Filament Lamps & Patent Drafting',
    question:
      'Which electrical engineer and draftsman patented an improved carbon-filament manufacturing process for incandescent bulbs and drafted Alexander Graham Bell’s telephone patent drawings?',
    hint: 'He supervised electric street-lighting installations in New York, Philadelphia, Montreal, and London, and joined Thomas Edison’s engineering team.',
    reinforcement:
      'Lewis Howard Latimer made electric lighting practical and durable with longer-lasting carbon filaments, authored an early handbook on incandescent lighting, and was a charter member of the Edison Pioneers.',
    image: lewisLatimerImg,
    imageAlt: 'Archival portrait of engineer and inventor Lewis Howard Latimer',
    credit: 'Archival Portrait',
    license: 'Public Domain',
  },
  {
    id: 'thomas-mensah',
    name: 'Thomas Mensah',
    era: '1980s–2020s',
    technology: 'High-Speed Fiber Optics',
    question:
      'Which chemical engineer helped accelerate optical-fiber manufacturing speeds at Corning before advancing fiber-optic systems at Bell Labs, making high-bandwidth internet networks commercially viable?',
    hint: 'Born in Ghana, he earned seven U.S. fiber-optics patents in six years and became a Fellow of the National Academy of Inventors.',
    reinforcement:
      'Dr. Thomas Mensah revolutionized fiber-optic drawing and coating processes, slashing production costs so fiber-optic cables could become the global backbone of modern telecommunications.',
    image: thomasMensahImg,
    imageAlt: 'Portrait of fiber-optics pioneer Dr. Thomas Mensah',
    credit: 'Owula kpakpo',
    license: 'CC BY-SA 4.0',
  },
  {
    id: 'juan-gilbert',
    name: 'Juan Gilbert',
    era: '2000s–Present',
    technology: 'Accessible Electronic Voting',
    question:
      'Which computer scientist created Prime III—an open-source, multimodal electronic voting system designed so people with and without disabilities can vote independently?',
    hint: 'He chaired the Computer & Information Science & Engineering department at the University of Florida and received the Presidential Award for Excellence in STEM Mentoring.',
    reinforcement:
      'Dr. Juan Gilbert leads human-centered computing research spanning accessible voting technology, election security, and broadening participation in computing nationwide.',
    image: juanGilbertImg,
    imageAlt:
      'Portrait of computer scientist Dr. Juan Gilbert speaking at the FCC',
    credit: 'Federal Communications Commission',
    license: 'Public Domain',
  },
  {
    id: 'charles-isbell',
    name: 'Charles Isbell',
    era: '2000s–Present',
    technology: 'Interactive Machine Learning',
    question:
      'Which machine-learning researcher pioneered interactive AI systems that learn from human feedback and helped shape Georgia Tech’s Online Master of Science in Computer Science (OMSCS)?',
    hint: 'He served as Dean of the College of Computing at Georgia Tech, Provost at UW–Madison, and Chancellor of the University of Illinois Urbana-Champaign.',
    reinforcement:
      'Dr. Charles Isbell’s research in reinforcement learning and human-in-the-loop AI—paired with his leadership in scalable online CS education—expanded access to graduate computing degrees worldwide.',
    image: charlesIsbellImg,
    imageAlt: 'Portrait of machine-learning researcher Dr. Charles Isbell',
    credit: 'University of Illinois',
    license: 'CC BY-SA 4.0',
  },
  {
    id: 'guion-bluford',
    name: 'Guion Bluford',
    era: '1970s–1990s',
    technology: 'Shuttle Avionics & Spaceflight',
    question:
      'Which aerospace engineer helped verify Space Shuttle flight software in NASA’s Shuttle Avionics Integration Laboratory before becoming the first African American to fly in space?',
    hint: 'He earned a Ph.D. in aerospace engineering with a focus on computational fluid dynamics and flew four Space Shuttle missions starting with STS-8 in 1983.',
    reinforcement:
      'Dr. Guion “Guy” Bluford combined computational aerodynamics research and avionics systems testing with four Shuttle flights totaling over 688 hours in orbit.',
    image: guionBlufordImg,
    imageAlt:
      'Official NASA portrait of aerospace engineer and astronaut Guion Bluford',
    credit: 'NASA',
    license: 'Public Domain',
  },
  {
    id: 'ronald-mcnair',
    name: 'Ronald McNair',
    era: '1970s–1980s',
    technology: 'Laser Physics & Space Systems',
    question:
      'Which MIT-trained laser physicist advanced chemical and high-pressure gas laser research at Hughes Research Laboratories before flying aboard the Space Shuttle as a Mission Specialist?',
    hint: 'He operated the Shuttle’s robotic arm on STS-41-B in 1984 and is honored by the nationwide McNair Scholars Program supporting STEM doctoral students.',
    reinforcement:
      'Dr. Ronald McNair’s breakthroughs in optical and laser physics—and his service as a NASA Mission Specialist—inspired generations of scientists through the McNair Scholars Program.',
    image: ronaldMcnairImg,
    imageAlt:
      'Official NASA portrait of laser physicist and astronaut Dr. Ronald McNair',
    credit: 'NASA',
    license: 'Public Domain',
  },
  {
    id: 'isaac-gillam',
    name: 'Isaac Gillam',
    era: '1960s–1980s',
    technology: 'Space Shuttle Flight Testing',
    question:
      'Which aerospace engineer managed Delta rocket launches and led NASA’s Dryden Flight Research Center during the pivotal Space Shuttle Approach and Landing Tests?',
    hint: 'He became the first Black director of a NASA field center in 1978 and later served as NASA’s Assistant Associate Administrator for Space Flight.',
    reinforcement:
      'Isaac T. Gillam IV guided critical flight-test engineering for the Space Shuttle Enterprise and high-speed experimental aircraft at NASA Dryden (now Armstrong Flight Research Center).',
    image: isaacGillamImg,
    imageAlt: 'Archival NASA portrait of aerospace engineer Isaac T. Gillam',
    credit: 'NASA',
    license: 'Public Domain',
  },
]
