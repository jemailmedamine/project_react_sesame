package com.example.BackendReact.projection;

import com.example.BackendReact.entities.Commade_Panier;
import com.example.BackendReact.entities.Commande_Produit;
import com.example.BackendReact.entities.Product;
import org.springframework.data.rest.core.config.Projection;

@Projection(name = "commandeProduitProjection", types = { Commande_Produit.class })
public interface CommandeProduitProjection {

    Long getIdCommandeproduit();

    //Commade_Panier getCommande_panier();

    ProductProjection getProduct();
}
