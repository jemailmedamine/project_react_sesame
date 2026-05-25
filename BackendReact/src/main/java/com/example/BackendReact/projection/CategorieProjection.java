package com.example.BackendReact.projection;

import com.example.BackendReact.entities.Categorie;
import org.springframework.data.rest.core.config.Projection;

@Projection(name = "categorieProjection", types = { Categorie.class })
public interface CategorieProjection {
    Long getIdCategory();
    String getLibelle();
}
