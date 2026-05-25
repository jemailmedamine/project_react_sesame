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
@Table(name = "Product")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idProduct;

    @Column(nullable = false)
    private String libelle;

    @Column(nullable = false)
    private double prix;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String pathImg;

    @ManyToOne
    Categorie categorie;

    @ManyToOne
    Supplier supplier;

    @OneToMany(mappedBy = "product")
    private Set<Commande_Produit> commandeProduits;
}
