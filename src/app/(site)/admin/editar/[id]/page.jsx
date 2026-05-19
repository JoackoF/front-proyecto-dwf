import AdminEditar from "@/components/AdminEditar";

export const metadata = { title: "Editar Vuelo | Airline Admin" };

export default async function AdminEditarPage({ params }) {
  const { id } = await params;
  return <AdminEditar flightId={id} />;
}
