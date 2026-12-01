// Componente chico para inyectar datos estructurados (schema.org) como
// <script type="application/ld+json">. Centralizado aquí en vez de repetir
// el mismo <script> suelto en cada layout/página que necesite JSON-LD
// (Organization, Product, ItemList, etc.) — todos pasan por este mismo
// componente para que el patrón sea idéntico en todos lados.
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
