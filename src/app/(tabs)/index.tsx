import { router } from 'expo-router';
import { useState } from 'react';
import { Aparecer } from '../../components/Aparecer';
import { Aviso } from '../../components/Aviso';
import { Boton } from '../../components/Boton';
import { ClipAgenda } from '../../components/ClipAgenda';
import { Lista } from '../../components/Lista';
import { MiRuta } from '../../components/MiRuta';
import { Pantalla } from '../../components/Pantalla';
import { Selector } from '../../components/Selector';
import { useReloj } from '../../estado/reloj';
import { useColeccion } from '../../estado/useColeccion';
import { useRuta } from '../../estado/useRuta';
import { diaInicial, diasDeAgenda, estadoActividad, nombreDia, ordenarAgenda } from '../../logica/tiempo';

export default function Agenda() {
  const agenda = useColeccion('agenda');
  const sedes = useColeccion('sedes');
  const ruta = useRuta();
  const { ahora, simulando, alternar } = useReloj();
  const [vista, setVista] = useState('agenda');
  const [elegido, setElegido] = useState<string>();

  const enRuta = vista === 'ruta';
  const actividades = agenda.datos ?? [];
  const dias = diasDeAgenda(actividades);
  const dia = elegido && dias.includes(elegido) ? elegido : diaInicial(actividades, ahora);
  const hayMuestras = actividades.some((a) => a.muestra);
  const guardadas = ruta.datos?.length ?? 0;
  const verMapa = (sede?: string) => router.push({ pathname: '/mapa', params: { sede } });

  return (
    <Pantalla titulo={enRuta ? 'Mi ruta' : 'Agenda'} sobretitulo={enRuta ? 'Tu secuencia de momentos' : 'Elige los momentos que quieres vivir'} enPestana>
      <Selector
        etiqueta="Vista"
        opciones={[
          { valor: 'agenda', etiqueta: 'Toda la agenda' },
          { valor: 'ruta', etiqueta: guardadas ? `Mi ruta · ${guardadas}` : 'Mi ruta' },
        ]}
        valor={vista}
        alElegir={setVista}
      />
      {(hayMuestras || simulando) && (
        <Boton
          variante="secundario"
          texto={simulando ? 'Volver a la hora real' : 'Vista previa: simular 19 feb, 10:15'}
          alPresionar={() => {
            alternar();
            setElegido(undefined);
          }}
        />
      )}
      {ruta.errorAccion && <Aviso tono="error" texto={ruta.errorAccion} />}
      {enRuta ? (
        <>
          <Aviso texto="Guardar no reserva cupo, no inscribe y no acredita asistencia." />
          <Lista
            datos={agenda.datos && ruta.datos}
            error={ruta.error ?? agenda.error}
            desactualizado={ruta.desactualizado || agenda.desactualizado}
            reintentar={() => {
              ruta.reintentar();
              agenda.reintentar();
            }}
            vacio="Tu ruta está vacía. Guarda momentos desde la agenda."
            accionVacio={{ texto: 'Volver a la agenda', alPresionar: () => setVista('agenda') }}
          >
            {(lista) => <MiRuta guardadas={lista} actividades={actividades} sedes={sedes.datos} ahora={ahora} alQuitar={ruta.quitar} alVerMapa={verMapa} />}
          </Lista>
        </>
      ) : (
        <Lista {...agenda} vacio="Todavía no hay actividades publicadas.">
          {(lista) => (
            <>
              <Selector etiqueta="Día" opciones={dias.map((d) => ({ valor: d, etiqueta: nombreDia(d) }))} valor={dia ?? ''} alElegir={setElegido} />
              {ordenarAgenda(lista)
                .filter((a) => a.fecha === dia)
                .map((a, i) => {
                  const sede = sedes.datos?.find((s) => s.id === a.sede);
                  return (
                    <Aparecer key={a.id} orden={i}>
                      <ClipAgenda
                        actividad={a}
                        estado={estadoActividad(a, ahora)}
                        sede={sede?.nombre}
                        alVerMapa={() => verMapa(a.sede)}
                        guardada={ruta.ids.has(a.id)}
                        alAlternarRuta={ruta.datos ? () => ruta.alternar(a) : undefined}
                      />
                    </Aparecer>
                  );
                })}
            </>
          )}
        </Lista>
      )}
    </Pantalla>
  );
}
