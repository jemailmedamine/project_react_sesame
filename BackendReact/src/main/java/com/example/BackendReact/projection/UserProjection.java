package com.example.BackendReact.projection;

import com.example.BackendReact.entities.Role;
import com.example.BackendReact.entities.User;
import org.springframework.data.rest.core.config.Projection;

@Projection(name = "userProjection", types = {User.class})
public interface UserProjection {

    Long getIdUser();

    String getFullName();

    String getEmail();

    Role getRole();
}
