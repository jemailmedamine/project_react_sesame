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
@Table(name="category")
public class Categorie {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idCategory;

    @Column(nullable = false)
    private String libelle;

    @OneToMany(cascade = CascadeType.ALL, mappedBy="categorie")
    private Set<Product> Products;

}
