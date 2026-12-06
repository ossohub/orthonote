import type { TemaRegiao } from "../types";
import { OC_ANATOMIA } from "./anatomia";
import { OC_OMBRO_1 } from "./ombro-1";
import { OC_OMBRO_2 } from "./ombro-2";
import { OC_OMBRO_3 } from "./ombro-3";
import { OC_COTOVELO } from "./cotovelo";
import { OC_TRAUMA_OMBRO } from "./trauma-ombro";
import { OC_TRAUMA_COTOVELO } from "./trauma-cotovelo";

export const TEMAS_OMBRO_COTOVELO: TemaRegiao[] = [
  ...OC_ANATOMIA,
  ...OC_OMBRO_1, ...OC_OMBRO_2, ...OC_OMBRO_3, ...OC_COTOVELO,
  ...OC_TRAUMA_OMBRO, ...OC_TRAUMA_COTOVELO,
];
