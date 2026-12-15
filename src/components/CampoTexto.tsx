import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { colores, escala, espacio, fuentes, toque } from '../tema';
import { Texto } from './Texto';

type Props = Omit<TextInputProps, 'value' | 'onChangeText'> & {
  etiqueta: string;
  valor: string;
  alCambiar: (valor: string) => void;
  error?: string;
  ayuda?: string;
};

export function CampoTexto({ etiqueta, valor, alCambiar, error, ayuda, multiline, ...resto }: Props) {
  const [enfocado, setEnfocado] = useState(false);
  return (
    <View style={estilos.grupo}>
      <Texto variante="etiqueta">{etiqueta}</Texto>
      <TextInput
        {...resto}
        multiline={multiline}
        value={valor}
        onChangeText={alCambiar}
        onFocus={() => setEnfocado(true)}
        onBlur={() => setEnfocado(false)}
        accessibilityLabel={error ? `${etiqueta}. Error: ${error}` : etiqueta}
        placeholderTextColor={colores.textoSuave}
        selectionColor={colores.morado}
        style={[estilos.campo, multiline && estilos.varias, enfocado && estilos.foco, !!error && estilos.conError]}
      />
      {error ? (
        <Texto variante="nota" color="error" accessibilityLiveRegion="polite">
          ✕ {error}
        </Texto>
      ) : ayuda ? (
        <Texto variante="nota" color="textoSuave">
          {ayuda}
        </Texto>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: { gap: espacio.s },
  campo: {
    minHeight: toque.boton,
    borderWidth: 1,
    borderColor: colores.bordeControl,
    backgroundColor: colores.superficie,
    color: colores.texto,
    fontFamily: fuentes.cuerpo,
    fontSize: escala.cuerpo.tamano,
    paddingHorizontal: espacio.m,
    paddingVertical: espacio.m,
  },
  varias: { minHeight: 112, textAlignVertical: 'top' },
  foco: { borderColor: colores.moradoPresionado, borderWidth: 2 },
  conError: { borderColor: colores.error, borderWidth: 2 },
});
