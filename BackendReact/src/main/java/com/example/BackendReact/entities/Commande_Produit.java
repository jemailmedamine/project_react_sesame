package com.example.BackendReact.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "commande_produit")
public class Commande_Produit {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idCommandeproduit;

    @ManyToOne
    @JoinColumn(name = "id_commande")
    private Commade_Panier commande_panier;

    @ManyToOne
    @JoinColumn(name = "id_product")
    private Product product;

//    @ManyToOne
//    @JoinColumn(name = "id_user", nullable = false)
//    private User user;
}
