import { router } from 'expo-router';
import { useState } from 'react';
import { Aparecer } from '../../components/Aparecer';
import { Boton } from '../../components/Boton';
import { ClipAgenda } from '../../components/ClipAgenda';
import { Lista } from '../../components/Lista';
import { Pantalla } from '../../components/Pantalla';
import { Selector } from '../../components/Selector';
import { useReloj } from '../../estado/reloj';
import { useColeccion } from '../../estado/useColeccion';
import { diaInicial, diasDeAgenda, estadoActividad, nombreDia, ordenarAgenda } from '../../logica/tiempo';

export default function Agenda() {
  const agenda = useColeccion('agenda');
  const sedes = useColeccion('sedes');
  const { ahora, simulando, alternar } = useReloj();
  const [elegido, setElegido] = useState<string>();

  const actividades = agenda.datos ?? [];
  const dias = diasDeAgenda(actividades);
  const dia = elegido && dias.includes(elegido) ? elegido : diaInicial(actividades, ahora);
  const hayMuestras = actividades.some((a) => a.muestra);

  return (
    <Pantalla titulo="Agenda" sobretitulo="Elige los momentos que quieres vivir" enPestana>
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
                      alVerMapa={() => router.push({ pathname: '/mapa', params: { sede: a.sede } })}
                    />
                  </Aparecer>
                );
              })}
          </>
        )}
      </Lista>
    </Pantalla>
  );
}
