import { Injectable } from '@angular/core';
import { Observable, defer, delay, of } from 'rxjs';
import {
  AuditoriaJustificativo,
  JustificativosService,
  MENSAJE_CARGA_POR_DEFECTO,
} from './justificativos.service';
import { JustificativoPendiente, NuevoJustificativo } from './modelos/justificativo-pendiente';
import { JustificativoPropio } from './modelos/justificativo-propio';

/** Cuánto tarda la respuesta falsa, para ver el estado de carga en pantalla. */
const DEMORA_SIMULADA_MS = 400;

const UN_DIA_MS = 24 * 60 * 60 * 1000;

/** Un justificativo guardado, con los datos que necesitan las dos vistas. */
interface JustificativoGuardado extends JustificativoPropio {
  idUsuario: number;
  nombreDocente: string;
}

/**
 * Los justificativos, en memoria. Lo usa `npm run demo`.
 *
 * Los ids de usuario son los de `usuarios-de-prueba.ts`. Los adjuntos quedan
 * en `null` porque sin backend no hay ningún PDF para abrir.
 */
@Injectable()
export class JustificativosMockService extends JustificativosService {
  private guardados: JustificativoGuardado[] = [
    crear(1, 1, 'Dolores Docente', 'Causas Personales', 1),
    crear(2, 7, 'Martín Morales', 'Causas Personales', 3),
  ];

  listarPendientes(): Observable<JustificativoPendiente[]> {
    return this.responder(() =>
      this.guardados
        .filter((guardado) => guardado.estado === 'Pendiente')
        .map(({ idJustificativo, nombreDocente, tipoInasistencia, rutaArchivo, fechaCarga }) => ({
          idJustificativo,
          nombreDocente,
          tipoInasistencia,
          rutaArchivo,
          fechaCarga,
        })),
    );
  }

  auditar(idJustificativo: number, auditoria: AuditoriaJustificativo): Observable<void> {
    return this.responder(() => {
      this.guardados = this.guardados.map((guardado) =>
        guardado.idJustificativo === idJustificativo
          ? { ...guardado, estado: auditoria.veredicto, revisado: true }
          : guardado,
      );
    });
  }

  cargar(justificativo: NuevoJustificativo): Observable<string> {
    return this.responder(() => {
      const nuevo: JustificativoGuardado = {
        ...crear(
          this.guardados.length + 1,
          justificativo.idUsuario,
          `Usuario ${justificativo.idUsuario}`,
          justificativo.tipoInasistencia,
          0,
        ),
        notaAdicional: justificativo.notaAdicional,
        fechaInicio: justificativo.fechaInasistenciaInicio,
        fechaFin: justificativo.fechaInasistenciaFin,
      };
      this.guardados = [nuevo, ...this.guardados];
      return MENSAJE_CARGA_POR_DEFECTO;
    });
  }

  listarDeUsuario(idUsuario: number): Observable<JustificativoPropio[]> {
    return this.responder(() =>
      this.guardados
        .filter((guardado) => guardado.idUsuario === idUsuario)
        .sort((a, b) => b.fechaCarga.getTime() - a.fechaCarga.getTime()),
    );
  }

  /** `defer`: la operación corre al suscribirse, igual que un pedido HTTP. */
  private responder<T>(operacion: () => T): Observable<T> {
    return defer(() => of(operacion())).pipe(delay(DEMORA_SIMULADA_MS));
  }
}

function crear(
  idJustificativo: number,
  idUsuario: number,
  nombreDocente: string,
  tipoInasistencia: string,
  haceDias: number,
): JustificativoGuardado {
  const fecha = new Date(Date.now() - haceDias * UN_DIA_MS);
  return {
    idJustificativo,
    idUsuario,
    nombreDocente,
    tipoInasistencia,
    rutaArchivo: null,
    notaAdicional: null,
    fechaCarga: fecha,
    estado: 'Pendiente',
    fechaInicio: fecha,
    fechaFin: fecha,
    revisado: false,
  };
}
