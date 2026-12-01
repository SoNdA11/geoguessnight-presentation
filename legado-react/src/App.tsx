import Presentation from './engine/Presentation';
import S01Cover from './slides/S01Cover';
import S02Where from './slides/S02Where';
import S03How from './slides/S03How';
import S04NoobVsPro from './slides/S04NoobVsPro';
import S05GoogleCar from './slides/S05GoogleCar';
import S06Roads from './slides/S06Roads';
import S07Traffic from './slides/S07Traffic';
import S08Poles from './slides/S08Poles';
import S09Micro from './slides/S09Micro';
import S10Signs from './slides/S10Signs';
import S11Language from './slides/S11Language';
import S12Architecture from './slides/S12Architecture';
import S13Nature from './slides/S13Nature';
import S14Terrain from './slides/S14Terrain';
import S15Brands from './slides/S15Brands';
import S16Codes from './slides/S16Codes';
import S17OneClue from './slides/S17OneClue';
import S18ProThinking from './slides/S18ProThinking';
import S19Competitive from './slides/S19Competitive';
import S20Modes from './slides/S20Modes';
import S21Difficulty from './slides/S21Difficulty';
import S22Duels from './slides/S22Duels';
import S23SpeedVsPrecision from './slides/S23SpeedVsPrecision';
import S24WorldChampionship from './slides/S24WorldChampionship';
import S25Championship from './slides/S25Championship';
import S26UsVsPros from './slides/S26UsVsPros';
import S27Round0 from './slides/S27Round0';
import S28TheChallenge from './slides/S28TheChallenge';
import S29QRCode from './slides/S29QRCode';
import S30Rules from './slides/S30Rules';
import S31Countdown from './slides/S31Countdown';

import { reveals as r01 } from './slides/S01Cover';
import { reveals as r02 } from './slides/S02Where';
import { reveals as r03 } from './slides/S03How';
import { reveals as r04 } from './slides/S04NoobVsPro';
import { reveals as r05 } from './slides/S05GoogleCar';
import { reveals as r06 } from './slides/S06Roads';
import { reveals as r07 } from './slides/S07Traffic';
import { reveals as r08 } from './slides/S08Poles';
import { reveals as r09 } from './slides/S09Micro';
import { reveals as r10 } from './slides/S10Signs';
import { reveals as r11 } from './slides/S11Language';
import { reveals as r12 } from './slides/S12Architecture';
import { reveals as r13 } from './slides/S13Nature';
import { reveals as r14 } from './slides/S14Terrain';
import { reveals as r15 } from './slides/S15Brands';
import { reveals as r16 } from './slides/S16Codes';
import { reveals as r17 } from './slides/S17OneClue';
import { reveals as r18 } from './slides/S18ProThinking';
import { reveals as r19 } from './slides/S19Competitive';
import { reveals as r20 } from './slides/S20Modes';
import { reveals as r21 } from './slides/S21Difficulty';
import { reveals as r22 } from './slides/S22Duels';
import { reveals as r23 } from './slides/S23SpeedVsPrecision';
import { reveals as r24 } from './slides/S24WorldChampionship';
import { reveals as r25 } from './slides/S25Championship';
import { reveals as r26 } from './slides/S26UsVsPros';
import { reveals as r27 } from './slides/S27Round0';
import { reveals as r28 } from './slides/S28TheChallenge';
import { reveals as r29 } from './slides/S29QRCode';
import { reveals as r30 } from './slides/S30Rules';
import { reveals as r31 } from './slides/S31Countdown';

const slides = [
  { component: S01Cover, reveals: r01 },
  { component: S02Where, reveals: r02 },
  { component: S03How, reveals: r03 },
  { component: S04NoobVsPro, reveals: r04 },
  { component: S05GoogleCar, reveals: r05 },
  { component: S06Roads, reveals: r06 },
  { component: S07Traffic, reveals: r07 },
  { component: S08Poles, reveals: r08 },
  { component: S09Micro, reveals: r09 },
  { component: S10Signs, reveals: r10 },
  { component: S11Language, reveals: r11 },
  { component: S12Architecture, reveals: r12 },
  { component: S13Nature, reveals: r13 },
  { component: S14Terrain, reveals: r14 },
  { component: S15Brands, reveals: r15 },
  { component: S16Codes, reveals: r16 },
  { component: S17OneClue, reveals: r17 },
  { component: S18ProThinking, reveals: r18 },
  { component: S19Competitive, reveals: r19 },
  { component: S20Modes, reveals: r20 },
  { component: S21Difficulty, reveals: r21 },
  { component: S22Duels, reveals: r22 },
  { component: S23SpeedVsPrecision, reveals: r23 },
  { component: S24WorldChampionship, reveals: r24 },
  { component: S25Championship, reveals: r25 },
  { component: S26UsVsPros, reveals: r26 },
  { component: S27Round0, reveals: r27 },
  { component: S28TheChallenge, reveals: r28 },
  { component: S29QRCode, reveals: r29 },
  { component: S30Rules, reveals: r30 },
  { component: S31Countdown, reveals: r31 },
];

export default function App() {
  return <Presentation slides={slides} />;
}
