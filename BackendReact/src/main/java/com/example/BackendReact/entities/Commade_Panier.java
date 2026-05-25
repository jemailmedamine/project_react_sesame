package com.example.BackendReact.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.Set;

@Getter
@Setter
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "commande_panier")
public class Commade_Panier {
    public enum Statut {
        ENCOURS, TERMINER
    }
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idCommande;
    //    @Column(nullable = false)
//    private double qtt;
    @Column(nullable = false)
    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime dateHeure;
    @Column(nullable = false)
    private double prixTotal;
    @Enumerated(EnumType.STRING)
    @Column(length = 20, nullable = false, columnDefinition = "varchar(20) default 'ENCOURS'")
    private Statut statut = Statut.ENCOURS;

    @OneToMany(cascade = CascadeType.ALL, mappedBy="commande_panier")
    private Set<Commande_Produit> commandeproduit;

    @ManyToOne
    @JoinColumn(name = "id_user", nullable = false)
    private User user;

}
