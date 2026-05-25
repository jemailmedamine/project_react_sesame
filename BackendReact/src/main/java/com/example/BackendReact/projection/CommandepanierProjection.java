package com.example.BackendReact.projection;

import com.example.BackendReact.entities.Commade_Panier;
import com.example.BackendReact.entities.Commande_Produit;
import org.springframework.data.rest.core.config.Projection;

import java.time.LocalDateTime;
import java.util.Set;

@Projection(name = "commandepanierProjection", types = { Commade_Panier.class })
public interface CommandepanierProjection {
    Long getIdCommande();

    LocalDateTime getDateHeure();

    double getPrixTotal();

    Commade_Panier.Statut getStatut();

    Set<CommandeProduitProjection> getCommandeproduit();
    UserProjection getUser();
}
