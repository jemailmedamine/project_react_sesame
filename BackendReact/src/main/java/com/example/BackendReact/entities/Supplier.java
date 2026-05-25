package com.example.BackendReact.entities;


import jakarta.persistence.*;
import lombok.*;

import java.util.Set;

//@Data
//@ToString()
@Getter
@Setter
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "supplier")
public class Supplier {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idsupplier;
    @Column(nullable = false, unique = true)
    private String nom;

    @Column(nullable = false)
    private String telephone;

    @Column(nullable = false)
    private String email;

    @OneToMany(cascade = CascadeType.ALL, mappedBy="supplier")
    private Set<Product> Products;
}
