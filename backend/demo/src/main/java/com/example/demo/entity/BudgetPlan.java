package com.example.demo.entity;

import jakarta.persistence.*;

import lombok.*;

@Entity
@Table(name = "budget_plans")

@Data
@NoArgsConstructor
@AllArgsConstructor

public class BudgetPlan {

    @Id

    @GeneratedValue(
            strategy =
                    GenerationType.IDENTITY
    )

    private Long id;

    private String userEmail;

    private Double salary;

    private Double food;

    private Double study;

    private Double investment;

    private Double emergencyExpense;

    private Double savings;

    private Double remainingBalance;

    private String smartAdvice;
}