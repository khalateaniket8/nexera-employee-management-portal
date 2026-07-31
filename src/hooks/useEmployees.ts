import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { employeeService } from "../services/employees";
import type { Employee } from "../types";

export const employeeKeys = {
  all: ["employees"] as const,
  detail: (id: string) => ["employees", id] as const,
};

export function useEmployees() {
  return useQuery({
    queryKey: employeeKeys.all,
    queryFn: employeeService.getAll,
  });
}

export function useEmployee(id: string) {
  return useQuery({
    queryKey: employeeKeys.detail(id),
    queryFn: () => employeeService.getById(id),
    enabled: Boolean(id),
  });
}

export function useEmployeeMutations() {
  const queryClient = useQueryClient();

  const refreshEmployees = () => {
    queryClient.invalidateQueries({
      queryKey: employeeKeys.all,
    });
  };

  return {
    create: useMutation({
      mutationFn: (
        employee: Omit<Employee, "id" | "avatar" | "joinedAt">
      ) => employeeService.create(employee),
      onSuccess: refreshEmployees,
    }),

    update: useMutation({
      mutationFn: ({
        id,
        data,
      }: {
        id: string;
        data: Partial<Employee>;
      }) => employeeService.update(id, data),
      onSuccess: refreshEmployees,
    }),

    remove: useMutation({
      mutationFn: employeeService.remove,
      onSuccess: refreshEmployees,
    }),

    assign: useMutation({
      mutationFn: ({
        projectId,
        employeeId,
      }: {
        projectId: string;
        employeeId: string;
      }) => employeeService.assign(projectId, employeeId),
      onSuccess: refreshEmployees,
    }),
  };
}