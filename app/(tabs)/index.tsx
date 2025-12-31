import { Pedometer } from "expo-sensors";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function StepTracker() {
  const [isAvailable, setIsAvailable] = useState("Checking...");
  const [steps, setSteps] = useState(0);
  const [permission, setPermission] = useState("Checking...");

  useEffect(() => {
    checkAvailability();
    askPermission();

    let subscription: any;
    Pedometer.watchStepCount(result => {
      setSteps(result.steps);
    });

    return () => subscription && subscription.remove();
  }, []);

  const checkAvailability = async () => {
    const available = await Pedometer.isAvailableAsync();
    setIsAvailable(available ? "Available" : "Not Available");
  };

  const askPermission = async () => {
    const { granted } = await Pedometer.requestPermissionsAsync();
    setPermission(granted ? "Granted" : "Denied");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Step Tracker</Text>

      <Image
        source={{ uri: "https://cdn-icons-png.flaticon.com/512/1041/1041883.png" }}
        style={styles.icon}
      />

      <Text style={styles.status}>Sensor: {isAvailable}</Text>
      <Text style={styles.status}>Permission: {permission}</Text>

      <View style={styles.stepBox}>
        <Text style={styles.stepText}>{steps}</Text>
        <Text style={styles.label}>Steps Counted</Text>
      </View>

      <Text style={styles.footer}>Works on Android & iOS</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101820FF",
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    color: "#FEE715FF",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },
  status: {
    color: "white",
    fontSize: 16,
    marginBottom: 10,
  },
  icon: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  stepBox: {
    backgroundColor: "#FEE715FF",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    width: "70%",
    marginTop: 10,
  },
  stepText: {
    fontSize: 50,
    fontWeight: "bold",
  },
  label: {
    fontSize: 16,
  },
  footer: {
    color: "#ccc",
    marginTop: 40,
  },
});
