package com.example.BackendReact.repository;

import com.example.BackendReact.entities.Commande_Produit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

@RepositoryRestResource(path = "commande-produits")
public interface CommandeProduitRepository
        extends JpaRepository<Commande_Produit, Long> {
}
