import { useState } from "react";
import { Text, View, Button, StyleSheet } from "react-native";

export default function App() {

  const [mensaje, setMensaje] = useState("Presiona el botón para recibir un consejo");
  const [mostrar, setMostrar] = useState(false);

  const consejos = [
    "Saluda con confianza",
    "Haz una pregunta simple",
    "Escucha lo que dice",
    "Sonríe y sé natural"
  ];

  function mostrarConsejo() {
    const random = Math.floor(Math.random() * consejos.length);
    setMensaje(consejos[random]);
    setMostrar(true);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Consejos para hablar con una chica</Text>

      <Button title="Mostrar consejo" onPress={mostrarConsejo} />

      {mostrar && <Text style={styles.tip}>{mensaje}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  titulo: {
    fontSize: 24,
    marginBottom: 20,
  },

  tip: {
    fontSize: 18,
    marginTop: 20,
  },
});