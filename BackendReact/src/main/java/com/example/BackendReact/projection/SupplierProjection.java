package com.example.BackendReact.projection;

import com.example.BackendReact.entities.Supplier;
import jakarta.persistence.Column;
import org.springframework.data.rest.core.config.Projection;

@Projection(name = "supplierProjection", types = { Supplier.class })
public interface SupplierProjection {

     Long getIdsupplier();

     String getNom();

     String getTelephone();

     String getEmail();
}
