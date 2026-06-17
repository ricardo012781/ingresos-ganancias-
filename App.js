import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet
} from 'react-native';

export default function App() {
  const [cliente, setCliente] = useState('');
  const [monto, setMonto] = useState('');
  const [interes, setInteres] = useState('');
  const [fecha, setFecha] = useState('');
  const [vencimiento, setVencimiento] = useState('');
  const [buscar, setBuscar] = useState('');
  const [prestamos, setPrestamos] = useState([]);
const [abono, setAbono] = useState('');
const [prestamoSeleccionado, setPrestamoSeleccionado] = useState(null);
useEffect(() => {
  if (prestamos.length > 0) {
    guardarDatos();
  }
}, [prestamos]);

const guardarDatos = async () => {
  try {
    await AsyncStorage.setItem(
      'prestamos',
      JSON.stringify(prestamos)
    );
  } catch (e) {
    console.log(e);
  }
};

const cargarDatos = async () => {
  try {
    const datos = await AsyncStorage.getItem('prestamos');

    if (datos) {
      setPrestamos(JSON.parse(datos));
    }
  } catch (e) {
    console.log(e);
  }
};

useEffect(() => {
  cargarDatos();
}, []);

useEffect(() => {
  guardarDatos();
}, [prestamos]);
const aplicarAbono = () => {
  if (prestamoSeleccionado === null || !abono) return;

  const cantidad = Number(abono);

  const copia = [...prestamos];
if (!copia[prestamoSeleccionado].historial) {
  copia[prestamoSeleccionado].historial = [];
}

copia[prestamoSeleccionado].historial.push({
  fecha: new Date().toLocaleDateString(),
  monto: cantidad
});
  copia[prestamoSeleccionado].abonado =
    (copia[prestamoSeleccionado].abonado || 0) +
    cantidad;

  copia[prestamoSeleccionado].saldo =
    Number(copia[prestamoSeleccionado].monto) -
    copia[prestamoSeleccionado].abonado;

  setPrestamos(copia);
  setAbono('');
};
  const guardarPrestamo = () => {
    if (
      !cliente ||
      !monto ||
      !interes ||
      !fecha ||
      !vencimiento
    ) {
      alert('Completa todos los campos');
      return;
    }

    const ganancia =
      (parseFloat(monto) * parseFloat(interes)) / 100;

    const nuevoPrestamo = {
  cliente,
  monto,
  interes,
  fecha,
  vencimiento,
  ganancia,
  abonado: 0,
  saldo: Number(monto),
  historial: []
};

setPrestamos([...prestamos, nuevoPrestamo]);

setCliente('');
setMonto('');
setInteres('');
setFecha('');
setVencimiento('');
  };
  const eliminarPrestamo = (index) => {
  
  
    const nuevaLista = prestamos.filter(
      (_, i) => i !== index
    );

    setPrestamos(nuevaLista);
  };

  const totalPrestado = prestamos.reduce(
    (suma, p) => suma + Number(p.monto),
    0
  );

  const totalGanancia = prestamos.reduce(
    (suma, p) => suma + Number(p.ganancia),
    0
  );

  

const totalAbonado = prestamos.reduce(
  (suma, p) => suma + Number(p.abonado || 0),
  0
);

const totalPendiente = prestamos.reduce(
  (suma, p) => suma + Number(p.saldo || 0),
  0
);

const prestamosFiltrados = prestamos.filter((p) =>
  p.cliente
    .toLowerCase()
    .includes(buscar.toLowerCase())
);
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>
        INGRESO GANANCIAS DE PRÉSTAMOS
      </Text>

      <View style={styles.resumenCard}>
        <Text style={styles.resumenTexto}>
          💰 Total Prestado: ${totalPrestado.toFixed(2)}
        </Text>

        <Text style={styles.resumenTexto}>
          📈 Ganancia: ${totalGanancia.toFixed(2)}
        </Text>


        <Text style={styles.resumenTexto}>
          👥 Clientes: {prestamos.length}
        </Text>
        <Text style={styles.resumenTexto}>
  💵 Total Abonado: ${totalAbonado.toFixed(2)}
</Text>

<Text style={styles.resumenTexto}>
  🔴 Total Pendiente: ${totalPendiente.toFixed(2)}
</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Buscar cliente"
        value={buscar}
        onChangeText={setBuscar}
      />

      <TextInput
        style={styles.input}
        placeholder="Nombre del cliente"
        value={cliente}
        onChangeText={setCliente}
      />

      <TextInput
        style={styles.input}
        placeholder="Monto prestado"
        keyboardType="numeric"
        value={monto}
        onChangeText={setMonto}
      />

      <TextInput
        style={styles.input}
        placeholder="Interés (%)"
        keyboardType="numeric"
        value={interes}
        onChangeText={setInteres}
      />

      <TextInput
        style={styles.input}
        placeholder="Fecha de inicio"
        value={fecha}
        onChangeText={setFecha}
      />

      <TextInput
        style={styles.input}
        placeholder="Fecha de vencimiento"
        value={vencimiento}
        onChangeText={setVencimiento}
      />
<TextInput
  style={styles.input}
  placeholder="Monto de abono"
  value={abono}
  onChangeText={setAbono}
  keyboardType="numeric"
/>

<TouchableOpacity
  style={{
    backgroundColor: "#1976d2",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10
  }}
  onPress={aplicarAbono}
>
  <Text
    style={{
      color: "#fff",
      textAlign: "center",
      fontWeight: "bold"
    }}
  >
    APLICAR ABONO
  </Text>
</TouchableOpacity>
      <TouchableOpacity
        style={styles.boton}
        onPress={guardarPrestamo}
      >
        <Text style={styles.textoBoton}>
          GUARDAR PRÉSTAMO
        </Text>
      </TouchableOpacity>

      {prestamosFiltrados.map((p, i) => (
        <View key={i} style={styles.tarjeta}>
          <Text>
            👤 Cliente: {p.cliente}
          </Text>

          <Text>
            💰 Monto: ${p.monto}
          </Text>

          <Text>
            📊 Interés: {p.interes}%
          </Text>

          <Text>
            📅 Inicio: {p.fecha}
          </Text>

          <Text>
            ⏰ Vencimiento: {p.vencimiento}
          </Text>

          <Text>
            📈 Ganancia: $
            {Number(p.ganancia).toFixed(2)}
          </Text>
          <Text>
💵 Abonado: ${p.abonado || 0}
</Text>
{p.historial && p.historial.length > 0 && (
  <View>
    <Text>📋 Historial de abonos:</Text>

    {p.historial.map((h, idx) => (
      <Text key={idx}>
        • {h.fecha} - ${h.monto}
      </Text>
    ))}
  </View>
)}
{Number(p.saldo) <= 0 ? (
  <Text
    style={{
      color: "green",
      fontWeight: "bold"
    }}
  >
    🟢 LIQUIDADO
  </Text>
) : (
  <Text>
    🔴 Saldo: ${p.saldo}
  </Text>
)}
<TouchableOpacity
  style={{
    backgroundColor: "#1976d2",
    padding: 10,
    borderRadius: 8,
    marginTop: 10
  }}
  onPress={() => setPrestamoSeleccionado(i)}
>
  <Text
    style={{
      color: "#fff",
      textAlign: "center",
      fontWeight: "bold"
    }}
  >
    SELECCIONAR PARA ABONO
  </Text>
</TouchableOpacity>
          <TouchableOpacity
            style={styles.botonEliminar}
            onPress={() =>
              eliminarPrestamo(i)
            }
          >
            <Text style={styles.textoBoton}>
              ELIMINAR
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    marginTop: 40,
    backgroundColor: '#ffffff'
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },

  resumenCard: {
    backgroundColor: '#ff6600',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20
  },

  resumenTexto: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 5
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10
  },

  boton: {
    backgroundColor: '#ff6600',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20
  },

  botonEliminar: {
    backgroundColor: '#d32f2f',
    padding: 10,
    borderRadius: 8,
    marginTop: 10
  },

  textoBoton: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  },

  tarjeta: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  }
});