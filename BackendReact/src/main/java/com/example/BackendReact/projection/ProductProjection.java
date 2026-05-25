package com.example.BackendReact.projection;

import com.example.BackendReact.entities.Categorie;
import com.example.BackendReact.entities.Product;
import com.example.BackendReact.entities.Supplier;
import org.springframework.data.rest.core.config.Projection;

@Projection(name = "productProjection", types = { Product.class })
public interface ProductProjection {
    Long getIdProduct();
    String getLibelle();
    double getPrix();
    String getPathImg();
    Categorie getCategorie();
    Supplier getSupplier();
}
