import { useEffect } from "react";
import { View, Text, ActivityIndicator, Button } from "react-native";
import { FlatList } from "react-native-gesture-handler";

import type { Employee } from "@/types/employeetypes";
import useFetchEmployees from "@/service/employeeservice";
import styles, { getAgeColor } from "@/styles/styles";



export default function Index() {
    const { fetchEmployees, employees, loading, error } = useFetchEmployees();

    const filteredEmployees = employees.filter(
        (employee) => employee.employee_salary > 500000
    );

    useEffect(() => {
        fetchEmployees();
    }, []);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#2563eb" />
                <Text style={styles.statusText}>Loading employees...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.statusText}>Failed to load data</Text>
                <View style={styles.reloadWrap}>
                    <Button title="Reload" onPress={fetchEmployees} />
                </View>
            </View>
        );
    }

    if (filteredEmployees.length === 0) {
        return (
            <View style={styles.center}>
                <Text style={styles.statusText}>No employees found</Text>
                <View style={styles.reloadWrap}>
                    <Button title="Reload" onPress={fetchEmployees} />
                </View>
            </View>
        );
    }

    return (
        <View style={styles.screen}>
            <View style={styles.topButtonWrap}>
                <Button title="Reload" onPress={fetchEmployees} />
            </View>
            <FlatList<Employee>
                data={filteredEmployees}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={[styles.card, { backgroundColor: getAgeColor(item.employee_age) }]}> 
                        <Text style={styles.cardLabel}>
                            Name: <Text style={styles.cardValue}>{item.employee_name}</Text>
                        </Text>
                        <Text style={styles.cardMeta}>Age: {item.employee_age}</Text>
                        <Text style={styles.cardMeta}>Salary: {item.employee_salary}</Text>
                    </View>
                )}
            />
        </View>
    );
}

