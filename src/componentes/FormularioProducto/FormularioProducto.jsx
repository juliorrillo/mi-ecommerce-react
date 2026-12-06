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
  permiteSubirArchivo = false,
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
            type="text"
            name="imagen"
            placeholder="https://.../imagen.webp  o  /images/imagen.webp"
            value={datosForm.imagen}
            onChange={manejarCambio}
          />
          <Form.Text>Una imagen de la web o una de la carpeta public/images del proyecto.</Form.Text>
        </Form.Group>

        {/* Subida a Imgbb: opcional, solo aparece si hay API key configurada */}
        {permiteSubirArchivo && (
          <Form.Group className="mb-3" controlId="producto-imagen-archivo">
            <Form.Label>O subí un archivo (opcional)</Form.Label>
            <Form.Control key={inputKey} type="file" accept="image/*" onChange={manejarCambioImagen} />
          </Form.Group>
        )}

        {datosForm.imagen && (
          <div className="mb-3">
            <p className="small mb-1">Vista previa:</p>
            <img src={datosForm.imagen} alt="Vista previa de la imagen" style={{ width: 100 }} className="rounded border" />
          </div>
        )}

        <Form.Group className="mb-3" controlId="producto-oferta">
          <Form.Check
            type="switch"
            name="oferta"
            label="Producto en oferta (se muestra en el Inicio)"
            checked={datosForm.oferta}
            onChange={manejarCambio}
          />
        </Form.Group>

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
