import PropTypes from 'prop-types';

export const BarberoView = ({ id, nombre, apellido, dni, telefono, email }) => {
  return (
    
        <tr>
          <td>{id}</td>
          <td>{nombre}</td>
          <td>{apellido}</td>
          <td>{dni}</td>
          <td>{telefono}</td>
          <td>{email}</td>
        </tr>
     
  );
};

BarberoView.propTypes ={
  id: PropTypes.number.isRequired,
  nombre: PropTypes.string.isRequired,
  apellido: PropTypes.string.isRequired,
  dni: PropTypes.string.isRequired,
  telefono: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
}

