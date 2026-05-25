package com.example.BackendReact.repository;

import com.example.BackendReact.entities.Commade_Panier;
import com.example.BackendReact.projection.CommandepanierProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

@RepositoryRestResource(
        path = "commandes",
        excerptProjection = CommandepanierProjection.class
)
public interface CommandepanierRepository extends JpaRepository<Commade_Panier,Long > {
}
