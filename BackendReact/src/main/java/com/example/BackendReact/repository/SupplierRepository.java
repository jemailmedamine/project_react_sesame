package com.example.BackendReact.repository;

import com.example.BackendReact.entities.Supplier;
import com.example.BackendReact.projection.SupplierProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

@RepositoryRestResource(path = "suppliers", excerptProjection = SupplierProjection.class)
public interface SupplierRepository extends JpaRepository<Supplier,Long > {
}
