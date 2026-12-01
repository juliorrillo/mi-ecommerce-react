// Formulario presentacional: cambia según si estamos creando o editando (Clase 11)
import { Form, Button, Row, Col, Spinner } from 'react-bootstrap';
import { FaSave, FaPlus, FaTimes } from 'react-icons/fa';
import { Panel } from '../ui/Estilos';

export function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarCambioImagen,
  manejarEnvio,
  modoEdicion,
  onCancelar,
  enviando,
  inputKey,
  categorias = [],
}) {
  return (
    <Panel>
      {/* noValidate: la validación la hacemos nosotros en manejarEnvio y avisamos con alert */}
      <Form onSubmit={manejarEnvio} noValidate>
        <h2 className="h4 mb-3">{modoEdicion ? 'Editar producto' : 'Agregar nuevo producto'}</h2>

        <Form.Group className="mb-3" controlId="producto-nombre">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            type="text"
            name="nombre"
            placeholder="Ej: Teclado mecánico"
            value={datosForm.nombre}
            onChange={manejarCambio}
            required
            maxLength={80}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="producto-categoria">
          <Form.Label>Categoría</Form.Label>
          <Form.Control
            type="text"
            name="categoria"
            placeholder="Ej: Tecnología"
            value={datosForm.categoria}
            onChange={manejarCambio}
            list="categorias-existentes"
            required
          />
          <datalist id="categorias-existentes">
            {categorias.map((cat) => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
        </Form.Group>

        <Row>
          <Col xs={12} sm={6}>
            <Form.Group className="mb-3" controlId="producto-precio">
              <Form.Label>Precio ($)</Form.Label>
              <Form.Control
                type="number"
                name="precio"
                placeholder="Ej: 95000"
                min="0.01"
                step="0.01"
                inputMode="decimal"
                value={datosForm.precio}
                onChange={manejarCambio}
                required
              />
            </Form.Group>
          </Col>
          <Col xs={12} sm={6}>
            <Form.Group className="mb-3" controlId="producto-stock">
              <Form.Label>Stock</Form.Label>
              <Form.Control
                type="number"
                name="stock"
                placeholder="Ej: 5"
                min="0"
                step="1"
                inputMode="numeric"
                value={datosForm.stock}
                onChange={manejarCambio}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3" controlId="producto-imagen-url">
          <Form.Label>URL de la imagen</Form.Label>
          <Form.Control
            type="url"
            name="imagen"
            placeholder="https://..."
            value={datosForm.imagen}
            onChange={manejarCambio}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="producto-imagen-archivo">
          <Form.Label>O subí un archivo</Form.Label>
          <Form.Control key={inputKey} type="file" accept="image/*" onChange={manejarCambioImagen} />
          <Form.Text>Si elegís un archivo, reemplaza a la URL (necesita la API key de Imgbb).</Form.Text>
        </Form.Group>

        {modoEdicion && datosForm.imagen && (
          <div className="mb-3">
            <p className="small mb-1">Imagen actual:</p>
            <img src={datosForm.imagen} alt="Vista previa" style={{ width: 100 }} className="rounded border" />
          </div>
        )}

        <div className="d-flex flex-column flex-sm-row gap-2">
          <Button type="submit" variant={modoEdicion ? 'warning' : 'success'} disabled={enviando} className="flex-grow-1">
            {enviando ? (
              <Spinner as="span" animation="border" size="sm" role="status" aria-label="Guardando" />
            ) : modoEdicion ? (
              <>
                <FaSave className="me-2" aria-hidden="true" />
                Actualizar producto
              </>
            ) : (
              <>
                <FaPlus className="me-2" aria-hidden="true" />
                Guardar producto
              </>
            )}
          </Button>
          {modoEdicion && (
            <Button variant="outline-secondary" onClick={onCancelar} disabled={enviando}>
              <FaTimes className="me-2" aria-hidden="true" />
              Cancelar edición
            </Button>
          )}
        </div>
      </Form>
    </Panel>
  );
}
