package com.example.BackendReact.repository;


import com.example.BackendReact.entities.Product;
import com.example.BackendReact.projection.ProductProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

@RepositoryRestResource(path = "products", excerptProjection = ProductProjection.class)
public interface ProductRepository extends JpaRepository<Product,Long > {
}
