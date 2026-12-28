import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';

import { appConfig } from './app.config';
import { AuthService } from './core/auth/auth.service';
import { AuthMockService } from './core/auth/auth-mock.service';
import { BusquedaService } from './core/busqueda/busqueda.service';
import { BusquedaMockService } from './core/busqueda/busqueda-mock.service';
import { ContratosService } from './core/contratos/contratos.service';
import { ContratosMockService } from './core/contratos/contratos-mock.service';
import { CalendarioExamenesService } from './core/examenes/calendario-examenes.service';
import { CalendarioExamenesMockService } from './core/examenes/calendario-examenes-mock.service';
import { JustificativosService } from './core/justificativos/justificativos.service';
import { JustificativosMockService } from './core/justificativos/justificativos-mock.service';
import { LegajoService } from './core/legajos/legajo.service';
import { LegajoMockService } from './core/legajos/legajo-mock.service';
import { MateriasService } from './core/materias/materias.service';
import { MateriasMockService } from './core/materias/materias-mock.service';
import { MesasExamenService } from './core/mesas/mesas-examen.service';
import { MesasExamenMockService } from './core/mesas/mesas-examen-mock.service';
import { FrecuenciaAvisosService } from './core/notificaciones/frecuencia-avisos.service';
import { FrecuenciaAvisosMockService } from './core/notificaciones/frecuencia-avisos-mock.service';
import { ProgramasMateriaService } from './core/programas-materia/programas-materia.service';
import { ProgramasMateriaMockService } from './core/programas-materia/programas-materia-mock.service';
import { SuplenciasService } from './core/suplencias/suplencias.service';
import { SuplenciasMockService } from './core/suplencias/suplencias-mock.service';
import { UsuariosService } from './core/usuarios/usuarios.service';
import { UsuariosMockService } from './core/usuarios/usuarios-mock.service';

/**
 * Configuración de `npm run demo`: la aplicación sin backend.
 *
 * Parte de `appConfig` y reemplaza cada servicio por su versión con datos
 * inventados. Certificados y reconocimiento de saberes no tienen versión
 * simulada, así que en la demo siguen necesitando la API.
 */
const serviciosSimulados: ApplicationConfig = {
  providers: [
    { provide: AuthService, useClass: AuthMockService },
    { provide: BusquedaService, useClass: BusquedaMockService },
    { provide: CalendarioExamenesService, useClass: CalendarioExamenesMockService },
    { provide: ContratosService, useClass: ContratosMockService },
    { provide: FrecuenciaAvisosService, useClass: FrecuenciaAvisosMockService },
    { provide: JustificativosService, useClass: JustificativosMockService },
    { provide: LegajoService, useClass: LegajoMockService },
    { provide: MateriasService, useClass: MateriasMockService },
    { provide: MesasExamenService, useClass: MesasExamenMockService },
    { provide: ProgramasMateriaService, useClass: ProgramasMateriaMockService },
    { provide: SuplenciasService, useClass: SuplenciasMockService },
    { provide: UsuariosService, useClass: UsuariosMockService },
  ],
};

export const appConfigDemo = mergeApplicationConfig(appConfig, serviciosSimulados);
