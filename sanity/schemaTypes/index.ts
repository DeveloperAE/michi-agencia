import { ajustes } from "./ajustes";
import { casosExitoBlock } from "./blocks/casosExitoBlock";
import { cotizacionBlock } from "./blocks/cotizacionBlock";
import { faqBlock } from "./blocks/faqBlock";
import { heroBlock } from "./blocks/heroBlock";
import { procesoBlock } from "./blocks/procesoBlock";
import { serviciosBlock } from "./blocks/serviciosBlock";
import { enlace } from "./enlace";
import { inicio } from "./inicio";
import { page } from "./page";
import { servicio } from "./servicio";

export const schemaTypes = [
  enlace,
  heroBlock,
  serviciosBlock,
  casosExitoBlock,
  procesoBlock,
  faqBlock,
  cotizacionBlock,
  page,
  ajustes,
  inicio,
  servicio,
];
