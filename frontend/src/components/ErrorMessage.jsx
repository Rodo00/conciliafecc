export default function ErrorMessage({ error }) {
  const mensaje = error?.message || 'Error inesperado al conciliar los archivos.'
  const codigo = error?.error?.codigo || error?.codigo
  const fuente = error?.error?.fuente || error?.fuente
  return (
    <div role="alert" className="aviso error">
      <p>{mensaje}</p>
      {(codigo || fuente) && (
        <p className="detalle-error">
          {codigo && <span>Código: {codigo}. </span>}
          {fuente && <span>Fuente: {fuente}.</span>}
        </p>
      )}
    </div>
  )
}
