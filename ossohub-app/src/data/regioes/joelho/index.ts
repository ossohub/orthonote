import type { TemaRegiao } from "../types";
import { JOELHO_ANATOMIA } from "./anatomia";
import { JOELHO_ORTO_1 } from "./ortopedia-1";
import { JOELHO_ORTO_2 } from "./ortopedia-2";
import { JOELHO_ORTO_3 } from "./ortopedia-3";
import { JOELHO_ORTO_4 } from "./ortopedia-4";
import { JOELHO_TRAUMA } from "./trauma";

export const TEMAS_JOELHO: TemaRegiao[] = [
  ...JOELHO_ANATOMIA,
  ...JOELHO_ORTO_1, ...JOELHO_ORTO_2, ...JOELHO_ORTO_3, ...JOELHO_ORTO_4,
  ...JOELHO_TRAUMA,
];
