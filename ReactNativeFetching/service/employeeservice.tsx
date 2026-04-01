import { useState } from "react";
import type { Employee, ApiResponse } from "@/types/employeetypes";

export default function useFetchEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  
  const fetchEmployees = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch(
        'https://dummy.restapiexample.com/api/v1/employees'
      );
      if (!response.ok) {
        throw new Error("Failed to fetch employees");
      }
      const json: ApiResponse = await response.json();
      setEmployees(json.data ?? []);
    } catch (err) {
      console.error(err);
      setError(true);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };


  return {  fetchEmployees, employees, loading, error };
}

