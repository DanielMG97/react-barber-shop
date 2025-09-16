export const ClientesView =({id,nombre,apellido,dni,telefono,email,fechaRegistro}) =>{
  return (

    <tr>
          <td>{id}</td>
          <td>{nombre}</td>
          <td>{apellido}</td>
          <td>{dni}</td>
          <td>{telefono}</td>
          <td>{email}</td>
          <td>{fechaRegistro}</td>
        </tr>

  );


};