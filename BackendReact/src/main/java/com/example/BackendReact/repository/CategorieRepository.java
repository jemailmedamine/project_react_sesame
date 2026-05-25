package com.example.BackendReact.repository;

import com.example.BackendReact.entities.Categorie;
import com.example.BackendReact.projection.CategorieProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.data.rest.core.config.Projection;

@RepositoryRestResource(path = "categories", excerptProjection = CategorieProjection.class)
public interface CategorieRepository extends JpaRepository<Categorie,Long > {
}
