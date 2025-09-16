import PropTypes from 'prop-types';

export const BarberoView = ({ id, nombre, apellido, dni, telefono, email }) => (
  <tr role="row">
    <td data-testid="barbero-id">{id}</td>
    <td data-testid="barbero-nombre">{nombre}</td>
    <td data-testid="barbero-apellido">{apellido}</td>
    <td data-testid="barbero-dni">{dni}</td>
    <td data-testid="barbero-telefono">{telefono}</td>
    <td data-testid="barbero-email">{email}</td>
  </tr>
);

BarberoView.propTypes = {
  id: PropTypes.number.isRequired,
  nombre: PropTypes.string.isRequired,
  apellido: PropTypes.string.isRequired,
  dni: PropTypes.string.isRequired,
  telefono: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
};

