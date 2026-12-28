import { firstValueFrom } from 'rxjs';
import { JustificativosMockService } from './justificativos-mock.service';
import { MENSAJE_CARGA_POR_DEFECTO } from './justificativos.service';

describe('JustificativosMockService', () => {
  let servicio: JustificativosMockService;

  beforeEach(() => {
    servicio = new JustificativosMockService();
  });

  it('al auditar uno, deja de figurar entre los pendientes', async () => {
    const [primero, ...resto] = await firstValueFrom(servicio.listarPendientes());

    await firstValueFrom(servicio.auditar(primero.idJustificativo, { veredicto: 'Aprobado' }));

    const pendientes = await firstValueFrom(servicio.listarPendientes());
    expect(pendientes.map((p) => p.idJustificativo)).toEqual(resto.map((p) => p.idJustificativo));
  });

  it('la persona ve el resultado de la revisión', async () => {
    await firstValueFrom(
      servicio.auditar(1, { veredicto: 'Rechazado', motivo: 'Falta la fecha' }),
    );

    const [propio] = await firstValueFrom(servicio.listarDeUsuario(1));
    expect(propio.estado).toBe('Rechazado');
    expect(propio.revisado).toBe(true);
  });

  it('uno recién cargado queda pendiente y primero en la lista de la persona', async () => {
    const mensaje = await firstValueFrom(
      servicio.cargar({
        idUsuario: 1,
        tipoInasistencia: 'Causas Académicas',
        notaAdicional: null,
        fechaInasistenciaInicio: null,
        fechaInasistenciaFin: null,
        documentoPdf: null,
      }),
    );

    const propios = await firstValueFrom(servicio.listarDeUsuario(1));
    expect(mensaje).toBe(MENSAJE_CARGA_POR_DEFECTO);
    expect(propios).toHaveLength(2);
    expect(propios[0].tipoInasistencia).toBe('Causas Académicas');
    expect(propios[0].estado).toBe('Pendiente');
  });
});
